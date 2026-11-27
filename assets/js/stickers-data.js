// Cosmic Pixel-Art Stickers (16x16 crispEdges SVG Data URLs — zero canvas tainting on file:// and all origins)
(function () {
  function svgToDataUrl(svgString) {
    return 'data:image/svg+xml;base64,' + window.btoa(svgString.trim());
  }

  // 1. Bintang (Pixel Star with cyan cosmic sparkles)
  const starSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" shape-rendering="crispEdges">
  <!-- Tiny cyan sparkle pixels -->
  <rect x="2" y="2" width="1" height="1" fill="#00ffd5"/>
  <rect x="13" y="3" width="1" height="1" fill="#00ffd5"/>
  <rect x="1" y="12" width="1" height="1" fill="#c084fc"/>
  <!-- Outer dark pixel outline -->
  <path fill="#0e081c" d="M7,1 h2 v2 h1 v2 h4 v2 h-1 v2 h-1 v2 h1 v3 h-2 v-1 h-2 v-1 h-2 v1 h-2 v1 h-2 v-3 h1 v-2 h-1 v-2 h-1 v-2 h4 v-2 h1 z"/>
  <!-- Golden yellow star body -->
  <path fill="#ffbe0b" d="M7,2 h2 v3 h4 v2 h-2 v2 h1 v3 h-2 v-1 h-4 v1 h-2 v-3 h1 v-2 h-2 v-2 h4 z"/>
  <!-- Bright warm highlight -->
  <path fill="#fde047" d="M7,2 h2 v2 h-2 z M4,5 h7 v1 h-7 z M6,6 h4 v3 h-4 z M5,9 h2 v2 h-2 z"/>
  <!-- White-gold core -->
  <rect x="7" y="6" width="2" height="2" fill="#ffffff"/>
  <!-- Deep amber bottom/right shading -->
  <path fill="#f59e0b" d="M11,6 h2 v1 h-2 z M10,8 h1 v1 h-1 z M10,10 h1 v2 h-1 z M6,10 h4 v1 h-4 z"/>
</svg>`;

  // 2. Bulan Sabit (Pixel Tilted Crescent Moon 🌙 on 24x24 pixel grid)
  const moonSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="64" height="64" shape-rendering="crispEdges">
  <!-- Tiny cosmic pixel stars in the hollow of the crescent -->
  <rect x="14" y="6" width="1" height="3" fill="#00ffd5"/>
  <rect x="13" y="7" width="3" height="1" fill="#00ffd5"/>
  <rect x="14" y="7" width="1" height="1" fill="#ffffff"/>
  <rect x="18" y="9" width="1" height="1" fill="#fde047"/>
  <!-- 1px Dark Pixel Outline around the entire crescent moon -->
  <path fill="#0e081c" d="
    M9,3 h3 v2 h-1 v2 h-1 v2 h-1 v3 h1 v2 h2 v1 h4 v-1 h2 v-2 h3 v3 h-1 v3 h-1 v1 h-2 v1 h-3 v1 h-5 v-1 h-3 v-1 h-1 v-1 h-1 v-2 h-1 v-2 h-1 v-5 h1 v-2 h1 v-2 h1 v-1 h2 z
  "/>
  <!-- Main Golden Crescent Body -->
  <path fill="#facc15" d="
    M9,4 h2 v1 h-4 v-1 h2 z
    M7,5 h3 v1 h-3 z
    M6,6 h3 v1 h-3 z
    M5,7 h3 v1 h-3 z
    M4,8 h4 v2 h-4 z
    M3,10 h5 v2 h-5 z
    M3,12 h6 v1 h-6 z
    M3,13 h7 v1 h-7 z M19,13 h1 v1 h-1 z
    M4,14 h7 v1 h-7 z M18,14 h2 v1 h-2 z
    M4,15 h10 v1 h-10 z M16,15 h3 v1 h-3 z
    M5,16 h14 v1 h-14 z
    M6,17 h12 v1 h-12 z
    M7,18 h10 v1 h-10 z
    M9,19 h6 v1 h-6 z
  "/>
  <!-- Bright Cream-Gold Highlight along the outer left & lower curve -->
  <path fill="#fef08a" d="
    M9,4 h1 v1 h-1 z
    M7,5 h2 v1 h-2 z
    M6,6 h2 v1 h-2 z
    M5,7 h2 v1 h-2 z
    M4,8 h2 v2 h-2 z
    M3,10 h3 v3 h-3 z
    M4,13 h3 v2 h-3 z
    M5,15 h3 v2 h-3 z
    M7,17 h4 v1 h-4 z
    M19,13 h1 v1 h-1 z
  "/>
  <path fill="#ffffff" d="
    M5,8 h1 v2 h-1 z
    M4,10 h1 v3 h-1 z
    M5,13 h1 v2 h-1 z
  "/>
  <!-- Warm Amber Shading along inner concave curve & bottom rim -->
  <path fill="#eab308" d="
    M9,5 h1 v1 h-1 z
    M8,6 h1 v2 h-1 z
    M7,8 h1 v4 h-1 z
    M8,12 h1 v1 h-1 z
    M9,13 h1 v1 h-1 z
    M10,14 h1 v1 h-1 z
    M11,15 h8 v1 h-8 z
    M14,16 h5 v1 h-5 z
    M11,18 h6 v1 h-6 z
    M9,19 h6 v1 h-6 z
  "/>
</svg>`;

  // 3. Planet Saturnus (Pixel Ringed Planet in cosmic purple & aurora cyan)
  const saturnSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" shape-rendering="crispEdges">
  <!-- Dark outline for planet & ring -->
  <path fill="#0e081c" d="M6,2 h4 v1 h2 v1 h2 v3 h-1 v1 h-1 v2 h-1 v2 h-1 v1 h-4 v-1 h-2 v1 h-3 v-3 h1 v-1 h1 v-2 h1 v-2 h1 z"/>
  <!-- Back ring tips -->
  <path fill="#00b4d8" d="M12,4 h2 v2 h-2 z M2,10 h2 v2 h-2 z"/>
  <!-- Planet sphere base (Cosmic Purple) -->
  <path fill="#9333ea" d="M6,3 h4 v1 h1 v1 h1 v5 h-1 v1 h-1 v1 h-4 v-1 h-1 v-1 h-1 v-5 h1 v-1 h1 z"/>
  <!-- Planet upper highlight & atmospheric band -->
  <path fill="#c084fc" d="M6,3 h3 v1 h2 v1 h-6 v-1 h1 z M4,6 h6 v1 h-6 z"/>
  <rect x="6" y="4" width="2" height="1" fill="#f3e8ff"/>
  <!-- Planet shadow bottom-right -->
  <path fill="#6b21a8" d="M6,10 h5 v1 h-1 v1 h-4 z M10,8 h2 v2 h-2 z"/>
  <!-- Front diagonal aurora cyan ring sweeping across planet -->
  <path fill="#00ffd5" d="M13,5 h1 v1 h-2 v1 h-2 v1 h-2 v1 h-2 v1 h-2 v1 h-2 v-1 h2 v-1 h2 v-1 h2 v-1 h2 v-1 h2 v-1 h1 z"/>
  <path fill="#b8fff3" d="M9,7 h2 v1 h-2 z M6,8 h3 v1 h-3 z"/>
</svg>`;

  // 4. Aurora (Pixel Northern Lights curtains with stars)
  const auroraSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" shape-rendering="crispEdges">
  <!-- Tiny stars -->
  <rect x="2" y="2" width="1" height="1" fill="#ffffff"/>
  <rect x="13" y="2" width="1" height="1" fill="#fde047"/>
  <rect x="3" y="13" width="1" height="1" fill="#00ffd5"/>
  <!-- Dark backdrop outline -->
  <path fill="#0e081c" d="M4,1 h3 v1 h2 v1 h3 v1 h2 v7 h-1 v2 h-3 v1 h-3 v-1 h-3 v-1 h-2 v-7 h1 v-2 h1 z"/>
  <!-- Top magenta-violet aurora tips -->
  <path fill="#c026d3" d="M5,2 h2 v2 h-2 z M7,3 h2 v2 h-2 z M10,4 h2 v2 h-2 z M3,4 h2 v2 h-2 z"/>
  <path fill="#a855f7" d="M5,4 h2 v2 h-2 z M7,5 h3 v2 h-3 z M10,6 h3 v2 h-3 z M3,6 h2 v2 h-2 z"/>
  <!-- Middle electric blue-cyan aurora wave -->
  <path fill="#00b4d8" d="M3,8 h2 v2 h-2 z M5,6 h2 v3 h-2 z M7,7 h3 v3 h-3 z M10,8 h3 v2 h-3 z"/>
  <!-- Lower bright aurora cyan & emerald ribbon -->
  <path fill="#00ffd5" d="M3,10 h2 v1 h-2 z M5,9 h2 v2 h-2 z M7,10 h3 v2 h-3 z M10,10 h3 v2 h-3 z"/>
  <path fill="#b8fff3" d="M5,11 h2 v1 h-2 z M7,12 h3 v1 h-3 z M10,12 h2 v1 h-2 z"/>
</svg>`;

  // 5. Meteor (Pixel Falling Star / Shooting Meteor 🌠 on 24x24 pixel grid)
  const meteorSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="64" height="64" shape-rendering="crispEdges">
  <!-- Detached trailing pixel sparks at top-left -->
  <rect x="2" y="2" width="1" height="1" fill="#00ffd5"/>
  <rect x="6" y="1" width="1" height="1" fill="#fde047"/>
  <rect x="1" y="6" width="1" height="1" fill="#e879f9"/>
  <rect x="3" y="4" width="1" height="1" fill="#ffffff"/>

  <!-- 1px Dark Pixel Outline for Tail & Falling Star Head -->
  <path fill="#0e081c" d="
    M5,2 h3 v1 h2 v1 h2 v1 h2 v2 h2 v2 h1 v-1 h2 v2 h1 v2 h3 v2 h-1 v2 h-1 v1 h1 v3 h-3 v-1 h-2 v-1 h-1 v1 h-2 v1 h-3 v-3 h1 v-2 h-2 v-1 h-2 v-1 h-2 v-2 h-2 v-1 h-2 v-1 h-2 v-3 h2 v-1 h-1 v-2 h2 z
  "/>

  <!-- Upper Tail Streak (Cosmic Violet-Magenta) -->
  <path fill="#a855f7" d="M6,3 h2 v1 h2 v1 h2 v1 h-2 v-1 h-2 v-1 h-2 z"/>
  <path fill="#e879f9" d="M12,6 h2 v2 h2 v2 h-2 v-2 h-2 z"/>

  <!-- Center Main Tail Streak (Aurora Cyan -> Bright Mint) -->
  <path fill="#00b4d8" d="M4,5 h2 v1 h2 v1 h-2 v-1 h-2 z"/>
  <path fill="#00ffd5" d="M8,7 h2 v1 h2 v2 h2 v2 h-3 v-2 h-2 v-1 h-1 z"/>
  <path fill="#b8fff3" d="M13,11 h2 v2 h-2 z"/>

  <!-- Lower Tail Streak (Warm Amber -> Gold) -->
  <path fill="#f59e0b" d="M3,8 h2 v1 h2 v1 h2 v1 h-2 v-1 h-2 v-1 h-2 z"/>
  <path fill="#facc15" d="M9,11 h2 v1 h2 v2 h-2 v-1 h-2 z"/>

  <!-- Falling Star Head at Bottom-Right (Golden 5-Point Star) -->
  <path fill="#f59e0b" d="
    M17,10 h1 v2 h1 v2 h3 v1 h-2 v2 h1 v3 h-2 v-1 h-2 v-1 h-1 v1 h-2 v1 h-2 v-3 h1 v-2 h-2 v-1 h3 v-2 h1 v-2 z
  "/>
  <path fill="#fde047" d="
    M17,11 h1 v2 h1 v1 h2 v1 h-2 v2 h1 v2 h-2 v-1 h-2 v1 h-2 v-2 h1 v-2 h-2 v-1 h2 v-1 h1 v-2 z
  "/>
  <!-- White-Hot Glowing Core of the Falling Star -->
  <path fill="#ffffff" d="
    M16,14 h3 v2 h-3 z
    M17,13 h1 v4 h-1 z
  "/>
</svg>`;

  window.STICKER_DATA_URLS = {
    star: svgToDataUrl(starSvg),
    moon: svgToDataUrl(moonSvg),
    saturn: svgToDataUrl(saturnSvg),
    aurora: svgToDataUrl(auroraSvg),
    meteor: svgToDataUrl(meteorSvg)
  };

  // Sync button preview images on DOM ready
  const syncStickerPreviewImages = () => {
    document.querySelectorAll('.filmstrip-emoji-btn[data-sticker]').forEach((btn) => {
      const key = btn.getAttribute('data-sticker');
      const url = key && window.STICKER_DATA_URLS[key];
      if (!url) return;
      btn.setAttribute('data-sticker-src', url);
      const img = btn.querySelector('.filmstrip-emoji-img');
      if (img) {
        img.src = url;
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncStickerPreviewImages);
  } else {
    syncStickerPreviewImages();
  }
})();
