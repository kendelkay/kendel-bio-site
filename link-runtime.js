/* ============================================================================
 * link-runtime.js — the canonical Link Runtime.
 *
 * This is the ONE system that owns every outbound-navigation concern for the
 * link engine. Instagram in-app-browser escape is just ONE capability of the
 * runtime — not its identity. The runtime owns:
 *
 *   destination validation · attribution preservation · age-gate continuation ·
 *   browser behavior · embedded-browser handling · platform-specific routing ·
 *   analytics hooks · (reserved) link health · (reserved) provider behavior.
 *
 * PERMANENT PLATFORM CONTRACT
 * ---------------------------
 * No template, page, button, or future feature may perform outbound navigation
 * directly. Everything routes through the runtime. NEVER call window.open(...),
 * NEVER use target="_blank" as the actual navigator, NEVER assign location.href
 * for an outbound link — EXCEPT inside this runtime. In markup, an outbound link
 * is a declarative anchor and the runtime intercepts the click (capture phase);
 * in code, call LinkRuntime.navigate(destination). See LINK_RUNTIME.md.
 *
 * ABSTRACTIONS
 * ------------
 *  - Destination: the canonical object the runtime receives (never raw strings
 *    at the boundary — a string is accepted only as a convenience and is
 *    immediately normalized into a Destination).
 *  - Environment Provider: consumers ask "what environment am I in?" — never
 *    "does the UA contain Instagram?". UA detection is today's provider; a better
 *    signal source can replace it with no change to consumers.
 *
 * NON-GOALS (owned elsewhere): creator configuration · template rendering ·
 * destination ownership · launch policy · creator eligibility.
 *
 * ISOLATION / ROLLBACK: self-contained, no build, no third-party deps. Remove by
 * deleting this file + its <script> tag, or set window.LINK_RUNTIME_ENABLED=false;
 * the renderer keeps working (its guarded opener falls back to window.open).
 * No creator-specific (Kendel/Brandy) logic — behavior is uniform for every config.
 * ========================================================================== */
(function (root) {
  "use strict";

  /* ======================================================================== *
   * PURE CORE (no globals touched at eval time; node-loadable for self-check)
   * ======================================================================== */

  /**
   * Validates and normalizes an outbound URL. Allows ONLY http/https — rejecting
   * javascript:, data:, intent:, mailto:, malformed, and empty. Returns the
   * absolute URL string, or null. `base` resolves relative inputs.
   */
  function isValidHttpUrl(url, base) {
    if (typeof url !== "string" || !url.trim()) return null;
    var u;
    try { u = base ? new URL(url, base) : new URL(url); } catch (e) { return null; }
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.href;
  }

  /** Extracts query params (attribution: src, utm_*, ref, …) as a plain object. */
  function attributionOf(absUrl) {
    var out = {};
    try {
      var u = new URL(absUrl);
      u.searchParams.forEach(function (v, k) { out[k] = v; });
    } catch (e) {}
    return out;
  }

  /**
   * Conservative embedded-webview detection from a UA string. Keys off explicit
   * in-app-browser tokens ONLY, so real Safari/Chrome/Firefox never match.
   * Returns { embedded, source, platform }. This is the DEFAULT provider's signal
   * source — not a contract consumers depend on directly.
   */
  function detectFromUA(ua) {
    ua = String(ua || "");
    var platform = /iPhone|iPad|iPod/i.test(ua) ? "ios"
      : /Android/i.test(ua) ? "android" : "other";
    var source = null;
    if (/Instagram/i.test(ua)) source = "instagram";
    else if (/FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua)) source = "facebook";
    else if (/musical_ly|BytedanceWebview|TikTok|Bytedance|trill/i.test(ua)) source = "tiktok";
    else if (/Line\//i.test(ua)) source = "line";
    else if (/Snapchat/i.test(ua)) source = "snapchat";
    else if (/Twitter/i.test(ua)) source = "twitter";
    else if (/Pinterest/i.test(ua)) source = "pinterest";
    else if (/\bGSA\b/.test(ua)) source = "google_app";
    return { embedded: source !== null, source: source, platform: platform };
  }

  /**
   * Builds an Android intent:// URL handing the destination to Chrome, with the
   * destination itself as browser_fallback_url (so no redirect loop — it never
   * points back at our page). Preserves path + query + hash (attribution intact).
   */
  function buildIntentUrl(url) {
    var abs = isValidHttpUrl(url);
    if (!abs) return null;
    var u = new URL(abs);
    var scheme = u.protocol.replace(":", "");
    var rest = abs.slice((u.protocol + "//").length);
    return "intent://" + rest + "#Intent;scheme=" + scheme +
      ";package=com.android.chrome;S.browser_fallback_url=" +
      encodeURIComponent(abs) + ";end";
  }

  /* ======================================================================== *
   * DESTINATION — the one canonical object the runtime receives.
   * ======================================================================== */

  /**
   * Destination.from(input): input may be a raw URL string (convenience) or a
   * partial Destination object. Returns a frozen canonical Destination, or null
   * when the URL is invalid. The runtime stays provider-neutral: `provider` is
   * optional and free-form; unknown providers are allowed.
   *
   * Shape: { url, provider|null, ageRestricted:bool, attribution:{}, meta:{} }
   */
  var Destination = {
    from: function (input) {
      if (input && typeof input === "object") {
        var url = isValidHttpUrl(input.url);
        if (!url) return null;
        return Object.freeze({
          url: url,
          provider: input.provider || null,
          ageRestricted: !!input.ageRestricted,
          attribution: input.attribution || attributionOf(url),
          meta: input.meta || {},
        });
      }
      var abs = isValidHttpUrl(input);
      if (!abs) return null;
      return Object.freeze({
        url: abs, provider: null, ageRestricted: false,
        attribution: attributionOf(abs), meta: {},
      });
    },
  };

  /* ======================================================================== *
   * ENVIRONMENT PROVIDER — consumers ask "what environment am I in?".
   * The signal source (UA today, better signals tomorrow) is swappable with no
   * change to any consumer.
   * ======================================================================== */

  var nav = root.navigator;

  /** Default provider: derives the environment from the user-agent string. */
  function uaEnvironmentProvider() {
    return { name: "ua", current: function () { return detectFromUA(nav && nav.userAgent); } };
  }

  var envProvider = null;
  function setEnvironmentProvider(p) { envProvider = p; }
  function debugEnvironmentFromQuery() {
    try {
      var params = new URLSearchParams(root.location && root.location.search || "");
      if (params.get("lrdebug") !== "1") return null;
      var forced = params.get("lbforce");
      if (forced === "instagram-ios") return { source: "instagram", platform: "ios", embedded: true };
      if (forced === "instagram-android") return { source: "instagram", platform: "android", embedded: true };
      if (forced === "facebook-ios") return { source: "facebook", platform: "ios", embedded: true };
      if (forced === "tiktok-ios") return { source: "tiktok", platform: "ios", embedded: true };
    } catch (e) {}
    return null;
  }
  function environment() {
    // A staging/QA override wins (a StaticEnvironmentProvider by another name).
    if (root.__LB_FORCE_ENV) return root.__LB_FORCE_ENV;
    // URL forcing is accepted only with the explicit debug flag. It exists for
    // production visual QA and never changes behavior for ordinary visitors.
    var debugEnv = debugEnvironmentFromQuery();
    if (debugEnv) return debugEnv;
    if (!envProvider) envProvider = uaEnvironmentProvider();
    return envProvider.current();
  }

  /* ======================================================================== *
   * RUNTIME INTERNALS (browser-only below)
   * ======================================================================== */

  var doc = root.document;

  function enabled() { return root.LINK_RUNTIME_ENABLED !== false; }

  /** Analytics hook — GTM dataLayer (if present) + optional callback. */
  function track(event, dest, env) {
    try {
      root.dataLayer = root.dataLayer || [];
      root.dataLayer.push({ event: event, lb_destination: dest && dest.url, lb_provider: dest && dest.provider, lb_source: env.source, lb_platform: env.platform });
    } catch (e) {}
    try { if (typeof root.LINK_RUNTIME_ON_EVENT === "function") root.LINK_RUNTIME_ON_EVENT(event, dest, env); } catch (e) {}
  }

  function openNative(url) {
    var w = root.open(url, "_blank", "noopener");
    if (!w) { try { root.location.href = url; } catch (e) {} } // popup blocked → same tab, never lose the destination
  }

  /* ---- Fallback UI (DOM APIs; destination via textContent) ---------------- */
  var STYLE_ID = "lb-runtime-style";
  var OVERLAY_ID = "lb-runtime-overlay";

  function ensureStyle() {
    if (!doc || doc.getElementById(STYLE_ID)) return;
    var css =
      "#" + OVERLAY_ID + "{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;" +
      "justify-content:center;padding:24px;background:rgba(24,13,20,.58);backdrop-filter:blur(12px);" +
      "-webkit-backdrop-filter:blur(12px);font-family:var(--lb-font,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);}" +
      "#" + OVERLAY_ID + " .lb-rt-card{width:100%;max-width:390px;background:rgba(255,248,251,.88);color:#2b2028;border:1px solid rgba(255,255,255,.82);" +
      "border-radius:28px;padding:28px 22px 22px;box-shadow:0 24px 70px rgba(28,12,22,.42),0 0 34px rgba(245,166,203,.24);text-align:center;}" +
      "#" + OVERLAY_ID + " h2{margin:0 0 10px;font-family:var(--lb-font-display,var(--lb-font));font-size:clamp(32px,9vw,42px);line-height:1.05;font-weight:400;letter-spacing:-.025em;}" +
      "#" + OVERLAY_ID + " p{margin:0 auto 14px;max-width:320px;font-size:13.5px;line-height:1.55;color:#66545f;}" +
      "#" + OVERLAY_ID + " .lb-rt-host{display:block;margin:0 0 18px;font-size:11.5px;word-break:break-all;color:#a08091;}" +
      "#" + OVERLAY_ID + " button{display:block;width:100%;margin:9px 0 0;padding:13px 14px;border-radius:999px;" +
      "font-family:var(--lb-font);font-size:14.5px;font-weight:600;border:1px solid transparent;cursor:pointer;transition:transform 180ms ease,box-shadow 220ms ease,background 220ms ease;}" +
      "#" + OVERLAY_ID + " button:active{transform:scale(.985);}" +
      "#" + OVERLAY_ID + " .lb-rt-primary{background:rgba(255,255,255,.92);color:#2b2028;border-color:rgba(245,166,203,.58);box-shadow:0 8px 24px rgba(245,166,203,.26);}" +
      "#" + OVERLAY_ID + " .lb-rt-secondary{background:rgba(255,255,255,.42);color:#4a3742;border-color:rgba(176,120,150,.28);}" +
      "#" + OVERLAY_ID + " .lb-rt-ghost{background:transparent;color:#967888;border:0;font-weight:500;margin-top:5px;}" +
      "#" + OVERLAY_ID + " .lb-rt-note{display:none;margin:13px 0 0;padding:10px 12px;border-radius:14px;background:rgba(245,166,203,.16);font-size:12.5px;line-height:1.45;color:#775167;}" +
      "#lb-rt-callout{position:fixed;top:calc(env(safe-area-inset-top, 0px) + 10px);right:12px;z-index:2147483002;display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;background:rgba(255,248,251,.96);color:#2b2028;font:700 13px/1 var(--lb-font,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);border:1px solid rgba(245,166,203,.55);box-shadow:0 10px 30px rgba(41,19,32,.36),0 0 18px rgba(245,166,203,.25);animation:lbRtBounce 1.1s ease-in-out infinite;}" +
      "#lb-rt-callout .lb-rt-arrow{font-size:16px;line-height:1;transform:translateY(-1px);}" +
      "@keyframes lbRtBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}";
    var el = doc.createElement("style");
    el.id = STYLE_ID; el.textContent = css; doc.head.appendChild(el);
  }

  function closeFallback() {
    var o = doc && doc.getElementById(OVERLAY_ID);
    if (o && o.parentNode) o.parentNode.removeChild(o);
  }

  function legacyCopy(url) {
    try {
      var t = doc.createElement("textarea");
      t.value = url; t.setAttribute("readonly", "");
      t.style.position = "absolute"; t.style.left = "-9999px";
      doc.body.appendChild(t); t.select(); doc.execCommand("copy"); doc.body.removeChild(t);
    } catch (e) {}
  }
  function copyLink(url, btn, hint) {
    var done = function () { btn.textContent = "Link copied ✓"; if (hint) hint.style.display = "block"; };
    try {
      if (nav && nav.clipboard && nav.clipboard.writeText) {
        nav.clipboard.writeText(url).then(done, function () { legacyCopy(url); done(); });
        return;
      }
    } catch (e) {}
    legacyCopy(url); done();
  }

  /** Human-friendly destination brand for the copy button (provider-neutral: derived from the host). */
  function brandOf(url) {
    try {
      var h = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
      if (/(^|\.)onlyfans\.com$/.test(h)) return "OnlyFans";
      if (/(^|\.)fansly\.com$/.test(h)) return "Fansly";
      if (/(^|\.)fanvue\.com$/.test(h)) return "Fanvue";
      return null;
    } catch (e) { return null; }
  }

  function showFallback(dest, env) {
    if (!doc) return;
    ensureStyle();
    closeFallback(); // idempotent — never stack, never loop
    track("link_runtime.fallback", dest, env);

    var host; try { host = new URL(dest.url).host; } catch (e) { host = dest.url; }

    var overlay = doc.createElement("div");
    overlay.id = OVERLAY_ID; overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true");
    var card = doc.createElement("div"); card.className = "lb-rt-card";

    var iosEmbedded = env.embedded && env.platform === "ios";
    var brand = brandOf(dest.url);

    if (iosEmbedded) {
      // HARD STOP — inside Instagram/iOS we NEVER navigate to the destination.
      // No "Continue here", no direct open, no anchor/window.open/location: the only
      // way forward is the system browser via Instagram's ••• menu.
      var callout = doc.createElement("div");
      callout.id = "lb-rt-callout"; callout.setAttribute("aria-hidden", "true");
      var cText = doc.createElement("span"); cText.textContent = "Tap •••";
      var cArrow = doc.createElement("span"); cArrow.className = "lb-rt-arrow"; cArrow.textContent = "↗";
      callout.appendChild(cText); callout.appendChild(cArrow);
      overlay.appendChild(callout); // child of overlay → removed together

      var creatorName = "";
      try { creatorName = (root.SITE_CONFIG && root.SITE_CONFIG.name) ? String(root.SITE_CONFIG.name) : ""; } catch (e) {}

      var h = doc.createElement("h2"); h.textContent = "Open in your browser";
      var p = doc.createElement("p");
      p.textContent = "Tap the ••• menu in the top-right corner, then choose “Open in browser” to continue to " +
        (creatorName ? (creatorName + "’s page") : "this page") + ".";
      var hostEl = doc.createElement("span"); hostEl.className = "lb-rt-host"; hostEl.textContent = host;
      card.appendChild(h); card.appendChild(p); card.appendChild(hostEl);

      var note = doc.createElement("div"); note.className = "lb-rt-note";
      note.textContent = "Now tap the ••• menu above and choose “Open in browser.”";

      var copyBtn = doc.createElement("button");
      copyBtn.className = "lb-rt-primary"; copyBtn.type = "button";
      copyBtn.textContent = brand ? ("Copy " + brand + " link") : "Copy link";
      copyBtn.addEventListener("click", function () { copyLink(dest.url, copyBtn, note); track("link_runtime.copy", dest, env); });
      card.appendChild(copyBtn);
      card.appendChild(note);

      var cancel = doc.createElement("button");
      cancel.className = "lb-rt-ghost"; cancel.type = "button"; cancel.textContent = "Cancel";
      cancel.addEventListener("click", closeFallback);
      card.appendChild(cancel);
    } else {
      // Non-iOS embedded (Android intent handoff + fallback). Behavior unchanged.
      var h2 = doc.createElement("h2"); h2.textContent = "Open in your browser";
      var p2 = doc.createElement("p");
      p2.textContent = "You're in an in-app browser. To keep your account safe, tap the ⋯ menu " +
        "(top corner) and choose “Open in browser” — or use an option below.";
      var hostEl2 = doc.createElement("span"); hostEl2.className = "lb-rt-host"; hostEl2.textContent = host;
      card.appendChild(h2); card.appendChild(p2); card.appendChild(hostEl2);

      if (env.platform === "android") {
        var openBtn = doc.createElement("button");
        openBtn.className = "lb-rt-primary"; openBtn.type = "button"; openBtn.textContent = "Open in Chrome";
        openBtn.addEventListener("click", function () { tryAndroidIntent(dest, env); });
        card.appendChild(openBtn);
      }
      var copyBtn2 = doc.createElement("button");
      copyBtn2.className = env.platform === "android" ? "lb-rt-secondary" : "lb-rt-primary";
      copyBtn2.type = "button"; copyBtn2.textContent = "Copy link";
      copyBtn2.addEventListener("click", function () { copyLink(dest.url, copyBtn2); track("link_runtime.copy", dest, env); });
      card.appendChild(copyBtn2);

      var contBtn = doc.createElement("button");
      contBtn.className = "lb-rt-secondary"; contBtn.type = "button"; contBtn.textContent = "Continue here";
      contBtn.addEventListener("click", function () {
        track("link_runtime.continue", dest, env); closeFallback(); openNative(dest.url); // destination never lost
      });
      card.appendChild(contBtn);

      var dismiss = doc.createElement("button");
      dismiss.className = "lb-rt-ghost"; dismiss.type = "button"; dismiss.textContent = "Cancel";
      dismiss.addEventListener("click", closeFallback);
      card.appendChild(dismiss);
    }

    overlay.appendChild(card);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeFallback(); });
    doc.body.appendChild(overlay);
  }

  var androidIntentTried = false;
  function tryAndroidIntent(dest, env) {
    var intent = buildIntentUrl(dest.url);
    if (!intent) { showFallback(dest, env); return; }
    androidIntentTried = true;
    track("link_runtime.intent", dest, env);
    try { root.location.href = intent; } catch (e) { showFallback(dest, env); }
  }

  /* ======================================================================== *
   * TEMPORARY PRODUCTION DIAGNOSTIC — proves runtime execution on production.
   * Purpose: answer, on a real device, (1) did the runtime load? (2) which build?
   * (3) did detection classify the environment as embedded? (4) did interception
   * execute? A one-line console banner always logs; a visible on-page badge is
   * DEBUG-GATED (opt-in) so real visitors never see it. REMOVE once execution is
   * proven — this block is self-contained.
   * ======================================================================== */

  var VERSION = 1;
  // Build tag. A build-less static page cannot embed its own git SHA at serve time
  // without a build step, so this is a manually-bumped tag mapped to a commit/PR in
  // the changelog; the authoritative SHA is in Vercel's deployment metadata.
  var BUILD = "lr-kendel-blush-2";
  var diagState = { loaded: true, intercepted: 0, last: null };

  /** A snapshot of runtime execution state (safe to call anytime). */
  function diagnostics() {
    var env = null; try { env = environment(); } catch (e) {}
    return { version: VERSION, build: BUILD, loaded: diagState.loaded, enabled: enabled(), environment: env, intercepted: diagState.intercepted, last: diagState.last };
  }

  function debugOn() {
    try {
      if (root.LINK_RUNTIME_DEBUG === true) return true;
      if (root.location && /[?&]lrdebug=1(&|$)/.test(root.location.search)) return true;
      if (root.localStorage && root.localStorage.getItem("lr_debug") === "1") return true;
    } catch (e) {}
    return false;
  }

  var BADGE_ID = "lb-rt-debug";
  function renderBadge() {
    if (!doc || !doc.body || !debugOn()) return;
    var s = diagnostics();
    var el = doc.getElementById(BADGE_ID);
    if (!el) {
      el = doc.createElement("div");
      el.id = BADGE_ID;
      el.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:2147483001;max-width:92vw;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,.85);color:#7CFFB2;font:11px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap;word-break:break-all;";
      doc.body.appendChild(el);
    }
    var e = s.environment;
    el.textContent =
      "LinkRuntime v" + s.version + "  build " + s.build + "\n" +
      "loaded: yes   enabled: " + s.enabled + "\n" +
      "env: " + (e ? ((e.source || "none") + " / " + e.platform + "   embedded=" + e.embedded) : "n/a") + "\n" +
      "intercepted: " + s.intercepted + (s.last ? ("   last=" + s.last.action) : "");
  }

  function announce() {
    try {
      var s = diagnostics();
      var e = s.environment;
      if (root.console && root.console.info) {
        root.console.info("[LinkRuntime] v" + s.version + " build " + s.build + " loaded; env=" +
          (e ? ((e.source || "none") + "/" + e.platform + " embedded=" + e.embedded) : "n/a"));
      }
    } catch (err) {}
  }

  /** Records an interception for the diagnostic (does not affect behavior). */
  function noteInterception(action, dest, env) {
    diagState.intercepted += 1;
    diagState.last = { action: action, dest: dest.url, source: env.source, platform: env.platform };
    renderBadge();
  }

  /* ======================================================================== *
   * PUBLIC API — the permanent interface. navigate() is the ONE outbound entry.
   * ======================================================================== */

  /**
   * navigate(destination): the single outbound entry point. Accepts a Destination
   * or (as a convenience) a raw URL string, which is normalized into a Destination.
   *   - invalid destination → no-op, returns false.
   *   - normal browser (or runtime disabled) → opens natively, unchanged.
   *   - embedded webview → platform-specific routing (Android intent handoff and/or
   *     the fallback screen). Never loops, never loses the destination.
   * Returns true when the runtime handled it via escape/fallback, false when it
   * passed through to native.
   */
  function navigate(input) {
    var dest = Destination.from(input);
    if (!dest) return false; // rejects malformed / unsupported protocols
    if (!enabled()) { openNative(dest.url); return false; }
    var env = environment();
    if (!env.embedded) { openNative(dest.url); return false; } // normal browser — no prompt
    track("link_runtime.embedded", dest, env);
    var action = env.platform === "android" && !androidIntentTried ? "android_intent+fallback" : "fallback";
    if (env.platform === "android" && !androidIntentTried) {
      tryAndroidIntent(dest, env); // evidence-supported escape first…
      showFallback(dest, env);      // …fallback stays available beneath it
    } else {
      showFallback(dest, env);      // iOS/other embedded: no reliable auto-escape
    }
    noteInterception(action, dest, env); // diagnostic only — no behavior change
    return true;
  }

  /* ---- Declarative interception: outbound anchors route through navigate() -- */
  function onClick(e) {
    if (!enabled()) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a || a.target !== "_blank") return; // internal + age-gate (href="#") anchors untouched
    var dest = Destination.from({ url: isValidHttpUrl(a.getAttribute("href"), root.location ? root.location.href : undefined), provider: a.getAttribute("data-lb-platform") || null });
    if (!dest) return;
    if (!environment().embedded) return; // normal browser → native behavior, no interception
    e.preventDefault();
    navigate(dest);
  }
  function bind() {
    if (!doc || !doc.addEventListener) return;
    doc.addEventListener("click", onClick, true); // capture phase → the runtime owns the navigation
  }

  var LinkRuntime = Object.freeze({
    version: 1,
    build: BUILD,
    // The permanent interface:
    navigate: navigate,
    Destination: Destination,
    environment: environment,
    setEnvironmentProvider: setEnvironmentProvider,
    // Temporary production diagnostic:
    diagnostics: diagnostics,
    // Introspection / testing / UI control:
    detectFromUA: detectFromUA,
    isValidHttpUrl: isValidHttpUrl,
    buildIntentUrl: buildIntentUrl,
    closeFallback: closeFallback,
    _bind: bind,
  });

  if (typeof root !== "undefined" && root.document) {
    root.LinkRuntime = LinkRuntime;
    bind();
    announce();     // one-line console banner: proves load + build + detection
    // Debug-gated on-page badge (opt-in via ?lrdebug=1). The script runs in <head>
    // before <body> exists, so render once the DOM is ready if it isn't already.
    if (doc.body) renderBadge();
    else if (doc.addEventListener) doc.addEventListener("DOMContentLoaded", renderBadge);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = LinkRuntime; // node-loadable for deterministic self-checks
  }
})(typeof window !== "undefined" ? window : this);
