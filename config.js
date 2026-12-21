/* ============================================================================
 * SITE CONFIG — the ONLY file you edit per client.
 *
 * The template (index.html) is a rendering engine: every field below is
 * OPTIONAL. If a value is blank, null, missing, or hidden, that feature is
 * simply not rendered — no empty button, icon, text, or spacing.
 *
 * To spin up a new client: copy a folder under clients/, edit this file, and
 * replace the avatar / background asset. See README.md for the full schema.
 *
 * This is Kendel Kay's live site: video background, exclusive funnel.
 * ========================================================================== */

window.SITE_CONFIG = {
  /* Platform metadata (reserved; ignored by the renderer). Anchors this config
     to a schema version so future migrations are safe. See config.schema.json. */
  meta: { module: "link-in-bio", schemaVersion: "1.0.0" },

  /* Browser tab title + <h1> name (omit either to hide it) */
  pageTitle: "kendel kay",
  name: "Kendel Kay",

  /* Funnel type: "exclusive" (NSFW, age-gated) or "clean" (SFW).
     "clean" structurally disables the age gate no matter what links request. */
  pageType: "exclusive",

  /* Google Tag Manager container id (omit / "" to disable analytics) */
  gtmId: "GTM-M6PJ9FJC",

  /* Branding — all optional; omitted values fall back to the original design.
     colors: body, text, textMuted, buttonBg, buttonBgHover, buttonText,
             buttonBorder, accent, accentText
     font:   { family, weights }   (loaded from Google Fonts)
     emojiSet: name of the emoji personality used below (metadata for tooling) */
  /* Editorial romance: a sweeping display script for Kendel's name, paired
     with a restrained high-contrast italic for every supporting label. */
  theme: {
    font: {
      family: "Cormorant Garamond",
      weights: "400;500;600;700",
      italics: true,
      style: "italic",
      display: "Pinyon Script",
      displayWeights: "400",
      utility: "Poppins",
      utilityWeights: "400;500;600;700",
    },
    /* All six white buttons (4 main CTAs + 2 tip bubbles) share one 70%
       opaque fill (engine default 94%), Founder choice. Fill only: text,
       emoji, size, blur unchanged; hover still goes solid white. */
    colors: {
      buttonBg: "rgba(255,255,255,0.50)",
      /* "Blush glass": hover = barely-pink frosted tint (was solid white). */
      buttonBgHover: "rgba(255,241,247,0.72)",
    },
    vars: {
      "--lb-name-size": "clamp(72px, 19vw, 98px)",
      "--lb-name-weight": "400",
      "--lb-name-tracking": "-0.018em",
      "--lb-name-lh": "1.02",
      "--lb-name-style": "normal",
      "--lb-btn-tracking": "0.045em",
      "--lb-social-tracking": "0.22em",
      "--lb-tip-title-tracking": "0.035em",
      "--lb-bubble-tracking": "0.025em",
      "--lb-referral-tracking": "0.06em",
      /* Blush glow (#F5A6CB) on hover / press, buttons + tip bubbles. Diffused
         shadow only: no outline, no pulse, nothing at rest. Fades in 220ms,
         out 320ms; press is a brief, slightly stronger glow + tiny scale. */
      "--lb-ease": "cubic-bezier(0.22, 0.61, 0.36, 1)",
      "--lb-anim-in": "220ms",
      "--lb-anim-out": "320ms",
      /* Blush Glass V2: opt into the engine's glow recipes in #F5A6CB at 1.2x
         intensity (every glow alpha +20%; radii unchanged). */
      "--lb-glow-rgb": "245 166 203",
      "--lb-glow-k": "1.25",
      "--lb-btn-glow": "var(--lb-glow-btn)",
      "--lb-btn-glow-active": "var(--lb-glow-btn-active)",
      "--lb-btn-bg-active": "rgba(255,238,246,0.76)",
      "--lb-btn-press": "translateY(0) scale(0.985)",
      "--lb-bubble-hover-lift": "translateY(-1px)",
      "--lb-bubble-bg-hover": "rgba(255,241,247,0.72)",
      "--lb-btn-glow-bubble": "var(--lb-glow-bubble)",
      /* Social labels (ig / X / tt / sc): same blush glow on the glyph, a
         faint pink tint and a 1.5px lift; no capsule, same 44px targets. */
      "--lb-social-glow": "var(--lb-glow-social)",
      "--lb-social-glow-active": "var(--lb-glow-social-active)",
      "--lb-social-color-hover": "#ffeef6",
      "--lb-social-lift": "translateY(-1.5px)",
      "--lb-social-press": "translateY(-0.5px)",
      "--lb-bubble-press": "scale(0.98)",
      "--lb-bubble-bg-active": "rgba(255,238,246,0.76)",
      /* Social row: labels +5% (14 -> 14.7px). Each link is a >=44x44px tap
         target (glyph + 33px wide, boxes touching, never overlapping), so the
         visible glyph-to-glyph gap is a uniform 33px. The 44px-tall box
         overhangs the 21px row (-11.5px block margins): header layout and
         everything below it stay exactly where they were. */
      "--lb-social-font": "14.7px",
      "--lb-social-gap": "0px",
      "--lb-social-pad-x": "16.5px",
      "--lb-social-hit": "44px",
      "--lb-social-mb": "-11.5px",
      /* Tip heading may span the full content column (the card is 86% wide on
         phones; 7% gutters each side = 8.14% of the card), so "make my day a
         little sweeter?" stays on one line at 320px. Same font size. */
      "--lb-tip-title-bleed": "-8.14%",
    },
  },

  /* Background: type is "video" | "image" | "color".
     video -> set `video`; image -> set `image`; color -> `color`/`gradient`. */
  background: {
    type: "video",
    video: "background.mp4?v=12",
    /* First frame of the video: shown while it buffers (no blank/black flash),
       and used as a still for visitors with prefers-reduced-motion. Regenerate
       together with the video (same ?v=). */
    poster: "poster.jpg?v=12",
    color: "#f3ebe7",
    position: "65% 15%",
    /* "none": the replacement clip is a finished B&W grade — the old
       brightness/contrast/saturate/sepia boost (tuned for the previous warm
       footage) blew out its highlights and tinted it. Shown as delivered. */
    filter: "none",
    overlay: true,
  },

  /* Avatar intentionally omitted — the hero video is the primary visual
     (parity with the Brandi hero). Restoring `avatar: "avatar.jpg"` re-adds
     the square profile image. */

  /* Hero layout: video-primary, no avatar. Name + handles sit at the top; a
     flexible spacer drops the CTA / tip card into the lower third so nothing
     covers Kendel's face in the video. Mirrors the Brandi hero exactly. */
  /* Bottom-weighted (phones, <=700px wide): the space above the buttons is at
     least 38svh - 146px, so the first button starts ~38-40% down the screen
     (svh = stable under iOS Safari's collapsing address bar). Tall phones
     still fit exactly; on shorter phones the tip card / footer continue below
     the fold and scroll. Desktop keeps its natural bottom-anchored spacing.
     Footer top padding trimmed (34 -> 18px) to pull terms/privacy down. */
  layout: {
    vars: {
      "--lb-spacer-min-mobile": "max(0px, calc(38svh - 146px))",
      /* Footer group: space moved from BELOW terms/Midnight to ABOVE terms
         (zero-sum: 18+8+10+8 = 33+4+7+0 = 44px), so the legal group sits
         lower with ~34px of air above it, page height and every element
         above it unchanged. Midnight's bottom clearance = page padding
         (>= device safe area). */
      "--lb-footer-pt": "33px",
      "--lb-footer-pb": "4px",
      "--lb-refsig-mt": "7px",
      "--lb-refsig-pb": "0px",
      /* Terms | privacy text + separator at 60% white (was the 92% muted
         text), Founder choice: quieter than the buttons. Same size, spacing
         and shadow; Powered by Midnight unchanged. Readability over the
         bright footage relies on the existing text shadow. */
      "--lb-legal-color": "rgba(255,255,255,0.60)",
      /* Phones only (<=700px): quieter lower-section type. The header (name,
         socials) and desktop/iPad are untouched; /yt has its own layout. */
      "--lb-btn-font-mobile": "clamp(18px, 4.55vw, 20px)",
      "--lb-tip-title-font-mobile": "clamp(15.5px, 3.8vw, 17px)",
      "--lb-tip-title-lh-mobile": "22px",
      "--lb-bubble-font-mobile": "clamp(14.5px, 3.55vw, 16px)",
      /* Equal-width capsules (Kendel's preference): all four main buttons share
         one width - 84% of the content column on phones, capped at 360px on
         wide screens - forming a centred column; labels stay centred inside.
         Side padding is only a minimum for very narrow screens. */
      "--lb-btn-width": "min(84%, 360px)",
      "--lb-btn-pad-x": "clamp(22px, 8.5vw, 38px)",
      /* Phones only (<=700px): still equal width, but sized by the content.
         One shared grid column = the longest label ("my amazon wishlist 💝")
         + its padding (+8px/side of breathing room); every button fills it.
         Desktop/iPad keep the approved 360px; /yt keeps its own CTA. */
      "--lb-links-cols-mobile": "fit-content(100%)",
      "--lb-btn-width-mobile": "100%",
      "--lb-btn-pad-x-mobile": "calc(clamp(22px, 8.5vw, 38px) + 8px)",
      /* Tip bubbles: fitted to their labels, centred side by side; padding
         scales with the screen so the pair fits on phones; they wrap to two
         rows only where both can't fit (e.g. 320px). */
      "--lb-pay-display": "flex",
      "--lb-pay-bleed": "-8.14%",  /* same gutter allowance as the tip heading */
      "--lb-bubble-pad-x": "clamp(8px, calc(4.4vw - 6px), 20px)",
    },
    order: ["name", "socials", "spacer", "cta", "tipCard", "custom", "footer"],
  },

  /* Socials — plug-and-play. Map form: platform key -> URL (uses the built-in
     label/aria defaults). Known keys: instagram, tiktok, youtube, x, threads,
     snapchat, reddit, telegram, onlyfans, fansly, website. A blank URL hides
     that platform. Provide `{ href, label, emoji, ariaLabel }` to customize. */
  socials: {
    instagram: "https://www.instagram.com/Kendelkay/",
    x:         "https://x.com/kendelkay",
    tiktok:    "https://www.tiktok.com/@Kendelkay",
    snapchat:  "https://www.snapchat.com/@kendel_kay",
  },

  /* Main call-to-action buttons. `ageGate: true` routes through the 18+ modal
     (only on exclusive pages). All wording is config-driven. `emoji` is
     optional and appended to the label. Omit href or text to hide a button. */
  links: [
    { text: "my private world 💖",       href: "https://onlyfans.com/kendelkay",  ageGate: true },
    { text: "come say hi 🎀",            href: "https://fansly.com/KendelKayxo/", ageGate: true },
    { text: "my amazon wishlist 💝",      href: "https://www.amazon.com/registries/gl/guest-view/15Q7J6COMX8AT" },
  ],

  /* Tip card. Omit / null to hide. `bubbles` are fully custom; `payments` is
     the plug-and-play map (cashapp, venmo, paypal, coinbase, crypto, wishlist).
     Kendel uses custom bubbles to keep the original "matcha" wording. */
  tipCard: {
    title: "make my day a little sweeter?",
    bubbles: [
      { text: "spoil me with matcha 🤍", href: "https://cash.app/$kendelkay/15" },
      { text: "make me blush ☺️", href: "https://cash.app/$kendelkay" },
    ],
    referral: { text: "new to cash app? start here ✨", href: "https://cash.app/app/3ZGKCKCW" },
  },

  /* Midnight attribution is intentionally dark until its destination is ready.
     The component remains available in the engine for a future global relaunch. */
  referralSignature: false,

  /* Footer links (omit to hide the footer) */
  footerLinks: [
    { text: "terms",          href: "terms.html" },
    { text: "privacy policy", href: "privacy.html" },
  ],

  /* Vanity path -> attribution src. Visiting /xo redirects to /?src=... */
  routeMap: {
    "/xo":       "instagram_kendelkay",
    "/official": "instagram_kendelkayofficial",
    "/kk":       "instagram_bykendelkay",
    "/kendel":   "instagram_kendelkayy",
    "/ringtoss": "instagram_ringtossgirl",
    "/diary":    "instagram_kendelkaydiary",
    "/archives": "instagram_kendelkayarchives",
    "/closet":   "instagram_kendelkaycloset",
    "/model":    "instagram_kendelkay_ai",
    "/x":        "x_kendelkay",
    "/xx":       "x_bykendelkay",
    "/tt":       "tiktok_kendelkay",
    "/yt":       "youtube_kendelkay",

    /* Rotation set — new public aliases (same attribution src preserved).
       Additive: the originals above stay live during the grace window. */
    "/hey":      "instagram_kendelkay",
    "/hello":    "instagram_kendelkayofficial",
    "/hi":       "instagram_bykendelkay",
    "/me":       "instagram_kendelkayy",
    "/play":     "instagram_ringtossgirl",
    "/pages":    "instagram_kendelkaydiary",
    "/saved":    "instagram_kendelkayarchives",
    "/fits":     "instagram_kendelkaycloset",
    "/muse":     "instagram_kendelkay_ai",
    "/more":     "x_kendelkay",
    "/extra":    "x_bykendelkay",
    "/clips":    "tiktok_kendelkay",
    "/watch":    "youtube_kendelkay",
  },

  /* 18+ modal copy — only used by exclusive funnels. All wording is config. */
  ageGate: {
    icon: "👁️",
    title: "Sensitive Content",
    body: "This destination may contain content intended for adults. Please confirm that you are at least 18 years of age before continuing.",
    confirmText: "I am 18+ • Continue",
    cancelText: "Cancel",
  },

  /* Attribution-scoped profiles — override presentation for a given ?src, for
     that render only (not routing, not analytics). The base config (video,
     name, branding, runtime) is preserved; only the listed keys change.

     YouTube Bridge — /yt redirects to ?src=youtube_kendelkay: a clean bridge
     that moves YouTube visitors to Instagram through one CTA. No socials row,
     no tip card, no monetization links, no age gate. */
  profiles: {
    youtube_kendelkay: {
      socials: {},
      links: [
        { text: "Follow the trail 🩰", href: "https://www.instagram.com/Kendelkay/" },
      ],
      tipCard: null,
      /* Clean-profile composition (this profile only; layout.vars are applied
         after the base theme, and the full page never sees them):
         signature-scale name, a slimmer single CTA, a discreet footer.
         All values are fluid (vw / svh), not tuned to one device. */
      layout: {
        order: ["name", "spacer", "cta", "footer"],
        vars: {
          /* Name: Poppins Light kept; ~49px on a 440px phone, 36px at 320px. */
          "--lb-name-size": "clamp(36px, 11.2vw, 50px)",
          "--lb-name-tracking": "0.01em",
          "--lb-name-mt": "clamp(14px, 3.5svh, 32px)",
          /* CTA: intrinsic width (label + fluid side padding, ~240px on a
             440px phone) instead of a % of the screen; 54px tall, 17px. */
          "--lb-btn-width": "auto",
          "--lb-btn-pad-x": "clamp(40px, 11.5vw, 52px)",
          "--lb-btn-min-h": "54px",
          "--lb-btn-pad-y": "10px",
          "--lb-btn-font": "17px",
          /* Footer rhythm: air above terms scales with height; Midnight
             credit smaller and quieter; extra clearance above the toolbar. */
          "--lb-footer-pt": "clamp(28px, 6svh, 56px)",
          "--lb-footer-pb": "4px",
          "--lb-refsig-mt": "8px",
          "--lb-refsig-pb": "0px",
          "--lb-refsig-font": "8px",
          "--lb-refsig-pad": "4px 10px 3px",
          "--lb-refsig-gap": "4px",
          "--lb-refsig-spark": "8px",
          /* Midnight link fills the whole (smaller) capsule as its tap area. */
          "--lb-refsig-hit-y": "4px",
          "--lb-refsig-hit-x": "10px",
          "--lb-content-pb": "clamp(8px, 2svh, 20px)",
          /* Terms | privacy at 46% white: the same effective alpha as the
             Midnight credit (92% x 0.5), so the two read as one quiet
             footer. The existing text shadow is kept, which holds
             legibility over bright frames. (This profile replaces the base
             layout, so it never inherited the full page's 60% setting.) */
          "--lb-legal-color": "rgba(255,255,255,0.46)",
        },
      },
    },
  },
};
