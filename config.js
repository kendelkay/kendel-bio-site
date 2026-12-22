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
  /* Wordmark traced as a vector from the Founder-supplied reference (the
     typeface could not be identified). Alt text keeps the name accessible. */
  nameImage: { src: "kendel-wordmark.svg?v=1", alt: "Kendel Kay" },
  /* Keep the label row clean; spacing replaces the former heavy pipe dividers. */
  socialSeparator: "",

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
  /* Founder-approved reference (Kendel's original mock): one dramatic
     calligraphic wordmark (traced SVG, see nameImage), everything else in a
     restrained high-contrast serif - uppercase + widely tracked for the
     socials and buttons, delicate italic for the tagline. Cream text, thin
     cream capsule outlines, transparent glass, no pink. */
  theme: {
    font: {
      family: "Cormorant Garamond",
      weights: "400;500;600;700",
      italics: true,          /* roman + italic (tagline) */
      utility: "Poppins",     /* legal links only */
      utilityWeights: "400;500;600;700",
    },
    colors: {
      text: "#F6EFE6",
      textMuted: "rgba(246,239,230,0.92)",
      buttonText: "#F6EFE6",
      buttonBorder: "rgba(246,239,230,0.92)",
      buttonBg: "rgba(255,250,244,0.07)",
      buttonBgHover: "rgba(255,250,244,0.16)",
    },
    vars: {
      /* Wordmark: ~80% of a phone's width (352px on a 440px iPhone, as in
         the reference), capped on large screens. */
      "--lb-mark-w": "min(80vw, 520px)",
      "--lb-mark-shadow": "drop-shadow(0 1px 6px rgba(0,0,0,0.22)) drop-shadow(0 0 8px rgba(255,34,166,0.33)) drop-shadow(0 0 26px rgba(255,34,166,0.19))",
      /* Social row: small uppercase serif, wide tracking, "IG | X | TT | SC". */
      "--lb-social-weight": "500",
      "--lb-social-transform": "uppercase",
      "--lb-social-tracking": "0.26em",
      "--lb-social-sep-weight": "300",
      "--lb-social-sep-opacity": "0.85",
      "--lb-social-shadow": "0 1px 4px rgba(0,0,0,0.35)",
      /* Buttons + bubbles: uppercase serif, generous tracking, thin outline. */
      "--lb-btn-weight": "500",
      "--lb-btn-transform": "lowercase",
      "--lb-btn-tracking": "0.16em",
      "--lb-btn-border-w": "1.5px",
      "--lb-btn-shadow": "none",
      "--lb-btn-text-shadow": "0 1px 3px rgba(0,0,0,0.28)",
      "--lb-glass-blur": "6px",
      "--lb-bubble-weight": "500",
      "--lb-bubble-transform": "lowercase",
      "--lb-bubble-tracking": "0.1em",
      "--lb-bubble-shadow": "none",
      /* Tagline: delicate lowercase serif italic. */
      "--lb-tip-title-weight": "400",
      "--lb-tip-title-style": "italic",
      "--lb-tip-title-tracking": "0.04em",
      /* Cash App helper: small uppercase serif utility line (not cursive). */
      "--lb-referral-font": "var(--lb-font)",
      "--lb-referral-weight": "500",
      "--lb-referral-transform": "uppercase",
      "--lb-referral-tracking": "0.24em",
      "--lb-referral-size": "11.5px",
      /* Interaction: no pink. A faint cream light on hover/press keeps the
         existing feedback (lift, press, tap handling) without a coloured glow. */
      "--lb-ease": "cubic-bezier(0.22, 0.61, 0.36, 1)",
      "--lb-anim-in": "220ms",
      "--lb-anim-out": "320ms",
      "--lb-glow-rgb": "255 246 236",
      "--lb-glow-k": "0.45",
      "--lb-btn-glow": "var(--lb-glow-btn)",
      "--lb-btn-glow-active": "var(--lb-glow-btn-active)",
      "--lb-btn-bg-active": "rgba(255,250,244,0.2)",
      "--lb-btn-press": "translateY(0) scale(0.985)",
      "--lb-bubble-hover-lift": "translateY(-1px)",
      "--lb-bubble-bg-hover": "rgba(255,250,244,0.16)",
      "--lb-btn-glow-bubble": "var(--lb-glow-bubble)",
      "--lb-social-glow": "var(--lb-glow-social)",
      "--lb-social-glow-active": "var(--lb-glow-social-active)",
      "--lb-social-color-hover": "#ffffff",
      "--lb-social-lift": "translateY(-1px)",
      "--lb-social-press": "translateY(-0.5px)",
      "--lb-bubble-press": "scale(0.98)",
      "--lb-bubble-bg-active": "rgba(255,250,244,0.2)",
      /* Social row: labels +5% (14 -> 14.7px). Each link is a >=44x44px tap
         target (glyph + 33px wide, boxes touching, never overlapping), so the
         visible glyph-to-glyph gap is a uniform 33px. The 44px-tall box
         overhangs the 21px row (-11.5px block margins): header layout and
         everything below it stay exactly where they were. */
      "--lb-social-font": "13px",
      "--lb-social-font-mobile": "10.5px",
      "--lb-social-tracking-mobile": "0.18em",
      "--lb-social-gap": "0px",
      "--lb-social-pad-x": "16.5px",
      "--lb-social-pad-x-mobile": "8px",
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
      "--lb-footer-pt": "18px",
      "--lb-footer-pb": "4px",
      "--lb-refsig-mt": "7px",
      "--lb-refsig-pb": "0px",
      /* Terms | privacy text + separator at 60% white (was the 92% muted
         text), Founder choice: quieter than the buttons. Same size, spacing
         and shadow. Readability over the
         bright footage relies on the existing text shadow. */
      "--lb-legal-color": "rgba(255,255,255,0.52)",
      "--lb-legal-font": "5.6px",
      /* Phones only (<=700px): quieter lower-section type. The header (name,
         socials) and desktop/iPad are untouched; /yt has its own layout. */
      "--lb-btn-font-mobile": "clamp(13px, 3.4vw, 15px)",
      "--lb-tip-title-font-mobile": "clamp(13px, 3.5vw, 15px)",
      "--lb-tip-title-lh-mobile": "18px",
      "--lb-bubble-font-mobile": "clamp(10px, 2.8vw, 12.5px)",
      "--lb-referral-size-mobile": "7px",
      "--lb-referral-tracking-mobile": "0.18em",
      /* Reference proportions on every screen: 54px capsules, 19px button
         type and a 20px italic tagline on desktop/iPad. */
      "--lb-btn-min-h": "54px",
      "--lb-btn-font-desktop": "16px",
      "--lb-tip-title-font": "20px",
      "--lb-bubble-font": "12.5px",
      /* Equal-width capsules (Kendel's preference): all four main buttons share
         one width - 84% of the content column on phones, capped at 360px on
         wide screens - forming a centred column; labels stay centred inside.
         Side padding is only a minimum for very narrow screens. */
      "--lb-btn-width": "min(84%, 320px)",
      "--lb-btn-pad-x": "24px",
      /* Phones only (<=700px): still equal width, but sized by the content.
         One shared grid column = the longest label ("my amazon wishlist 💝")
         + its padding (+8px/side of breathing room); every button fills it.
         Desktop/iPad keep the approved 360px; /yt keeps its own CTA. */
      "--lb-links-cols-mobile": "fit-content(100%)",
      "--lb-btn-width-mobile": "min(calc(100vw - 48px), max(64vw, 280px))",
      "--lb-btn-pad-x-mobile": "clamp(14px, 4.5vw, 22px)",
      /* Tip bubbles: fitted to their labels, centred side by side; padding
         scales with the screen so the pair fits on phones; they wrap to two
         rows only where both can't fit (e.g. 320px). */
      "--lb-pay-display": "flex",
      "--lb-pay-bleed": "-8.14%",  /* same gutter allowance as the tip heading */
      "--lb-bubble-pad-x": "clamp(8px, calc(4.4vw - 8px), 16px)",
      /* Permanent, non-clickable Midnight signature — deliberately quieter
         than the Lexis treatment for Kendel's denser mobile composition. */
      "--lb-refsig-mt": "5px",
      "--lb-refsig-pb": "2px",
      "--lb-refsig-pad": "2.1px 4.9px 1.4px",
      "--lb-refsig-gap": "2.1px",
      "--lb-refsig-font": "3.5px",
      "--lb-refsig-spark": "3.5px",
    },
    order: ["name", "socials", "spacer", "cta", "tipCard", "custom", "footer"],
  },

  /* Socials — plug-and-play. Map form: platform key -> URL (uses the built-in
     label/aria defaults). Known keys: instagram, tiktok, youtube, x, threads,
     snapchat, reddit, telegram, onlyfans, fansly, website. A blank URL hides
     that platform. Provide `{ href, label, emoji, ariaLabel }` to customize. */
  socials: {
    instagram: { href: "https://www.instagram.com/Kendelkay/",  label: "IG" },
    x:         { href: "https://x.com/kendelkay",               label: "X" },
    tiktok:    { href: "https://www.tiktok.com/@Kendelkay",     label: "TT" },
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
      { text: "make me blush 😘", href: "https://cash.app/$kendelkay" },
    ],
    referral: { text: "new to cash app? start here ✨", href: "https://cash.app/app/3ZGKCKCW" },
  },

  /* Permanent visual signature; intentionally non-clickable until activated. */
  referralSignature: {
    enabled: true,
    poweredBy: "Powered by Midnight",
    clickable: false,
  },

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
    "/__":       "instagram_kendelkay_dunder",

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
          /* Clean page: the same traced wordmark at signature scale. */
          "--lb-mark-w": "min(62vw, 300px)",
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
          "--lb-refsig-font": "5.6px",
          "--lb-refsig-pad": "2.8px 7px 2.1px",
          "--lb-refsig-gap": "2.8px",
          "--lb-refsig-spark": "5.6px",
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
