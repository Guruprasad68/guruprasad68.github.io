Web fonts
=========

These fonts are served from this site so the page makes no third-party
requests. All three families are licensed under the SIL Open Font License,
Version 1.1. Full license text: https://openfontlicense.org

  Inter (variable, weights 400-700)
    inter-latin.woff2, inter-latin-ext.woff2
    Copyright 2016 The Inter Project Authors
    https://github.com/rsms/inter

  Fraunces (variable, weights 500-700, optical size axis opsz 9-144)
    fraunces-latin.woff2, fraunces-latin-ext.woff2
    Copyright 2018 The Fraunces Project Authors
    https://github.com/undercasetype/Fraunces

  JetBrains Mono (variable, weights 400-500)
    jetbrains-mono-latin.woff2, jetbrains-mono-latin-ext.woff2
    Copyright 2020 The JetBrains Mono Project Authors
    https://github.com/JetBrains/JetBrainsMono

Source: the "latin" and "latin-ext" woff2 subsets as served by Google Fonts
(https://fonts.google.com), downloaded Dec 2026. The css2 API query was:

  family=Inter:wght@400;500;600;700
  family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700
  family=JetBrains+Mono:wght@400;500
  display=swap

The files are unmodified. The @font-face rules that use them are at the top of
assets/css/style.scss. No italic files are included (the original request had
none), so italic text is slanted by the browser, same as before.
