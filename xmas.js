/* ================= Tuoni Christmas mod =================
   Injected client-side on top of the live Tuoni UI (no source changes).
   Santa-hat logo, per-OS candy art, Rudolph on command send,
   snowfall with settling piles when a new beacon appears. */
(function () {
  'use strict';
  if (window.__xmasMod) return; window.__xmasMod = true;

  /* The Grinch sets this; every decorator/loop below bails out so nothing re-grows
     after the theme has been "stolen" (a page reload brings it all back). */
  var stolen = false;
  console.log('[xmas-mod] active v2');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ======================= ART (inline SVG) ======================= */
  var ART = {};

  ART.hat =
    '<svg viewBox="0 0 120 112" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">' +
    '<defs>' +
      '<linearGradient id="xh-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5d62"/><stop offset=".55" stop-color="#e5484d"/><stop offset="1" stop-color="#b21f28"/></linearGradient>' +
      '<radialGradient id="xh-pom" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4dbdc"/></radialGradient>' +
      '<linearGradient id="xh-brim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe6e2"/></linearGradient>' +
    '</defs>' +
    '<path d="M28,74 C22,36 46,10 74,15 C95,19 103,37 93,49 C84,42 69,45 57,55 C43,66 34,69 37,78 Z" fill="url(#xh-red)" stroke="#9e1c23" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M37,78 C34,69 43,66 57,55 C69,45 84,42 93,49 C86,56 70,57 58,65 C47,72 41,75 44,80 Z" fill="#000" opacity=".13"/>' +
    '<path d="M50,20 C62,15 78,17 88,27" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".35"/>' +
    '<path d="M12,67 C12,57 30,52 60,52 C90,52 108,57 108,67 C108,78 90,84 60,84 C30,84 12,78 12,67 Z" fill="url(#xh-brim)" stroke="#cfd6d2" stroke-width="1.5"/>' +
    '<g fill="#ffffff">' +
      '<circle cx="24" cy="67" r="9"/><circle cx="42" cy="71" r="10"/><circle cx="60" cy="72" r="10.5"/><circle cx="78" cy="71" r="10"/><circle cx="96" cy="67" r="9"/>' +
    '</g>' +
    '<circle cx="97" cy="44" r="13" fill="url(#xh-pom)" stroke="#cfd6d2" stroke-width="1"/>' +
    '</svg>';

  ART.cane =
    '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M10 29 V12 a6 6 0 0 1 12 0" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>' +
    '<path d="M10 29 V12 a6 6 0 0 1 12 0" fill="none" stroke="#e5484d" stroke-width="7.5" stroke-linecap="butt" stroke-dasharray="3.4 5.2"/>' +
    '<path d="M10.5 28 V12 a5.5 5.5 0 0 1 11 0" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>' +
    '</svg>';

  ART.bonbon =
    '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><radialGradient id="xb" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#ff8a8e"/><stop offset=".6" stop-color="#e5484d"/><stop offset="1" stop-color="#b4242a"/></radialGradient></defs>' +
    '<path d="M4 16 L10 11 L10 21 Z" fill="#ff9aa0"/><path d="M28 16 L22 11 L22 21 Z" fill="#ff9aa0"/>' +
    '<circle cx="16" cy="16" r="8.5" fill="url(#xb)" stroke="#a81f24" stroke-width="1"/>' +
    '<ellipse cx="13" cy="13" rx="2.6" ry="1.7" fill="#ffffff" opacity=".65" transform="rotate(-35 13 13)"/>' +
    '</svg>';

  ART.lollipop =
    '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="15" y="16" width="2.4" height="14" rx="1.2" fill="#e7c89a"/>' +
    '<circle cx="16" cy="12" r="10" fill="#ffffff" stroke="#d8c2a0" stroke-width="1"/>' +
    '<path d="M16 12 m0 -9 a9 9 0 0 1 9 9 a4.5 4.5 0 0 1 -9 0 a2.2 2.2 0 0 0 4.4 0" fill="none" stroke="#e5484d" stroke-width="2.6"/>' +
    '<path d="M16 12 m0 9 a9 9 0 0 1 -9 -9 a4.5 4.5 0 0 1 9 0 a2.2 2.2 0 0 0 -4.4 0" fill="none" stroke="#41c359" stroke-width="2.6"/>' +
    '<circle cx="12.5" cy="8.5" r="2" fill="#ffffff" opacity=".6"/>' +
    '</svg>';

  ART.gumdrop =
    '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><linearGradient id="xg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ee88a"/><stop offset="1" stop-color="#2f9e4a"/></linearGradient></defs>' +
    '<path d="M6 25 C6 13 11 6 16 6 C21 6 26 13 26 25 Z" fill="url(#xg)" stroke="#1f7a37" stroke-width="1"/>' +
    '<g fill="#ffffff" opacity=".85"><circle cx="12" cy="19" r="1"/><circle cx="18" cy="15" r="1"/><circle cx="20" cy="22" r="1"/><circle cx="14" cy="24" r="1"/><circle cx="16" cy="11" r="1"/></g>' +
    '<path d="M11 12 C13 9 16 8 18 9" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
    '</svg>';

  ART.peppermint =
    '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="16" cy="16" r="11" fill="#ffffff" stroke="#d8dad6" stroke-width="1"/>' +
    '<g fill="#e5484d">' +
      '<path d="M16 16 L16 5 A11 11 0 0 1 24.5 9 Z"/>' +
      '<path d="M16 16 L27 16 A11 11 0 0 1 23 24.5 Z"/>' +
      '<path d="M16 16 L16 27 A11 11 0 0 1 7.5 23 Z"/>' +
      '<path d="M16 16 L5 16 A11 11 0 0 1 9 7.5 Z"/>' +
    '</g>' +
    '<circle cx="16" cy="16" r="2.4" fill="#e5484d"/>' +
    '<circle cx="12" cy="11" r="2" fill="#ffffff" opacity=".6"/>' +
    '</svg>';

  ART.rudolph =
    '<svg viewBox="0 0 170 120" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<radialGradient id="xr-nose" cx=".38" cy=".36" r=".72"><stop offset="0" stop-color="#ff9a9c"/><stop offset=".5" stop-color="#ff2d2d"/><stop offset="1" stop-color="#bf0000"/></radialGradient>' +
      '<filter id="xr-glow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<linearGradient id="xr-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5723e"/><stop offset="1" stop-color="#835a30"/></linearGradient>' +
    '</defs>' +
    /* far legs + hooves (behind body) */
    '<g fill="#775127">' +
      '<path d="M62 68 L70 68 L62 107 L55 107 Z"/>' +
      '<path d="M92 68 L100 68 L103 107 L96 107 Z"/>' +
    '</g>' +
    '<g fill="#3a2410"><rect x="53" y="104" width="11" height="6" rx="2"/><rect x="95" y="104" width="11" height="6" rx="2"/></g>' +
    /* body + belly + tail */
    '<ellipse cx="82" cy="58" rx="33" ry="20" fill="url(#xr-body)"/>' +
    '<ellipse cx="84" cy="66" rx="24" ry="9" fill="#c7996a" opacity=".4"/>' +
    '<path d="M51 52 C44 50 44 59 50 61 C50 57 53 55 55 54 Z" fill="#835a30"/>' +
    /* near legs + hooves (in front of body) */
    '<g fill="#95642f">' +
      '<path d="M72 70 L80 70 L76 110 L69 110 Z"/>' +
      '<path d="M96 70 L104 70 L107 110 L100 110 Z"/>' +
    '</g>' +
    '<g fill="#2f1d0c"><rect x="67" y="107" width="11" height="6" rx="2"/><rect x="99" y="107" width="11" height="6" rx="2"/></g>' +
    /* neck */
    '<path d="M104 46 C114 46 122 38 127 28 L139 33 C136 46 123 54 110 54 Z" fill="url(#xr-body)"/>' +
    /* head + integrated snout (same colour) */
    '<path d="M126 34 C126 24 132 18 140 18 C147 18 152 24 152 31 C156 31 167 33 168 43 C169 51 160 55 151 51 C146 54 139 54 134 50 C129 47 126 41 126 34 Z" fill="#8f5f32"/>' +
    /* muzzle shading near nose */
    '<ellipse cx="156" cy="44" rx="9" ry="7" fill="#a97c4a" opacity=".5"/>' +
    /* ear */
    '<path d="M128 22 C123 16 125 9 131 10 C133 15 133 20 132 24 Z" fill="#7f552c"/>' +
    /* antlers */
    '<g fill="none" stroke="#caa36a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M133 18 C130 8 130 2 134 -4"/><path d="M131 8 C126 5 123 1 121 -4"/>' +
      '<path d="M146 17 C149 7 150 1 156 -3"/><path d="M147 7 C152 4 156 1 158 -4"/>' +
    '</g>' +
    /* eye + collar + bell + nose */
    '<circle cx="138" cy="31" r="2.6" fill="#241405"/><circle cx="139" cy="30" r="1" fill="#fff"/>' +
    '<path d="M116 43 C118 48 123 51 129 48" fill="none" stroke="#c0282d" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path d="M116 43 C118 48 123 51 129 48" fill="none" stroke="#e5484d" stroke-width="1.7" stroke-linecap="round"/>' +
    '<rect x="121.1" y="49.5" width="1.4" height="2.4" fill="#d9a53b"/>' +
    '<circle cx="121.8" cy="54" r="2.9" fill="#f5c451" stroke="#d9a53b" stroke-width=".8"/>' +
    '<circle cx="120.7" cy="52.9" r=".7" fill="#fff" opacity=".7"/>' +
    '<circle cx="121.8" cy="55.8" r=".7" fill="#d9a53b"/>' +
    '<circle cx="167" cy="44" r="6.6" fill="url(#xr-nose)" filter="url(#xr-glow)"/>' +
    '</svg>';

  ART.sleigh =
    '<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><linearGradient id="xs-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5d62"/><stop offset="1" stop-color="#c0282d"/></linearGradient></defs>' +
    /* gold runner/skid, sweeping up into a curl at the front (right) */
    '<path d="M5 22 C2.5 22 2.5 19 5.5 19 L26 19 C31 19 33 15.5 29.5 12.5" fill="none" stroke="#f5c451" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    /* red sleigh body / seat: curved back at the left, swept-down front at the right */
    '<path d="M8 19 L8 12 C8 9.8 9.5 8.5 12 8.5 L25 8.5 C26.5 8.5 27 9.8 25.6 12 C23 16 19 19 13.5 19 Z" fill="url(#xs-red)" stroke="#9e1c23" stroke-width="1.1" stroke-linejoin="round"/>' +
    /* wrapped gift sitting in the sleigh */
    '<rect x="12.5" y="3" width="8.5" height="6" rx="1" fill="#41c359" stroke="#1f7a37" stroke-width=".8"/>' +
    '<path d="M16.75 3 V9 M12.5 6 H21" stroke="#ffe08a" stroke-width="1.1"/>' +
    '<circle cx="16.75" cy="3" r="1.4" fill="#ffe08a"/>' +
    '</svg>';

  ART.tree =
    '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="52" y="128" width="16" height="18" rx="2" fill="#7a4a22"/>' +
    '<g stroke="#1f7a37" stroke-width="1">' +
      '<path d="M60 10 L92 56 L70 56 L98 96 L74 96 L104 134 L16 134 L46 96 L22 96 L50 56 L28 56 Z" fill="#2fae54"/>' +
    '</g>' +
    '<path d="M60 10 L74 30 L60 30 Z" fill="#41c359"/>' +
    '<polygon points="60,2 64,13 76,13 66,20 70,32 60,24 50,32 54,20 44,13 56,13" fill="#ffd568" stroke="#e0a21e" stroke-width="1"/>' +
    '<g>' +
      '<circle cx="60" cy="46" r="4" fill="#e5484d"/><circle cx="46" cy="70" r="4" fill="#5cc8ff"/><circle cx="74" cy="72" r="4" fill="#ffd568"/>' +
      '<circle cx="40" cy="104" r="4.5" fill="#e5484d"/><circle cx="60" cy="100" r="4.5" fill="#ffffff"/><circle cx="82" cy="106" r="4.5" fill="#5cc8ff"/>' +
      '<circle cx="30" cy="126" r="5" fill="#ffd568"/><circle cx="60" cy="122" r="5" fill="#e5484d"/><circle cx="90" cy="126" r="5" fill="#41c359"/>' +
    '</g>' +
    '</svg>';

  ART.gift =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="11" width="16" height="10" rx="1.4" fill="#e5484d"/>' +
    '<rect x="4" y="11" width="16" height="3.5" fill="#c0282d"/>' +
    '<rect x="10.3" y="11" width="3.4" height="10" fill="#ffd568"/>' +
    '<rect x="3" y="9.5" width="18" height="3.6" rx="1" fill="#f0b429"/>' +
    '<path d="M12 9.5 C9 4.5 5 6.5 7.2 8.8 C8.4 10 11 9.6 12 9.5 C13 9.6 15.6 10 16.8 8.8 C19 6.5 15 4.5 12 9.5 Z" fill="#ffd568" stroke="#e0a21e" stroke-width=".6"/>' +
    '</svg>';

  ART.wreath =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="12" cy="12" r="8" fill="none" stroke="#2f9e4a" stroke-width="4.6"/>' +
    '<circle cx="12" cy="12" r="8" fill="none" stroke="#41c359" stroke-width="4.6" stroke-dasharray="2.4 3" stroke-linecap="round"/>' +
    '<circle cx="12" cy="12" r="8" fill="none" stroke="#1f7a37" stroke-width="4.6" stroke-dasharray="1 7" stroke-dashoffset="3" opacity=".7"/>' +
    '<g fill="#e5484d">' +
    '<circle cx="12" cy="4.1" r="1.1"/><circle cx="19.9" cy="12" r="1.1"/><circle cx="12" cy="19.9" r="1.1"/><circle cx="4.1" cy="12" r="1.1"/>' +
    '<circle cx="6.4" cy="6.4" r="1"/><circle cx="17.6" cy="6.4" r="1"/><circle cx="17.6" cy="17.6" r="1"/><circle cx="6.4" cy="17.6" r="1"/>' +
    '</g>' +
    '<g transform="translate(12 20.4)">' +
    '<path d="M0 0 L-3.6 -2.1 L-3.6 2.1 Z" fill="#e5484d"/><path d="M0 0 L3.6 -2.1 L3.6 2.1 Z" fill="#e5484d"/>' +
    '<path d="M-0.4 0 L-2.6 4 M0.4 0 L2.6 4" stroke="#e5484d" stroke-width="1.3" stroke-linecap="round"/>' +
    '<circle cx="0" cy="0" r="1.2" fill="#c0282d"/></g>' +
    '</svg>';

  /* gift that pops its lid when clicked (payloads icon) */
  ART.giftbox =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<g class="gb-base">' +
    '<rect x="5" y="11" width="14" height="9" rx="1.3" fill="#e5484d"/>' +
    '<rect x="5" y="11" width="14" height="2.6" fill="#c0282d"/>' +
    '<rect x="10.4" y="11" width="3.2" height="9" fill="#ffd568"/>' +
    '</g>' +
    '<g class="gb-lid">' +
    '<rect x="3.4" y="8.4" width="17.2" height="3.6" rx="1.1" fill="#f0b429"/>' +
    '<path d="M12 8.4 C9.3 3.6 5.4 5.4 7.3 7.6 C8.4 8.9 11 8.5 12 8.4 C13 8.5 15.6 8.9 16.7 7.6 C18.6 5.4 14.7 3.6 12 8.4 Z" fill="#ffd568" stroke="#e0a21e" stroke-width=".5"/>' +
    '</g>' +
    '<g class="gb-spark" opacity="0"><path d="M12 1.5 L12.9 3.8 L15.2 3.8 L13.3 5.4 L14 7.7 L12 6.3 L10 7.7 L10.7 5.4 L8.8 3.8 L11.1 3.8 Z" fill="#fff6c8"/></g>' +
    '</svg>';

  ART.navbell =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M12 4.6 C7.6 4.6 7 9 6.6 12 C6.2 14.4 5.1 16 4.2 17 L19.8 17 C18.9 16 17.8 14.4 17.4 12 C17 9 16.4 4.6 12 4.6 Z" fill="#f5c451" stroke="#d98b1e" stroke-width="1"/>' +
    '<ellipse cx="9.5" cy="9.2" rx="1.3" ry="2.3" fill="#fff" opacity=".5"/>' +
    '<circle cx="12" cy="18.9" r="2.1" fill="#f0b429" stroke="#d98b1e" stroke-width=".8"/>' +
    '<rect x="11.2" y="2.5" width="1.6" height="2.3" rx=".6" fill="#d98b1e"/>' +
    '<path d="M9 3.4 L12 2.4 L15 3.4" fill="none" stroke="#e5484d" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="12" cy="2.9" r="1.3" fill="#c0282d"/></svg>';

  ART.navparcel =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4.5" y="6" width="15" height="13" rx="1.4" fill="#2fae54" stroke="#1f7a37" stroke-width="1"/>' +
    '<rect x="10.4" y="6" width="3.2" height="13" fill="#e5484d"/>' +
    '<rect x="4.5" y="10.8" width="15" height="3.2" fill="#e5484d"/>' +
    '<path d="M12 6 L8.4 4 L8.4 6 Z" fill="#e5484d"/><path d="M12 6 L15.6 4 L15.6 6 Z" fill="#e5484d"/>' +
    '<circle cx="12" cy="6" r="1.1" fill="#c0282d"/></svg>';

  ART.navglobe =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M5 13 a7 7 0 0 1 14 0 Z" fill="#bfe3ff" opacity=".4"/>' +
    '<circle cx="12" cy="13" r="7" fill="none" stroke="#7fb8e0" stroke-width="1"/>' +
    '<path d="M12 8 L14.4 12 L13 12 L15 15 L9 15 L11 12 L9.6 12 Z" fill="#2fae54"/>' +
    '<ellipse cx="12" cy="15.4" rx="6" ry="1.3" fill="#fff"/>' +
    '<g fill="#fff"><circle cx="8.5" cy="10" r=".6"/><circle cx="15" cy="9" r=".6"/><circle cx="14.5" cy="12.5" r=".5"/><circle cx="9.5" cy="12.5" r=".5"/></g>' +
    '<rect x="8.5" y="16.2" width="7" height="1.6" fill="#a9712f"/>' +
    '<rect x="7" y="17.4" width="10" height="3.3" rx="1.2" fill="#8a5a2b" stroke="#6b4420" stroke-width=".8"/></svg>';

  ART.navsack =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M6 11.5 C6 9.5 9 8.5 12 8.5 C15 8.5 18 9.5 18 11.5 C19 15.5 18.8 20.3 12 20.3 C5.2 20.3 5 15.5 6 11.5 Z" fill="#c0282d" stroke="#9e1c23" stroke-width="1"/>' +
    '<path d="M7.5 12.5 C9.5 11.6 14.5 11.6 16.5 12.5" fill="none" stroke="#e5484d" stroke-width="1.2" opacity=".6"/>' +
    '<path d="M8 8.6 C8 7 16 7 16 8.6 L15 10.4 C13 9.4 11 9.4 9 10.4 Z" fill="#e5484d" stroke="#9e1c23" stroke-width="1" stroke-linejoin="round"/>' +
    '<path d="M8 8.4 Q12 10.2 16 8.4" fill="none" stroke="#f5c451" stroke-width="1.4"/>' +
    '<rect x="10" y="4.6" width="4" height="3.6" rx=".6" fill="#2fae54" stroke="#1f7a37" stroke-width=".6"/>' +
    '<rect x="11.6" y="4.6" width=".8" height="3.6" fill="#ffd568"/></svg>';

  ART.navginger =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<g fill="#b5712e" stroke="#8a5320" stroke-width="1" stroke-linejoin="round">' +
    '<circle cx="12" cy="6.3" r="3"/>' +
    '<path d="M12 9 C14.5 9 15.4 10.6 15.4 13 L18 14.8 L16.5 16.4 L15 15.1 C15 17 14.6 18.6 14.6 20.2 L9.4 20.2 C9.4 18.6 9 17 9 15.1 L7.5 16.4 L6 14.8 L8.6 13 C8.6 10.6 9.5 9 12 9 Z"/></g>' +
    '<g fill="#fff"><circle cx="10.9" cy="5.9" r=".55"/><circle cx="13.1" cy="5.9" r=".55"/><circle cx="12" cy="12.6" r=".7"/><circle cx="12" cy="15.6" r=".7"/></g>' +
    '<path d="M10.8 7.5 Q12 8.3 13.2 7.5" fill="none" stroke="#fff" stroke-width=".7" stroke-linecap="round"/>' +
    '<path d="M8.7 13 L10 12.4 M15.3 13 L14 12.4" stroke="#fff" stroke-width=".8" stroke-linecap="round"/></svg>';

  ART.navelf =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M6 10 C6 5 9 3 12 3 C15 3 18 5 18 10 Z" fill="#2fae54" stroke="#1f7a37" stroke-width="1" stroke-linejoin="round"/>' +
    '<path d="M17.6 9.6 C19 8.6 20.4 9.2 20.4 10.6 C20.4 11.8 19.2 12.3 18 11.6" fill="#2fae54" stroke="#1f7a37" stroke-width="1"/>' +
    '<circle cx="20.2" cy="10.8" r="1.3" fill="#fff"/>' +
    '<rect x="6" y="9.6" width="12" height="2" rx="1" fill="#fff"/>' +
    '<path d="M7 15 L5 13.8 L7.2 16.4 Z" fill="#f3c89a" stroke="#d6a876" stroke-width=".6"/>' +
    '<path d="M17 15 L19 13.8 L16.8 16.4 Z" fill="#f3c89a" stroke="#d6a876" stroke-width=".6"/>' +
    '<circle cx="12" cy="15.4" r="4.8" fill="#f3c89a" stroke="#d6a876" stroke-width=".8"/>' +
    '<circle cx="10.3" cy="15" r=".75" fill="#3a2a1a"/><circle cx="13.7" cy="15" r=".75" fill="#3a2a1a"/>' +
    '<circle cx="9.4" cy="16.6" r="1" fill="#f0a3a3" opacity=".7"/><circle cx="14.6" cy="16.6" r="1" fill="#f0a3a3" opacity=".7"/>' +
    '<path d="M10.5 17.4 Q12 18.5 13.5 17.4" fill="none" stroke="#3a2a1a" stroke-width=".8" stroke-linecap="round"/></svg>';

  ART.navscroll =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="6.5" y="5" width="11" height="14" fill="#f3e4c0" stroke="#c9b88c" stroke-width="1"/>' +
    '<rect x="5" y="3.4" width="14" height="2.7" rx="1.35" fill="#e2cfa0" stroke="#c9b88c" stroke-width=".8"/>' +
    '<rect x="5" y="17.9" width="14" height="2.7" rx="1.35" fill="#e2cfa0" stroke="#c9b88c" stroke-width=".8"/>' +
    '<path d="M8.4 9 L9.2 9.9 L10.7 8.1M8.4 12.2 L9.2 13.1 L10.7 11.3" fill="none" stroke="#2fae54" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M8.4 15.4 L9.2 16.3 L10.7 14.5" fill="none" stroke="#e5484d" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M11.8 9 H15.6M11.8 12.2 H15.6M11.8 15.4 H15.6" stroke="#b09a6a" stroke-width="1" stroke-linecap="round"/></svg>';

  /* Hosts toolbar icon -> snow globe with a little house (a "host") inside */
  ART.globehost =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="12" cy="11" r="7.5" fill="#bfe3ff" opacity=".35"/>' +
    '<path d="M5 13.5 a7.5 7.5 0 0 0 14 0 Z" fill="#fff"/>' +
    '<rect x="10" y="9.6" width="5" height="4" fill="#e5484d"/>' +
    '<path d="M9.2 9.8 L12.5 6.7 L15.8 9.8 Z" fill="#2fae54" stroke="#1f7a37" stroke-width=".6" stroke-linejoin="round"/>' +
    '<path d="M9.4 9.7 L12.5 6.8 L15.6 9.7" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round"/>' +
    '<rect x="11.7" y="11.3" width="1.5" height="2.3" fill="#f5c451"/>' +
    '<g fill="#fff"><circle cx="8" cy="8" r=".6"/><circle cx="16" cy="7.6" r=".6"/><circle cx="15.6" cy="11" r=".5"/><circle cx="8.4" cy="11.4" r=".5"/></g>' +
    '<circle cx="12" cy="11" r="7.5" fill="none" stroke="#7fb8e0" stroke-width="1"/>' +
    '<rect x="8.5" y="16.2" width="7" height="1.6" fill="#a9712f"/>' +
    '<rect x="7" y="17.4" width="10" height="3.3" rx="1.2" fill="#8a5a2b" stroke="#6b4420" stroke-width=".8"/></svg>';

  /* Credentials toolbar icon -> candy-cane key */
  ART.keycred =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><pattern id="xk-stripe" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
    '<rect width="5" height="5" fill="#ffffff"/><rect width="2.5" height="5" fill="#e5484d"/></pattern></defs>' +
    '<g fill="url(#xk-stripe)" stroke="#9e1c23" stroke-width="1" stroke-linejoin="round">' +
    '<path fill-rule="evenodd" d="M12 2 a4.4 4.4 0 1 0 .01 0 Z M12 4.8 a1.7 1.7 0 1 1 0 3.4 a1.7 1.7 0 0 1 0 -3.4 Z"/>' +
    '<rect x="10.6" y="9.8" width="2.8" height="11.4" rx="1.1"/>' +
    '<rect x="13.4" y="15.6" width="2.6" height="1.9" rx=".4"/>' +
    '<rect x="13.4" y="18.6" width="3.5" height="1.9" rx=".4"/></g>' +
    '<circle cx="12" cy="1.3" r="1" fill="#e5484d" stroke="#a81f24" stroke-width=".3"/>' +
    '<path d="M10.5 1.1 Q12 -.2 13.5 1.1" fill="none" stroke="#2fae54" stroke-width="1.3" stroke-linecap="round"/></svg>';

  /* Agents Table toolbar icon -> advent-calendar grid */
  ART.gridcal =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><pattern id="xt-stripe" width="4.6" height="4.6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
    '<rect width="4.6" height="4.6" fill="#ffffff"/><rect width="2.3" height="4.6" fill="#e5484d"/></pattern></defs>' +
    '<rect x="3" y="4.5" width="18" height="15.5" rx="2" fill="#f3e9d2" stroke="#c9b88c" stroke-width="1"/>' +
    '<path d="M3 6.5 a2 2 0 0 1 2 -2 h14 a2 2 0 0 1 2 2 v1.4 h-18 Z" fill="url(#xt-stripe)" stroke="#c9b88c" stroke-width=".4"/>' +
    '<rect x="4.6" y="9.4" width="4.4" height="4.4" rx=".6" fill="#f0b429" stroke="#d98b1e" stroke-width=".5"/><circle cx="7.8" cy="11.6" r=".55" fill="#fff" opacity=".65"/>' +
    '<rect x="9.6" y="9.4" width="4.4" height="4.4" rx=".6" fill="#41c359" stroke="#1f7a37" stroke-width=".5"/><circle cx="12.8" cy="11.6" r=".55" fill="#fff" opacity=".65"/>' +
    '<rect x="14.6" y="9.4" width="4.4" height="4.4" rx=".6" fill="#e5484d" stroke="#9e1c23" stroke-width=".5"/><circle cx="17.8" cy="11.6" r=".55" fill="#fff" opacity=".65"/>' +
    '<rect x="4.6" y="14.6" width="4.4" height="4.4" rx=".6" fill="#41c359" stroke="#1f7a37" stroke-width=".5"/><circle cx="7.8" cy="16.8" r=".55" fill="#fff" opacity=".65"/>' +
    '<rect x="9.6" y="14.6" width="4.4" height="4.4" rx=".6" fill="#e5484d" stroke="#9e1c23" stroke-width=".5"/><circle cx="12.8" cy="16.8" r=".55" fill="#fff" opacity=".65"/>' +
    '<rect x="14.6" y="14.6" width="4.4" height="4.4" rx=".6" fill="#f0b429" stroke="#d98b1e" stroke-width=".5"/><circle cx="17.8" cy="16.8" r=".55" fill="#fff" opacity=".65"/></svg>';

  /* Compromised Graph toolbar icon -> network of baubles joined by garland */
  ART.graphnode =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<g stroke="#2fae54" stroke-width="1.7" stroke-linecap="round" fill="none">' +
    '<path d="M12 4.3 L4.6 12.5"/><path d="M12 4.3 L19.4 12.5"/><path d="M4.6 12.5 L12 20.8"/><path d="M19.4 12.5 L12 20.8"/></g>' +
    '<rect x="11.2" y="0.6" width="1.6" height="1.5" rx=".3" fill="#d9a53b"/><circle cx="12" cy="4.3" r="2.4" fill="#e5484d" stroke="#9e1c23" stroke-width=".6"/><circle cx="11.2" cy="3.5" r=".6" fill="#fff" opacity=".65"/>' +
    '<rect x="3.8" y="8.8" width="1.6" height="1.5" rx=".3" fill="#d9a53b"/><circle cx="4.6" cy="12.5" r="2.4" fill="#f5c451" stroke="#d98b1e" stroke-width=".6"/><circle cx="3.8" cy="11.7" r=".6" fill="#fff" opacity=".65"/>' +
    '<rect x="18.6" y="8.8" width="1.6" height="1.5" rx=".3" fill="#d9a53b"/><circle cx="19.4" cy="12.5" r="2.4" fill="#5cc8ff" stroke="#2f8fc0" stroke-width=".6"/><circle cx="18.6" cy="11.7" r=".6" fill="#fff" opacity=".65"/>' +
    '<rect x="11.2" y="17.1" width="1.6" height="1.5" rx=".3" fill="#d9a53b"/><circle cx="12" cy="20.8" r="2.4" fill="#41c359" stroke="#1f7a37" stroke-width=".6"/><circle cx="11.2" cy="20" r=".6" fill="#fff" opacity=".65"/></svg>';

  ART.holly =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<g stroke="#166031" stroke-width=".7" stroke-linejoin="round">' +
    '<path d="M12 13.5 C9.2 12.4 5.4 12.9 3.8 10.4 C6.2 10.6 6.8 8.6 6.2 6.4 C8.7 7.6 11 9.2 12 13.5 Z" fill="#2e9e4a"/>' +
    '<path d="M12 13.5 C14.8 12.4 18.6 12.9 20.2 10.4 C17.8 10.6 17.2 8.6 17.8 6.4 C15.3 7.6 13 9.2 12 13.5 Z" fill="#39bd5b"/>' +
    '<path d="M12 13.5 C11 10.6 11.4 6.8 13.4 5.2 C13.7 7.8 13.4 10.9 12 13.5 Z" fill="#2e9e4a"/></g>' +
    '<path d="M11.6 12.6 L7.4 8.8 M12.4 12.6 L16.6 8.8" stroke="#166031" stroke-width=".55" opacity=".5" fill="none"/>' +
    '<circle cx="10.5" cy="15.6" r="1.7" fill="#e5484d" stroke="#a81f24" stroke-width=".4"/>' +
    '<circle cx="13.5" cy="15.9" r="1.7" fill="#f05a5f" stroke="#a81f24" stroke-width=".4"/>' +
    '<circle cx="12" cy="17.9" r="1.7" fill="#d2353a" stroke="#a81f24" stroke-width=".4"/>' +
    '<circle cx="10" cy="15" r=".5" fill="#fff" opacity=".85"/><circle cx="13" cy="15.3" r=".5" fill="#fff" opacity=".85"/></svg>';

  ART.coal =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><linearGradient id="xcoal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b525c"/><stop offset="1" stop-color="#2f343c"/></linearGradient></defs>' +
    '<path d="M5.5 14.4 C4.4 11.6 6.4 9.3 9.2 9.2 C10.7 7.6 14.2 7.7 16 9.8 C19 9.6 20.9 12.4 19.2 15.1 C18.2 17.4 14 18.6 11 18 C7.8 17.6 6.3 16.4 5.5 14.4 Z" fill="url(#xcoal)" stroke="#1f232a" stroke-width="1" stroke-linejoin="round"/>' +
    '<path d="M9.2 11 L12 13 L10.2 15.8 M16 11 L14 14 L16.6 15" fill="none" stroke="#5c646f" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M8 12.6 L9.6 12 M12.6 16.6 L14.6 16" stroke="#6e7682" stroke-width=".7" stroke-linecap="round"/>' +
    '<circle cx="12.6" cy="15.1" r="1" fill="#ff8a3d"/><circle cx="12.6" cy="15.1" r="1.9" fill="#ff8a3d" opacity=".25"/>' +
    '<circle cx="10.8" cy="12.3" r=".6" fill="#ffb169"/>' +
    '<circle cx="9.3" cy="10.6" r=".55" fill="#aeb4bd" opacity=".9"/></svg>';

  ART.snowman =
    '<svg viewBox="0 0 80 112" xmlns="http://www.w3.org/2000/svg">' +
    '<ellipse cx="40" cy="94" rx="27" ry="16" fill="#e7eef0"/>' +
    '<circle cx="40" cy="64" r="21" fill="#f0f6f6"/>' +
    '<circle cx="40" cy="31" r="14" fill="#fbffff"/>' +
    '<rect x="27" y="15" width="26" height="5" rx="2" fill="#263238"/><rect x="31" y="2" width="18" height="14" rx="2" fill="#263238"/><rect x="30" y="12" width="20" height="4" fill="#e5484d"/>' +
    '<circle cx="35" cy="29" r="1.9" fill="#263238"/><circle cx="45" cy="29" r="1.9" fill="#263238"/>' +
    '<path d="M40 32 L53 35 L40 37 Z" fill="#f0872e"/>' +
    '<path d="M34 35 Q40 41 46 35" fill="none" stroke="#263238" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path d="M26 45 Q40 54 54 45 L54 50 Q40 58 26 50 Z" fill="#e5484d"/><rect x="47" y="48" width="7" height="17" rx="2" fill="#e5484d"/>' +
    '<circle cx="40" cy="60" r="1.7" fill="#263238"/><circle cx="40" cy="70" r="1.7" fill="#263238"/>' +
    '<path d="M21 64 L5 55" stroke="#7a4a22" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M11 59 L5 55 L6 61" stroke="#7a4a22" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M59 64 L75 55" stroke="#7a4a22" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M69 59 L75 55 L74 61" stroke="#7a4a22" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  ART.bow =
    '<svg viewBox="0 0 40 30" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M20 15 C12 4 2 6 4 15 C2 24 12 26 20 15Z" fill="#ffd568" stroke="#d9a21e" stroke-width="1.3"/>' +
    '<path d="M20 15 C28 4 38 6 36 15 C38 24 28 26 20 15Z" fill="#ffd568" stroke="#d9a21e" stroke-width="1.3"/>' +
    '<path d="M16 16 L9 27 M24 16 L31 27" stroke="#f0b429" stroke-width="2.6" stroke-linecap="round"/>' +
    '<circle cx="20" cy="15" r="3.6" fill="#f6c43e" stroke="#d9a21e" stroke-width="1.3"/></svg>';

  /* candy-cane striped letter for the OS cell */
  function candyLetter(ch, id) {
    return '<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><pattern id="' + id + '" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
      '<rect width="7" height="7" fill="#ffffff"/><rect width="3.5" height="7" fill="#e5484d"/></pattern></defs>' +
      '<text x="14" y="22" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="26" ' +
      'fill="url(#' + id + ')" stroke="#9e1c23" stroke-width="1" paint-order="stroke">' + ch + '</text></svg>';
  }
  /* one candy per OS, consistent so the badge itself identifies the OS.
     known OSes read as their brand logo filled with candy-cane stripes. */
  var OSNAME = { windows: 'Windows', linux: 'Linux', apple: 'macOS', android: 'Android', question: 'OS not detected' };

  /* brand-logo silhouettes; @F@ is replaced with the candy-cane stripe fill */
  var OSLOGO = {
    apple:
      '<path d="M21.9 17.2c0-3 2.4-4.4 2.5-4.5-1.4-2-3.5-2.3-4.2-2.3-1.8-.2-3.5 1-4.4 1s-2.3-1-3.8-1c-1.9 0-3.7 1.1-4.7 2.9-2 3.5-.5 8.6 1.4 11.4.9 1.4 2 2.9 3.5 2.8 1.4-.1 1.9-.9 3.6-.9s2.1.9 3.6.9 2.4-1.4 3.3-2.7c1-1.6 1.5-3.1 1.5-3.2-.1 0-2.9-1.1-2.9-4.6Z" fill="@F@" stroke="#9e1c23" stroke-width=".9" stroke-linejoin="round"/>' +
      '<path d="M18.9 7.9c.8-1 1.3-2.3 1.2-3.6-1.1 0-2.5.8-3.3 1.7-.7.8-1.3 2.1-1.2 3.4 1.2.1 2.5-.6 3.3-1.5Z" fill="@F@" stroke="#9e1c23" stroke-width=".9" stroke-linejoin="round"/>',
    windows:
      '<g fill="@F@" stroke="#9e1c23" stroke-width=".9">' +
      '<rect x="5" y="5.5" width="9.6" height="9.6" rx=".6"/><rect x="17.4" y="5.5" width="9.6" height="9.6" rx=".6"/>' +
      '<rect x="5" y="17.9" width="9.6" height="9.6" rx=".6"/><rect x="17.4" y="17.9" width="9.6" height="9.6" rx=".6"/></g>',
    android:
      '<path d="M9 9.5 7 6.3M23 9.5l2-3.2" stroke="#9e1c23" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M7 19a9 9 0 0 1 18 0Z" fill="@F@" stroke="#9e1c23" stroke-width=".9" stroke-linejoin="round"/>' +
      '<circle cx="12.3" cy="14.6" r="1.15" fill="#fff"/><circle cx="19.7" cy="14.6" r="1.15" fill="#fff"/>' +
      '<rect x="7" y="20.4" width="18" height="7.6" rx="2.4" fill="@F@" stroke="#9e1c23" stroke-width=".9"/>',
    linux:
      '<path d="M16 3c-3.1 0-4.7 2.5-4.7 5.4 0 1.7.1 2.5-1 3.8-1.6 2-2.9 3.4-2.9 6.3 0 1.3.5 2.2 1.3 2.7-.4 1-1.1 2-1.9 2.7-.9.8-.5 1.9.8 2 0 .9.7 1.6 2 1.6h12.8c1.3 0 2-.7 2-1.6 1.3-.1 1.7-1.2.8-2-.8-.7-1.5-1.7-1.9-2.7.8-.5 1.3-1.4 1.3-2.7 0-2.9-1.3-4.3-2.9-6.3-1.1-1.3-1-2.1-1-3.8C20.7 5.5 19.1 3 16 3Z" fill="@F@" stroke="#9e1c23" stroke-width=".9" stroke-linejoin="round"/>' +
      '<circle cx="13.3" cy="9.8" r="1.5" fill="#fff"/><circle cx="18.7" cy="9.8" r="1.5" fill="#fff"/>' +
      '<circle cx="13.5" cy="10.1" r=".6" fill="#263238"/><circle cx="18.5" cy="10.1" r=".6" fill="#263238"/>' +
      '<path d="M14.2 12.2 16 13.6l1.8-1.4-1.8-1.2Z" fill="#f0b429" stroke="#d98b1e" stroke-width=".4"/>' +
      '<path d="M12.5 28.5l-2 2.2h3.4Zm7 0 2 2.2h-3.4Z" fill="#f0b429"/>'
  };
  function candyLogo(key) {
    var id = 'cl-' + key, body = OSLOGO[key];
    if (!body) return candyLetter('?', 'cc-q');
    return '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><pattern id="' + id + '" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
      '<rect width="8" height="8" fill="#ffffff"/><rect width="4" height="8" fill="#e5484d"/></pattern></defs>' +
      body.replace(/@F@/g, 'url(#' + id + ')') + '</svg>';
  }

  /* ======================= Pixel-art icon set (shared) =======================
     Nav/logo icons as pixel art: each drawn once to a 24x24 canvas with a uniform 1px
     outline, cached as a PNG data-URI, then delivered wrapped in <svg><image> so ALL the
     existing CSS (sizing + the hover animations that target `svg`) keeps working unchanged. */
  var PIX = (function () {
    var P = { white:'#fbffff', snow2:'#e3edf0', shade:'#cfe1f0', red:'#e5484d', redDk:'#c0282d', redLt:'#ff6b70',
      green:'#41c359', greenDk:'#1e7a3c', greenMid:'#2fae54', gold:'#ffd568', goldDk:'#e0a21e', blue:'#5cc8ff', blueDk:'#2f8fc0',
      coal:'#26323a', brown:'#8a5a2b', brownDk:'#5e3918', skin:'#f3c89a', carrot:'#f0872e', parch:'#f3e4c0', parchDk:'#cdb985', ink:'#141a1f' };
    var G = 24, cv = document.createElement('canvas'); cv.width = G; cv.height = G; var o = cv.getContext('2d');
    function rect(x,y,w,h,c){ o.fillStyle=c; o.fillRect(x|0,y|0,w|0,h|0); }
    function px(x,y,c){ o.fillStyle=c; o.fillRect(x|0,y|0,1,1); }
    function disc(cx,cy,r,c){ o.fillStyle=c; cx=Math.round(cx);cy=Math.round(cy); for(var y=-r;y<=r;y++){ var s=Math.round(Math.sqrt(r*r-y*y)); o.fillRect(cx-s,cy+y,s*2+1,1);} }
    function ring(cx,cy,r,c){ o.fillStyle=c; cx=Math.round(cx);cy=Math.round(cy); for(var a=0;a<360;a+=12){ o.fillRect(cx+Math.round(Math.cos(a*Math.PI/180)*r), cy+Math.round(Math.sin(a*Math.PI/180)*r),1,1);} }
    function line(x0,y0,x1,y1,c){ x0|=0;y0|=0;x1|=0;y1|=0; var dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx-dy; o.fillStyle=c; while(true){ o.fillRect(x0,y0,1,1); if(x0===x1&&y0===y1)break; var e2=2*e; if(e2>-dy){e-=dy;x0+=sx;} if(e2<dx){e+=dx;y0+=sy;} } }
    function tri(cx,topY,h,wScale,c){ o.fillStyle=c; for(var r=0;r<h;r++){ var w=Math.round((r+1)*wScale); o.fillRect(cx-w,topY+r,w*2+1,1);} }
    /* shared heraldic shield silhouette for the integrity badges */
    function shieldBase(body,shade,bevel){
      rect(6,3,12,1,body); rect(6,4,12,9,body); rect(7,13,10,2,body); rect(8,15,8,2,body); rect(9,17,6,1,body); rect(10,18,4,1,body); rect(11,19,2,1,body); rect(12,20,1,1,body);
      o.fillStyle=shade; o.fillRect(12,3,6,10); o.fillRect(12,13,5,2); o.fillRect(12,15,4,2); o.fillRect(12,17,3,1); o.fillRect(12,18,2,1);
      if(bevel){ o.fillStyle=bevel; o.fillRect(6,3,12,1); o.fillRect(6,4,2,7); }
    }
    function hexc(s){ s=s.replace('#',''); return [parseInt(s.substr(0,2),16),parseInt(s.substr(2,2),16),parseInt(s.substr(4,2),16)]; }
    function outlineCtx(ctx,w,h,col){ var img=ctx.getImageData(0,0,w,h), d=img.data, c=hexc(col), add=[]; function f(x,y){ return !(x<0||y<0||x>=w||y>=h) && d[(y*w+x)*4+3]>8; } for(var y=0;y<h;y++){ for(var x=0;x<w;x++){ if(!f(x,y) && (f(x-1,y)||f(x+1,y)||f(x,y-1)||f(x,y+1))){ add.push(y*w+x); } } } for(var i=0;i<add.length;i++){ var p=add[i]*4; d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255; } ctx.putImageData(img,0,0); }
    function outline(col){ outlineCtx(o,cv.width,cv.height,col); }
    /* pixel fairy-light bulb, tinted per colour */
    var bc=document.createElement('canvas'); bc.width=12; bc.height=16; var bo=bc.getContext('2d'); var bulbCache={};
    function bulb(hex){ if(bulbCache[hex]) return bulbCache[hex]; bo.clearRect(0,0,12,16);
      bo.fillStyle='#3a4a2e'; bo.fillRect(4,0,4,3); bo.fillRect(5,0,2,1);                       // dark holder/cap
      var cc=hexc(hex); var yy, s;
      bo.fillStyle=hex; for(yy=-5;yy<=5;yy++){ s=Math.round(Math.sqrt(25-yy*yy)); bo.fillRect(6-s,9+yy,s*2+1,1); }   // bulb body
      bo.fillStyle='rgba('+Math.round(cc[0]*0.62)+','+Math.round(cc[1]*0.62)+','+Math.round(cc[2]*0.62)+',1)';
      for(yy=1;yy<=5;yy++){ s=Math.round(Math.sqrt(25-yy*yy)); bo.fillRect(6,9+yy,s,1); }         // lower-right shade
      bo.fillStyle='rgba(255,255,255,.85)'; bo.fillRect(3,6,2,2);                                 // glint
      outlineCtx(bo,12,16,'#141a1f');
      return bulbCache[hex]=bc.toDataURL('image/png'); }
    var ICONS = {
      hat:function(){ var cap=[[7,13,5],[8,11,7],[9,10,8],[10,8,9],[11,7,10],[12,6,11],[13,5,12],[14,4,13],[15,4,13]]; for(var i=0;i<cap.length;i++) rect(cap[i][1],cap[i][0],cap[i][2],1,P.red); for(i=0;i<cap.length;i++) rect(cap[i][1]+cap[i][2]-3,cap[i][0],3,1,P.redDk); rect(6,12,3,2,P.redLt); rect(3,15,16,4,P.white); rect(3,18,16,1,P.snow2); disc(18,7,2,P.white); disc(18,7,1,P.snow2); },
      navelf:function(){ px(15,2,P.green); rect(14,3,2,1,P.green); rect(13,4,3,1,P.green); rect(12,5,4,1,P.green); rect(11,6,6,1,P.green); rect(9,7,8,1,P.green); rect(8,8,9,1,P.green); o.fillStyle=P.greenDk; o.fillRect(13,4,1,5); disc(16,2,1,P.white); rect(6,9,12,2,P.white); disc(12,14,4,P.skin); px(7,14,P.skin); px(6,13,P.skin); px(17,14,P.skin); px(18,13,P.skin); px(10,12,P.coal); px(14,12,P.coal); px(9,14,'#f0a3a3'); px(15,14,'#f0a3a3'); px(10,15,P.coal); px(14,15,P.coal); rect(11,16,3,1,P.coal); },
      navbell:function(){ rect(6,16,12,2,P.gold); var rows=[[7,11,2],[8,10,4],[9,9,6],[10,8,8],[11,7,10],[12,7,10],[13,6,12],[14,6,12],[15,6,12]]; for(var i=0;i<rows.length;i++) rect(rows[i][1],rows[i][0],rows[i][2],1,P.gold); rect(6,16,12,2,P.goldDk); disc(12,19,1,P.goldDk); rect(10,15,2,2,'#fff2c0'); rect(11,4,2,3,P.goldDk); line(9,5,12,3,P.red); line(15,5,12,3,P.red); px(12,3,P.redDk); },
      navparcel:function(){ rect(5,11,14,9,P.red); rect(5,11,14,3,P.redDk); rect(10,11,4,9,P.gold); rect(4,9,16,3,P.goldDk); rect(4,9,16,1,P.gold); line(12,9,8,5,P.gold); line(12,9,16,5,P.gold); disc(8,5,2,P.gold); disc(16,5,2,P.gold); disc(12,9,1,P.goldDk); },
      navglobe:function(){ disc(12,11,7,'#cfeaff'); tri(12,6,8,0.7,P.greenMid); rect(11,14,2,2,P.brown); rect(5,16,14,1,P.white); px(8,9,P.white); px(15,8,P.white); px(14,13,P.white); px(9,13,P.white); ring(12,11,7,P.blueDk); rect(7,18,10,2,P.brown); rect(5,20,14,2,P.brownDk); },
      navginger:function(){ disc(12,5,3,P.brown); rect(8,9,8,6,P.brown); rect(4,9,4,4,P.brown); rect(16,9,4,4,P.brown); rect(8,15,3,5,P.brown); rect(13,15,3,5,P.brown); px(8,19,P.brownDk); px(15,19,P.brownDk); rect(4,12,4,1,P.white); rect(16,12,4,1,P.white); rect(8,18,3,1,P.white); rect(13,18,3,1,P.white); px(10,4,P.white); px(14,4,P.white); px(10,6,P.white); rect(11,7,2,1,P.white); px(13,6,P.white); px(12,10,P.red); px(12,12,P.green); },
      navscroll:function(){ rect(7,5,10,14,P.parch); rect(5,4,14,2,P.parchDk); rect(5,18,14,2,P.parchDk); rect(5,3,14,1,P.parch); rect(5,20,14,1,P.parch); line(9,9,10,10,P.greenMid); line(10,10,12,8,P.greenMid); line(9,13,10,14,P.red); line(10,14,12,12,P.red); rect(13,9,3,1,P.parchDk); rect(13,13,3,1,P.parchDk); },
      navsack:function(){ var rows=[[10,8,8],[11,7,10],[12,6,12],[13,6,12],[14,6,12],[15,7,10],[16,7,10],[17,8,8]]; for(var i=0;i<rows.length;i++) rect(rows[i][1],rows[i][0],rows[i][2],1,P.red); for(i=0;i<rows.length;i++) rect(rows[i][1]+rows[i][2]-3,rows[i][0],3,1,P.redDk); rect(8,8,8,2,P.redDk); rect(8,7,8,1,P.red); rect(7,8,10,1,P.gold); disc(8,9,1,P.goldDk); disc(16,9,1,P.goldDk); rect(10,3,4,4,P.green); rect(11,3,1,4,P.gold); rect(10,4,4,1,P.gold); },
      bauble:function(){ rect(11,3,2,2,P.goldDk); rect(11,2,2,1,P.gold); disc(12,13,7,P.green); o.fillStyle=P.greenDk; for(var y=1;y<=7;y++){ var s=Math.round(Math.sqrt(49-y*y)); o.fillRect(12,13+y,s,1);} rect(8,9,3,2,'#9fffb8'); rect(6,13,12,1,P.gold); rect(8,16,8,1,P.goldDk); },
      navplus:function(){ rect(10,4,4,16,P.green); rect(4,10,16,4,P.green); rect(10,4,4,2,'#6ee88a'); rect(4,10,2,4,'#6ee88a'); },
      navnews:function(){ rect(6,5,12,15,P.parch); rect(6,4,12,1,P.parchDk); rect(6,20,12,1,P.parchDk); rect(8,9,8,1,P.parchDk); rect(8,12,8,1,P.parchDk); rect(8,15,5,1,P.parchDk); rect(15,4,1,4,P.gold); rect(13,6,5,1,P.gold); px(14,4,P.gold); px(16,4,P.gold); },
      navgear:function(){ var tt=[[11,2],[11,19],[2,11],[19,11],[5,5],[16,5],[5,16],[16,16]]; for(var k=0;k<tt.length;k++) rect(tt[k][0],tt[k][1],3,3,P.goldDk); disc(12,12,6,P.gold); o.fillStyle=P.goldDk; for(var y=1;y<=6;y++){ var s=Math.round(Math.sqrt(36-y*y)); o.fillRect(12,12+y,s,1); } disc(12,12,2,'#141a1f'); },
      navwreath:function(){ for(var a=0;a<360;a+=7){ var x=12+Math.round(Math.cos(a*Math.PI/180)*7), y=12+Math.round(Math.sin(a*Math.PI/180)*7); rect(x-1,y-1,3,3,P.green); } for(a=0;a<360;a+=24){ x=12+Math.round(Math.cos(a*Math.PI/180)*7); y=12+Math.round(Math.sin(a*Math.PI/180)*7); px(x,y,P.greenDk); } rect(11,4,2,1,P.red); rect(18,11,1,2,P.red); rect(11,18,2,1,P.red); rect(4,11,1,2,P.red); px(7,7,P.red); px(16,16,P.red); rect(10,19,2,2,P.red); rect(13,19,2,2,P.red); rect(11,20,3,1,P.redDk); },
      navchat:function(){ rect(4,5,16,10,P.greenMid); rect(4,5,16,2,P.green); rect(8,15,3,3,P.greenMid); rect(7,9,10,1,P.white); rect(7,12,7,1,P.white); },
      navradar:function(){ ring(12,12,8,P.greenMid); ring(12,12,5,P.green); disc(12,12,1,P.greenDk); line(12,12,19,6,P.green); rect(16,7,2,2,P.red); },
      globehost:function(){ disc(12,11,7,'#cfeaff'); tri(12,6,4,1.1,P.green); rect(9,10,6,4,P.red); rect(9,10,6,1,P.redDk); rect(11,12,2,2,P.gold); rect(5,16,14,1,P.white); px(8,9,P.white); px(15,9,P.white); ring(12,11,7,P.blueDk); rect(7,18,10,2,P.brown); rect(5,20,14,2,P.brownDk); },
      keycred:function(){ for(var a=0;a<360;a+=18){ var x=12+Math.round(Math.cos(a*Math.PI/180)*3), y=7+Math.round(Math.sin(a*Math.PI/180)*3); px(x,y,P.gold); } disc(12,7,2,P.gold); px(12,7,'#141a1f'); rect(11,9,2,11,P.gold); rect(13,15,3,2,P.gold); rect(13,18,2,2,P.gold); },
      gridcal:function(){ rect(4,5,16,15,P.parch); rect(4,5,16,3,P.red); rect(4,5,16,1,P.redDk); var cols=[P.gold,P.green,P.blue,P.green,P.red,P.gold]; for(var r=0;r<2;r++){ for(var c=0;c<3;c++){ rect(6+c*5,10+r*5,3,3,cols[r*3+c]); } } },
      graphnode:function(){ line(12,5,5,13,P.greenMid); line(12,5,19,13,P.greenMid); line(5,13,12,20,P.greenMid); line(19,13,12,20,P.greenMid); disc(12,5,2,P.red); disc(5,13,2,P.gold); disc(19,13,2,P.blue); disc(12,20,2,P.green); },
      navscript:function(){ rect(4,4,16,16,'#17241a'); rect(4,4,16,3,P.greenDk); px(6,5,P.red); px(8,5,P.gold); px(10,5,P.green); line(7,10,9,12,P.green); line(9,12,7,14,P.green); rect(11,13,6,1,P.gold); rect(7,16,10,1,P.greenMid); },
      navgift:function(){ rect(5,12,14,8,P.red); rect(5,12,14,2,P.redDk); rect(10,12,4,8,P.gold); rect(4,8,16,4,P.gold); rect(4,8,16,1,'#ffe9a0'); disc(9,7,2,P.gold); disc(15,7,2,P.gold); px(12,8,P.goldDk); px(12,3,'#fff6c8'); px(11,4,'#fff6c8'); px(13,4,'#fff6c8'); },
      snowman:function(){ disc(12,19,5,P.white); disc(12,12,4,P.white); disc(12,6,3,P.white); o.fillStyle=P.shade; var yy,s; for(yy=1;yy<=5;yy++){ s=Math.round(Math.sqrt(25-yy*yy)); o.fillRect(12,19+yy,s,1); } for(yy=1;yy<=4;yy++){ s=Math.round(Math.sqrt(16-yy*yy)); o.fillRect(12,12+yy,s,1); } rect(8,2,8,1,P.coal); rect(9,0,6,2,P.coal); rect(9,1,6,1,P.red); px(10,5,P.coal); px(13,5,P.coal); rect(12,6,2,1,P.carrot); px(11,7,P.coal); px(12,8,P.coal); px(13,7,P.coal); rect(8,9,8,1,P.red); rect(14,9,1,3,P.redDk); px(12,11,P.coal); px(12,14,P.coal); line(7,12,3,10,P.brown); line(17,12,21,10,P.brown); },
      reindeer:function(){ rect(7,16,1,4,P.brownDk); rect(10,16,1,4,P.brownDk); rect(13,16,1,4,P.brownDk); rect(15,16,1,4,P.brownDk); rect(6,11,10,5,P.brown); disc(10,13,4,P.brown); o.fillStyle=P.brownDk; o.fillRect(6,15,10,1); rect(4,11,2,2,P.brown); rect(14,7,3,5,P.brown); disc(17,6,3,P.brown); rect(19,6,3,2,P.brown); rect(15,4,1,2,P.brownDk); rect(16,1,1,4,P.brownDk); rect(14,2,2,1,P.brownDk); rect(16,0,2,1,P.brownDk); rect(19,1,1,4,P.brownDk); rect(20,2,2,1,P.brownDk); rect(18,0,2,1,P.brownDk); px(18,6,P.coal); disc(22,7,1,P.red); },
      reindeerB:function(){ rect(8,16,1,4,P.brownDk); rect(11,16,1,4,P.brownDk); rect(12,16,1,4,P.brownDk); rect(14,16,1,4,P.brownDk); rect(6,10,10,5,P.brown); disc(10,12,4,P.brown); o.fillStyle=P.brownDk; o.fillRect(6,14,10,1); rect(4,10,2,2,P.brown); rect(14,6,3,5,P.brown); disc(17,5,3,P.brown); rect(19,5,3,2,P.brown); rect(15,3,1,2,P.brownDk); rect(16,0,1,4,P.brownDk); rect(14,1,2,1,P.brownDk); rect(19,0,1,4,P.brownDk); rect(20,1,2,1,P.brownDk); px(18,5,P.coal); disc(22,6,1,P.red); },
      oswindows:function(){ rect(4,4,7,7,P.red); rect(13,4,7,7,P.green); rect(4,13,7,7,P.gold); rect(13,13,7,7,P.blue); rect(5,5,2,2,'#ff8a8e'); rect(14,5,2,2,'#7fe29a'); },
      osapple:function(){ var R=[[4,10,11],[4,13,14],[5,9,15],[6,8,16],[7,7,17],[8,7,17],[9,6,17],[10,6,15],[11,6,14],[12,6,15],[13,6,17],[14,7,17],[15,7,16],[16,8,15],[17,9,14],[18,10,13]],i; for(i=0;i<R.length;i++) rect(R[i][1],R[i][0],R[i][2]-R[i][1]+1,1,P.red); o.fillStyle=P.redDk; o.fillRect(14,13,4,1); o.fillRect(13,14,5,1); o.fillRect(13,15,4,1); o.fillRect(12,16,4,1); o.fillRect(11,17,4,1); rect(8,7,2,2,P.redLt); rect(13,2,2,1,P.green); rect(14,1,2,1,P.green); px(15,0,'#6ee88a'); px(12,3,P.greenDk); },
      oslinux:function(){ disc(12,7,4,'#26323a'); rect(7,10,10,8,'#26323a'); disc(12,13,5,'#26323a'); rect(9,12,6,6,P.white); disc(12,15,3,P.white); px(10,6,P.white); px(14,6,P.white); px(10,6,'#26323a'); px(14,6,'#26323a'); rect(11,8,2,2,'#f0872e'); rect(8,18,3,2,'#f0872e'); rect(13,18,3,2,'#f0872e'); },
      osandroid:function(){ rect(6,9,12,5,P.green); disc(12,9,6,P.green); rect(16,3,1,5,P.greenDk); rect(7,3,1,5,P.greenDk); px(9,9,P.white); px(15,9,P.white); rect(6,15,12,5,P.green); rect(8,20,2,2,P.green); rect(14,20,2,2,P.green); },
      shUntrusted:function(){ shieldBase('#26323a','#1a2228',null); line(12,8,10,11,'#3a4a52'); line(12,8,14,11,'#3a4a52'); },
      shLow:function(){ shieldBase(P.blue,P.blueDk,'#a8e4ff'); rect(11,10,2,2,P.white); px(12,8,P.white); px(12,13,P.white); px(9,11,P.white); px(15,11,P.white); },
      shMedium:function(){ shieldBase(P.green,P.greenDk,'#9fffb8'); rect(12,8,1,7,P.white); rect(9,11,7,1,P.white); px(10,9,P.white); px(14,9,P.white); px(10,13,P.white); px(14,13,P.white); },
      shHigh:function(){ shieldBase(P.gold,P.goldDk,'#fff6c8'); px(12,8,P.white); rect(11,9,3,1,P.white); rect(10,10,5,1,P.white); rect(11,11,3,1,P.white); px(10,13,P.white); px(14,13,P.white); px(12,11,P.goldDk); },
      shSystem:function(){ shieldBase(P.red,P.redDk,P.redLt); rect(8,13,8,2,P.goldDk); rect(8,13,8,1,P.gold); rect(8,11,2,2,P.gold); rect(11,10,2,3,P.gold); rect(14,11,2,2,P.gold); px(8,10,P.white); px(12,9,P.white); px(15,10,P.white); px(10,13,P.red); px(13,13,P.white); },
      shUnknown:function(){ shieldBase('#26323a','#1a2228',null); rect(10,8,4,1,P.gold); px(14,9,P.gold); px(13,10,P.gold); px(12,11,P.gold); px(12,12,P.gold); px(12,14,P.gold); },
      sleigh:function(){ rect(4,12,14,5,P.red); rect(4,12,14,2,P.redDk); rect(15,9,5,8,P.red); rect(15,9,5,2,P.redDk); line(3,18,17,18,P.gold); line(17,18,21,14,P.gold); rect(3,16,1,3,P.gold); rect(16,16,1,3,P.gold); rect(6,7,6,5,P.green); rect(8,7,2,5,P.gold); rect(6,8,6,1,P.gold); disc(9,7,1,P.gold); },
      navshield:function(){ shieldBase(P.green,P.greenDk,'#9fffb8'); line(9,10,11,13,P.white); line(11,13,16,8,P.white); px(11,14,P.white); },
      navperson:function(){ disc(12,7,3,P.skin); rect(11,4,3,1,'#5e3918'); rect(10,5,5,1,'#5e3918'); px(10,7,P.coal); px(14,7,P.coal); rect(11,9,2,1,'#a56a45'); rect(9,11,6,1,P.green); px(10,12,P.greenDk); px(13,12,P.greenDk); rect(8,12,8,1,P.red); rect(7,13,10,1,P.red); rect(6,14,12,6,P.red); rect(6,14,12,1,'#ff6b70'); },
      navserver:function(){ var y; for(y=0;y<3;y++){ rect(5,5+y*6,14,5,'#2a3a46'); rect(5,5+y*6,14,1,'#3e5260'); } px(7,7,P.green); px(7,13,P.gold); px(7,19,P.blue); rect(14,7,3,1,'#5c6f7e'); rect(14,13,3,1,'#5c6f7e'); rect(14,19,3,1,'#5c6f7e'); },
      navkeyboard:function(){ rect(3,7,18,11,'#2a3a46'); rect(3,7,18,2,'#3e5260'); rect(4,10,16,7,'#1e2a33'); [5,8,11,14,17].forEach(function(x){ rect(x,11,2,1,'#9fb0bd'); }); [6,9,12,15].forEach(function(x){ rect(x,14,2,1,'#9fb0bd'); }); rect(8,16,8,1,'#c6d4e1'); },
      holly:function(){ var Lf=[[5,7,2],[6,6,4],[7,5,5],[8,5,6],[9,6,5],[10,7,4],[11,9,3],[12,10,2]],i,y,c; for(i=0;i<Lf.length;i++){ y=Lf[i][0]; c=(y<8?P.greenMid:(y<11?P.green:P.greenDk)); rect(Lf[i][1],y,Lf[i][2],1,c); rect(23-Lf[i][1]-Lf[i][2]+1,y,Lf[i][2],1,c); } o.fillStyle=P.greenDk; o.fillRect(7,7,1,3); o.fillRect(16,7,1,3); disc(11,14,1,P.red); disc(14,14,1,P.redDk); disc(12,16,1,P.red); px(11,13,'#ffd6d6'); px(14,13,'#ffc0c0'); },
      navcrown:function(){ rect(5,14,14,4,P.gold); rect(5,14,14,1,'#ffe79a'); rect(5,17,14,1,P.goldDk); rect(5,10,3,5,P.gold); rect(11,8,3,7,P.gold); rect(17,10,3,5,P.gold); rect(8,12,3,3,P.gold); rect(14,12,3,3,P.gold); px(6,9,P.gold); px(12,7,P.gold); px(18,9,P.gold); px(6,8,P.redLt); px(12,6,P.redLt); px(18,8,P.redLt); px(8,15,P.red); px(12,15,P.green); px(15,15,P.blue); o.fillStyle=P.goldDk; o.fillRect(13,8,1,7); o.fillRect(19,10,1,5); },
      navlock:function(){ rect(8,5,2,5,P.goldDk); rect(14,5,2,5,P.goldDk); rect(9,3,6,1,P.gold); rect(9,4,6,1,P.goldDk); px(8,4,P.gold); px(15,4,P.gold); rect(6,9,12,10,P.gold); rect(6,9,12,1,'#ffe79a'); rect(6,18,12,1,P.goldDk); disc(12,13,1,P.brownDk); rect(11,14,2,3,P.brownDk); },
      navclock:function(){ disc(12,12,8,P.gold); disc(12,12,7,'#fff6e0'); px(12,6,P.goldDk); px(12,18,P.goldDk); px(6,12,P.goldDk); px(18,12,P.goldDk); o.fillStyle=P.coal; o.fillRect(12,8,1,5); o.fillRect(12,12,4,1); px(12,12,P.red); },
      navtrash:function(){ rect(5,6,14,2,P.red); rect(9,4,6,2,P.red); rect(5,6,14,1,P.redLt); rect(6,8,12,12,'#b5343a'); rect(6,8,12,1,P.redDk); o.fillStyle=P.redDk; o.fillRect(9,9,1,10); o.fillRect(12,9,1,10); o.fillRect(15,9,1,10); },
      navblock:function(){ disc(12,12,9,P.redLt); disc(12,12,8,P.red); rect(5,11,14,2,P.white); },
      navmonitor:function(){ rect(3,5,18,12,'#2a3a46'); rect(4,6,16,9,'#1a6ea0'); rect(4,6,16,1,'#4aa8d8'); rect(3,4,18,1,P.white); px(6,3,P.white); px(14,3,P.white); rect(10,17,4,2,'#2a3a46'); rect(7,19,10,1,'#3e5260'); rect(6,8,8,1,P.greenMid); rect(6,10,6,1,'#8fd0a0'); rect(6,12,9,1,'#6a90a8'); },
      navbomb:function(){ disc(11,15,6,P.coal); px(8,12,'#3e4d57'); px(9,11,'#55646e'); px(8,13,'#3e4d57'); rect(10,8,3,2,'#3e4d57'); rect(10,7,3,1,'#55646e'); line(12,7,15,5,P.brown); px(15,4,P.carrot); px(16,3,P.gold); px(15,3,P.white); px(17,4,P.redLt); },
      navrocket:function(){ px(11,3,P.gold); rect(10,4,4,1,P.gold); rect(9,5,6,1,P.gold); rect(9,6,6,9,P.white); rect(9,6,1,9,P.shade); o.fillStyle=P.red; o.fillRect(9,8,6,1); o.fillRect(9,11,6,1); disc(12,8,1,P.blueDk); rect(7,12,2,4,P.red); rect(15,12,2,4,P.red); px(7,16,P.redDk); px(16,16,P.redDk); rect(10,15,4,2,P.carrot); rect(11,17,2,2,P.gold); px(11,19,P.redLt); },
      navgate:function(){ var xs=[4,9,14,19],i; o.fillStyle=P.brown; for(i=0;i<xs.length;i++){ o.fillRect(xs[i],8,3,12); px(xs[i],7,P.brown); px(xs[i]+2,7,P.brown); px(xs[i]+1,6,P.brown); } o.fillStyle=P.brownDk; o.fillRect(3,10,18,2); o.fillRect(3,15,18,2); for(i=0;i<xs.length;i++){ px(xs[i]+1,5,P.white); rect(xs[i],6,3,1,P.white); } },
      navdll:function(){ rect(5,4,11,16,P.parch); rect(5,4,11,1,P.white); rect(5,19,11,1,P.parchDk); o.fillStyle=P.parchDk; o.fillRect(8,8,6,1); o.fillRect(8,10,6,1); o.fillRect(8,12,4,1); disc(16,16,3,P.gold); disc(16,16,1,P.parchDk); px(16,12,P.goldDk); px(16,20,P.goldDk); px(12,16,P.goldDk); px(20,16,P.goldDk); },
      navpencil:function(){ rect(9,3,6,2,'#f3b0b0'); rect(9,5,6,1,P.goldDk); rect(9,6,6,8,P.white); o.fillStyle=P.red; o.fillRect(9,8,6,2); o.fillRect(9,12,6,1); rect(9,6,1,8,P.shade); rect(10,14,4,1,'#e8c89a'); rect(11,15,2,1,'#e8c89a'); px(12,16,P.coal); },
      navdownload:function(){ rect(10,4,4,6,P.green); o.fillStyle=P.green; o.fillRect(8,10,8,1); o.fillRect(9,11,6,1); o.fillRect(10,12,4,1); o.fillRect(11,13,2,1); rect(5,16,14,3,'#3e5260'); rect(5,16,14,1,'#5a6f7e'); px(7,15,P.white); px(16,15,P.white); px(11,15,P.white); },
      navplug:function(){ rect(7,8,10,8,'#8696a4'); rect(7,8,10,1,'#a4b4c0'); rect(10,6,4,2,'#8696a4'); o.fillStyle=P.gold; o.fillRect(8,15,1,2); o.fillRect(10,15,1,2); o.fillRect(12,15,1,2); o.fillRect(14,15,1,2); rect(11,2,2,5,'#2a3a46'); px(9,4,P.red); px(14,4,P.green); },
      navinjnew:function(){ rect(3,10,12,4,P.white); o.fillStyle=P.red; o.fillRect(5,10,2,4); o.fillRect(9,10,2,4); o.fillRect(13,10,2,4); rect(14,8,2,8,P.red); rect(16,9,2,6,P.red); rect(18,10,2,4,P.red); rect(20,11,1,2,P.red); },
      navinjexist:function(){ rect(19,4,2,16,'#8696a4'); rect(3,10,9,4,P.white); o.fillStyle=P.red; o.fillRect(5,10,2,4); o.fillRect(9,10,1,4); rect(12,8,2,8,P.red); rect(14,9,2,6,P.red); rect(16,10,2,4,P.red); rect(18,11,1,2,P.red); },
      navinjself:function(){ ring(12,12,7,P.white); px(12,5,P.red); px(19,12,P.red); px(12,19,P.red); px(5,12,P.red); rect(13,3,5,2,P.red); rect(16,2,2,4,P.red); px(18,4,P.redLt); },
      navrefresh:function(){ ring(12,12,7,P.green); ring(12,12,6,P.greenMid); o.fillStyle=P.green; o.fillRect(14,2,5,2); o.fillRect(17,1,2,4); px(19,3,P.green); px(16,4,P.green); o.fillRect(5,20,5,2); o.fillRect(5,19,2,4); px(4,20,P.green); px(7,19,P.green); px(6,8,P.red); px(18,16,P.red); },
      osbsd:function(){ rect(7,3,2,2,P.redDk); rect(15,3,2,2,P.redDk); px(6,2,P.redDk); px(17,2,P.redDk); disc(12,9,5,P.red); rect(9,8,2,2,P.white); rect(13,8,2,2,P.white); px(10,9,P.coal); px(14,9,P.coal); rect(9,12,6,1,P.redDk); px(10,13,P.white); px(12,13,P.white); px(14,13,P.white); rect(9,14,7,5,P.red); rect(10,15,5,3,'#f0787c'); rect(18,5,1,12,P.goldDk); rect(16,5,5,1,P.gold); px(16,6,P.gold); px(20,6,P.gold); px(18,4,P.gold); px(7,16,P.redDk); px(6,15,P.redDk); px(6,17,P.redDk); },
      navupload:function(){ rect(5,16,14,3,'#3e5260'); rect(5,16,14,1,'#5a6f7e'); px(7,15,P.white); px(11,15,P.white); px(16,15,P.white); rect(10,9,4,6,P.green); o.fillStyle=P.green; o.fillRect(8,9,8,1); o.fillRect(9,8,6,1); o.fillRect(10,7,4,1); o.fillRect(11,6,2,1); px(11,5,P.green); },
      navcloud:function(){ disc(9,12,3,P.snow2); disc(14,11,4,P.snow2); disc(17,13,2,P.snow2); rect(7,12,11,4,P.snow2); rect(7,15,11,1,P.shade); px(9,18,P.white); px(13,19,P.white); px(16,18,P.white); px(11,20,P.white); },
      navbook:function(){ rect(3,5,9,14,P.parch); rect(12,5,9,14,P.parch); rect(3,5,9,1,P.white); rect(12,5,9,1,P.white); rect(11,4,2,16,P.brownDk); rect(2,5,1,14,P.red); rect(21,5,1,14,P.red); rect(2,18,20,2,P.redDk); o.fillStyle=P.parchDk; o.fillRect(5,8,5,1); o.fillRect(5,10,5,1); o.fillRect(5,12,4,1); o.fillRect(14,8,5,1); o.fillRect(14,10,5,1); o.fillRect(14,12,4,1); },
      navcompass:function(){ disc(12,12,8,P.gold); disc(12,12,7,'#2a3a46'); o.fillStyle=P.red; o.fillRect(11,6,2,6); o.fillStyle=P.white; o.fillRect(11,12,2,6); px(12,5,P.redLt); px(12,12,P.gold); px(9,9,'#4a5a66'); },
      navplay:function(){ disc(12,12,8,P.green); disc(12,12,7,P.greenDk); o.fillStyle=P.white; o.fillRect(10,8,2,8); o.fillRect(12,9,2,6); o.fillRect(14,11,2,2); },
      navyoutube:function(){ rect(3,7,18,10,'#e02433'); rect(3,7,18,1,'#ff5060'); rect(3,16,18,1,'#a01020'); o.fillStyle=P.white; o.fillRect(10,9,2,6); o.fillRect(12,10,2,4); o.fillRect(14,11,1,2); },
      navgithub:function(){ disc(12,13,6,P.snow2); rect(7,6,2,3,P.snow2); rect(15,6,2,3,P.snow2); px(7,5,P.snow2); px(16,5,P.snow2); px(10,12,P.coal); px(14,12,P.coal); rect(10,16,4,1,P.shade); rect(17,16,3,1,P.snow2); px(20,15,P.snow2); },
      navtwitter:function(){ o.fillStyle=P.blue; o.fillRect(8,10,7,5); o.fillRect(13,8,5,3); o.fillRect(16,9,4,2); px(19,9,P.blueDk); o.fillRect(6,12,4,3); px(5,11,P.blue); px(7,16,P.blue); px(10,16,P.blue); px(11,9,P.white); rect(8,11,6,1,'#9fe0ff'); },
      navdiscord:function(){ rect(3,6,18,12,'#5865f2'); rect(3,6,18,1,'#7983f5'); rect(3,17,18,1,'#4049c8'); disc(12,12,5,P.snow2); rect(7,11,10,5,P.snow2); rect(9,11,2,2,'#404ac0'); rect(14,11,2,2,'#404ac0'); px(8,17,'#5865f2'); px(16,17,'#5865f2'); }
    };
    var cache = {};
    function uri(name){ if(cache[name]) return cache[name]; o.clearRect(0,0,G,G); (ICONS[name]||function(){})(); outline(P.ink); return (cache[name]=cv.toDataURL('image/png')); }
    /* two-frame reindeer gallop sheet: [frameA | frameB], 48x24, for a stepped sprite animation */
    var rsC=document.createElement('canvas'); rsC.width=48; rsC.height=24; var rso=rsC.getContext('2d'); var rsURI;
    function reindeerSheet(){ if(rsURI) return rsURI; o.clearRect(0,0,G,G); ICONS.reindeer(); outline(P.ink); rso.clearRect(0,0,48,24); rso.drawImage(cv,0,0); o.clearRect(0,0,G,G); ICONS.reindeerB(); outline(P.ink); rso.drawImage(cv,24,0); return (rsURI=rsC.toDataURL('image/png')); }
    return {
      has:function(n){ return !!ICONS[n]; },
      bulb:bulb,
      reindeerSheet:reindeerSheet,
      svg:function(name,vb){ return '<svg viewBox="'+(vb||'2 2 20 20')+'" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><image href="'+uri(name)+'" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/></svg>'; }
    };
  })();
  /* pixel icon if we have one, else the original vector — never throw into a decorator */
  function pixOrSvg(name){ try { return PIX.has(name) ? PIX.svg(name) : ART[name]; } catch (e) { return ART[name] || ''; } }

  /* ======================= 1. Santa hat on logo ======================= */
  function placeHat() {
    var logo = $('img[src*="icon-white"]') || $('img[src*="icon"]') || $('.v-navigation-drawer img') || $('aside img');
    if (!logo) return;
    /* Only the real, already-sized logo container — never an arbitrary parent, which on a
       cold load can be a large unsized box that makes the hat balloon. */
    var box = logo.closest('.v-img') || logo.closest('.v-avatar');
    if (!box) return;
    var bw = box.getBoundingClientRect().width;
    if (bw < 12 || bw > 80) return;   /* not laid out yet (or unexpectedly huge): wait a tick */
    var av = logo.closest('.v-avatar');
    if (!box.querySelector('.xmas-hat')) {
      box.classList.add('xmas-hat-host');
      if (av) av.classList.add('xmas-hat-host');
      var w = document.createElement('div');
      w.className = 'xmas-hat';
      /* Critical size/placement is set INLINE so it holds even before xmas.css loads —
         otherwise an unstyled inline <svg> defaults to 300x150 and a giant hat flashes. */
      w.style.cssText = 'position:absolute;left:6%;top:-30%;width:92%;max-width:52px;' +
        'z-index:6;pointer-events:none;transform-origin:55% 88%;' +
        'filter:drop-shadow(0 1px 1px rgba(0,0,0,.45))';
      w.innerHTML = PIX.has('hat') ? PIX.svg('hat', '2 4 20 16') : ART.hat;
      var svg = w.firstChild;
      if (svg && svg.style) svg.style.cssText = 'display:block;width:100%;height:auto';
      box.appendChild(w);
    }
  }

  /* ======================= 2. Per-OS candy ======================= */
  function osKey(cell) {
    /* scan every OS glyph in the cell, ignoring the shield icon */
    var c = $$('i[class*="fa-"]', cell).map(function (i) { return i.className || ''; }).join(' ');
    if (/fa-windows/.test(c)) return 'windows';
    if (/fa-apple/.test(c)) return 'apple';
    if (/fa-linux/.test(c)) return 'linux';
    if (/fa-android/.test(c)) return 'android';
    return 'question';
  }
  function decorateOS() {
    $$('.os-select-cell').forEach(function (cell) {
      var key = osKey(cell);
      /* ALWAYS re-hide the original OS glyph — Vuetify re-renders the row and
         un-hides it, which is why the glyph and the candy were both showing. */
      $$('span.fa-stack', cell).forEach(function (s) { s.style.display = 'none'; });
      $$('i', cell).forEach(function (i) {
        if (/fa-(windows|apple|linux|android|question)\b/.test(i.className)) i.style.display = 'none';
      });
      var badge = cell.querySelector('.xmas-candy');
      if (badge && badge.dataset.os === key) return;
      if (!badge) { badge = document.createElement('span'); badge.className = 'xmas-candy'; cell.insertBefore(badge, cell.firstChild); }
      badge.dataset.os = key;
      badge.innerHTML = PIX.has('os' + key) ? PIX.svg('os' + key, '0 0 24 24') : ((key === 'question') ? candyLetter('?', 'cc-q') : candyLogo(key));
      badge.title = OSNAME[key] || 'OS not detected';
    });
  }

  /* ======================= 2b. Per-OS pixel badge (0.17.4: .agent-platform span) ======================= */
  function decoratePlatform() {
    $$('.agent-platform').forEach(function (sp) {
      var label = (sp.getAttribute('aria-label') || sp.getAttribute('title') || '').toLowerCase();
      var key = /mac|apple|osx|ios|darwin/.test(label) ? 'apple'
        : /win/.test(label) ? 'windows'
        : /linux|unix/.test(label) ? 'linux'
        : /android/.test(label) ? 'android' : 'question';
      if (!PIX.has('os' + key)) return;
      if (sp.dataset.xmasOs === key && sp.querySelector('image')) return;  /* already pixel */
      sp.dataset.xmasOs = key;
      sp.innerHTML = PIX.svg('os' + key, '0 0 24 24');
      var svg = sp.firstChild; if (svg && svg.style) svg.style.cssText = 'width:100%;height:100%;display:block';
    });
  }

  /* ======================= 2c. Festive integrity shields (0.17.4: .agent-integrity-status) ======================= */
  function decorateIntegrity() {
    $$('.agent-integrity-status').forEach(function (sp) {
      var label = (sp.getAttribute('aria-label') || sp.getAttribute('title') || '').toLowerCase();
      var key = /untrusted/.test(label) ? 'Untrusted'
        : /system/.test(label) ? 'System'
        : /high/.test(label) ? 'High'
        : /medium/.test(label) ? 'Medium'
        : /\blow\b/.test(label) ? 'Low' : 'Unknown';
      if (!PIX.has('sh' + key)) return;
      if (sp.dataset.xmasInt === key && sp.querySelector('image')) return;
      sp.dataset.xmasInt = key;
      sp.innerHTML = PIX.svg('sh' + key, '2 2 20 20');
      var svg = sp.firstChild; if (svg && svg.style) svg.style.cssText = 'display:inline-block;width:20px;height:28px;vertical-align:middle';
      sp.classList.toggle('xmas-int-system', key === 'System');
    });
  }

  /* ======================= 5. Rocket -> Santa's sleigh ======================= */
  var DL_SEL = 'i.mdi-download, i.mdi-download-outline, i.mdi-tray-arrow-down, i.mdi-file-download, i.mdi-file-download-outline, i.mdi-cloud-download, i.mdi-cloud-download-outline, i.mdi-download-circle, i.mdi-download-circle-outline';
  function swapIcons() {
    $$('i.mdi-rocket-launch-outline').forEach(function (ic) {
      if (ic.querySelector('.xmas-sleigh')) return;
      ic.classList.add('xmas-iconswap');
      var s = document.createElement('span'); s.className = 'xmas-sleigh'; s.innerHTML = ART.sleigh;
      ic.appendChild(s);
    });
    $$(DL_SEL).forEach(function (ic) {
      if (ic.querySelector('.xmas-gift')) return;
      ic.classList.add('xmas-iconswap-gift');
      var g = document.createElement('span'); g.className = 'xmas-gift'; g.innerHTML = ART.gift;
      ic.appendChild(g);
    });
  }

  /* ======================= 5b. Search icon -> wreath ======================= */
  function wreathSearch() {
    $$('input').forEach(function (inp) {
      if (!/search/i.test(inp.getAttribute('aria-label') || inp.placeholder || '')) return;
      var field = inp.closest('.v-field') || inp.closest('.v-input') || inp.parentElement;
      if (!field) return;
      var ic = field.querySelector('i.mdi-magnify, i[class*="mdi-magnify"], .v-field__prepend-inner i, .v-input__prepend-inner i');
      if (!ic || ic.querySelector('.xmas-wreath')) return;
      ic.classList.add('xmas-iconswap-wreath');
      var w = document.createElement('span'); w.className = 'xmas-wreath'; w.innerHTML = ART.wreath;
      ic.appendChild(w);
    });
  }

  /* ======================= 5c. Payloads icon -> openable gift ======================= */
  function giftPayloads() {
    var items = $$('a[href*="payload" i], [href*="payload" i]');
    $$('[aria-label], [title]').forEach(function (e) {
      if (/payload/i.test(e.getAttribute('aria-label') || e.getAttribute('title') || '')) items.push(e);
    });
    items.forEach(function (link) {
      var ic = (link.matches && link.matches('i[class*="mdi-"]')) ? link : link.querySelector('i[class*="mdi-"]');
      if (!ic || ic.querySelector('.xmas-navicon')) return;
      ic.classList.add('xmas-iconswap-nav');
      var g = document.createElement('span'); g.className = 'xmas-navicon xanim-navparcel'; g.innerHTML = pixOrSvg('navgift');
      ic.appendChild(g);
    });
  }
  /* clicking a gift pops its lid (don't block the nav click) */
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.xmas-giftbox');
    if (!g) return;
    var svg = g.querySelector('svg'); if (!svg) return;
    svg.classList.remove('popping'); void svg.offsetWidth; svg.classList.add('popping');
  }, true);

  /* ======================= 5d. Festive sidebar nav icons ======================= */
  var NAV_ICONS = [['agents', 'navelf'], ['listeners', 'navbell'], ['files', 'navparcel'], ['users', 'navglobe'], ['plugins', 'navginger'], ['commands', 'navscroll'], ['jobs', 'navsack'], ['scripts', 'navscript']];
  function swapNav() {
    NAV_ICONS.forEach(function (m) {
      $$('a[href="/' + m[0] + '"], a[href$="/' + m[0] + '"]').forEach(function (a) {
        var ic = a.querySelector('i[class*="mdi-"]');
        if (!ic || ic.querySelector('.xmas-navicon')) return;
        ic.classList.add('xmas-iconswap-nav');
        var s = document.createElement('span'); s.className = 'xmas-navicon xanim-' + m[1]; s.innerHTML = pixOrSvg(m[1]);
        ic.appendChild(s);
      });
    });
  }

  /* ======================= 5e. Festive toolbar toggle icons ======================= */
  var TOOLBAR_ICONS = [['Hosts', 'globehost'], ['Credentials', 'keycred'], ['Agents Table', 'gridcal'], ['Compromised Graph', 'graphnode']];
  function toolbarIcons() {
    TOOLBAR_ICONS.forEach(function (m) {
      $$('button[title="' + m[0] + '"]').forEach(function (b) {
        var ic = b.querySelector('i[class*="mdi-"]');
        if (!ic || ic.querySelector('.xmas-navicon')) return;
        ic.classList.add('xmas-iconswap-nav');
        var s = document.createElement('span'); s.className = 'xmas-navicon xanim-' + m[1]; s.innerHTML = pixOrSvg(m[1]);
        ic.appendChild(s);
      });
    });
  }

  /* ======================= 5f. Festive sidebar utility icons (What's New / Settings / Help / Community / Discovery) ======================= */
  var UTIL_ICONS = [['Add server', 'navplus'], ['What', 'navnews'], ['Settings', 'navgear'], ['Help', 'navwreath'], ['Community', 'navchat'], ['Discovery', 'navradar']];
  function swapUtility() {
    UTIL_ICONS.forEach(function (m) {
      $$('[title^="' + m[0] + '"], [aria-label^="' + m[0] + '"]').forEach(function (host) {
        var ic = (host.matches && host.matches('i[class*="mdi-"]')) ? host : host.querySelector('i[class*="mdi-"]');
        if (!ic || ic.querySelector('.xmas-navicon')) return;
        ic.classList.add('xmas-iconswap-nav');
        var s = document.createElement('span'); s.className = 'xmas-navicon'; s.innerHTML = pixOrSvg(m[1]);
        ic.appendChild(s);
      });
    });
  }

  /* ======================= 5g. General MDI -> pixel mapper (Settings, menus, dialogs everywhere) ======================= */
  var MDI_MAP = {
    'mdi-cog':'navgear','mdi-cog-outline':'navgear','mdi-cogs':'navgear','mdi-tune':'navgear','mdi-tune-variant':'navgear',
    'mdi-console':'navscript','mdi-console-line':'navscript','mdi-script-text':'navscript','mdi-script-text-outline':'navscript','mdi-code-tags':'navscript','mdi-code-braces':'navscript',
    'mdi-shield':'navshield','mdi-shield-outline':'navshield','mdi-shield-check':'navshield','mdi-shield-check-outline':'navshield','mdi-shield-account':'navshield','mdi-shield-account-outline':'navshield','mdi-shield-lock':'navshield','mdi-shield-lock-outline':'navshield','mdi-shield-key':'navshield','mdi-shield-half-full':'navshield','mdi-shield-half-full-outline':'navshield','mdi-shield-alert':'navshield','mdi-shield-alert-outline':'navshield','mdi-security':'navshield',
    'mdi-radar':'navradar',
    'mdi-account':'navperson','mdi-account-outline':'navperson','mdi-account-circle':'navperson','mdi-account-circle-outline':'navperson','mdi-account-group':'navperson','mdi-account-group-outline':'navperson',
    'mdi-server':'navserver','mdi-server-outline':'navserver','mdi-server-network':'navserver','mdi-server-network-outline':'navserver','mdi-database':'navserver','mdi-database-outline':'navserver',
    'mdi-puzzle':'navginger','mdi-puzzle-outline':'navginger',
    'mdi-connection':'graphnode','mdi-lan':'graphnode','mdi-vector-triangle':'graphnode','mdi-sitemap':'graphnode','mdi-sitemap-outline':'graphnode',
    'mdi-keyboard':'navkeyboard','mdi-keyboard-outline':'navkeyboard',
    'mdi-monitor':'navmonitor','mdi-monitor-multiple':'navmonitor','mdi-monitor-dashboard':'navmonitor','mdi-desktop-classic':'navmonitor','mdi-laptop':'navmonitor','mdi-television':'navmonitor',
    'mdi-refresh':'navrefresh','mdi-sync':'navrefresh','mdi-reload':'navrefresh','mdi-restart':'navrefresh',
    'mdi-pencil':'navpencil','mdi-pencil-outline':'navpencil','mdi-lead-pencil':'navpencil','mdi-square-edit-outline':'navpencil',
    'mdi-rocket-launch':'navrocket','mdi-rocket-launch-outline':'navrocket','mdi-rocket':'navrocket','mdi-rocket-outline':'navrocket',
    'mdi-clock':'navclock','mdi-clock-outline':'navclock','mdi-clock-time-four':'navclock','mdi-clock-time-four-outline':'navclock','mdi-clock-time-eight-outline':'navclock',
    'mdi-nuke':'navbomb','mdi-bomb':'navbomb','mdi-skull':'navbomb','mdi-skull-outline':'navbomb','mdi-skull-crossbones':'navbomb','mdi-skull-crossbones-outline':'navbomb',
    'mdi-block-helper':'navblock','mdi-cancel':'navblock',
    'mdi-trash-can':'navtrash','mdi-trash-can-outline':'navtrash','mdi-delete':'navtrash','mdi-delete-outline':'navtrash','mdi-delete-forever':'navtrash','mdi-delete-forever-outline':'navtrash',
    'mdi-crown':'navcrown','mdi-crown-outline':'navcrown',
    'mdi-lock':'navlock','mdi-lock-outline':'navlock',
    'mdi-download':'navdownload','mdi-download-outline':'navdownload','mdi-tray-arrow-down':'navdownload',
    'mdi-ethernet':'navplug','mdi-ethernet-cable':'navplug','mdi-power-plug':'navplug','mdi-power-plug-outline':'navplug',
    'mdi-gate':'navgate','mdi-gate-outline':'navgate','mdi-fence':'navgate',
    'mdi-file-cog':'navdll','mdi-file-cog-outline':'navdll',
    'mdi-arrow-right-bold':'navinjnew','mdi-arrow-right-bold-outline':'navinjnew',
    'mdi-arrow-collapse-right':'navinjexist',
    'mdi-arrow-u-down-right':'navinjself','mdi-arrow-u-down-right-bold':'navinjself',
    'mdi-folder':'navparcel','mdi-folder-outline':'navparcel','mdi-folder-open':'navparcel','mdi-folder-open-outline':'navparcel',
    'mdi-web':'globehost','mdi-web-box':'globehost','mdi-earth':'globehost',
    'mdi-table-column':'navscroll','mdi-view-column':'navscroll','mdi-view-column-outline':'navscroll','mdi-code-json':'navscroll',
    'mdi-headphones':'navbell',
    'mdi-apple':'osapple','mdi-microsoft-windows':'oswindows','mdi-windows':'oswindows','mdi-linux':'oslinux','mdi-freebsd':'osbsd',
    'mdi-plus':'navplus','mdi-plus-circle':'navplus','mdi-plus-circle-outline':'navplus','mdi-plus-box':'navplus','mdi-plus-box-outline':'navplus',
    'mdi-key':'keycred','mdi-key-outline':'keycred','mdi-key-variant':'keycred','mdi-key-chain':'keycred',
    'mdi-antenna':'navbell','mdi-broadcast':'navbell',
    'mdi-stop':'navblock','mdi-stop-circle':'navblock','mdi-stop-circle-outline':'navblock',
    'mdi-upload':'navupload','mdi-upload-outline':'navupload','mdi-tray-arrow-up':'navupload','mdi-cloud-upload':'navupload','mdi-cloud-upload-outline':'navupload',
    'mdi-cloud':'navcloud','mdi-cloud-outline':'navcloud',
    'mdi-book-open-page-variant-outline':'navbook','mdi-book-open-page-variant':'navbook','mdi-book-open-variant':'navbook','mdi-book-open-outline':'navbook','mdi-book-open':'navbook','mdi-book-outline':'navbook','mdi-book':'navbook','mdi-book-education-outline':'navbook',
    'mdi-compass-outline':'navcompass','mdi-compass':'navcompass','mdi-map-marker-path':'navcompass',
    'mdi-play-outline':'navplay','mdi-play':'navplay','mdi-play-circle-outline':'navplay','mdi-play-circle':'navplay',
    'mdi-github':'navgithub','mdi-git':'navgithub',
    'mdi-twitter':'navtwitter',
    'mdi-discord':'navdiscord',
    'mdi-youtube':'navyoutube','mdi-youtube-tv':'navyoutube',
    'mdi-forum-outline':'navchat','mdi-forum':'navchat','mdi-chat-outline':'navchat','mdi-chat':'navchat','mdi-message-text-outline':'navchat','mdi-message-outline':'navchat','mdi-message-text':'navchat'
  };
  function swapByMdi() {
    $$('i[class*="mdi-"]').forEach(function (ic) {
      if (ic.querySelector('.xmas-navicon')) return;
      var cls = (ic.className.match(/mdi-[a-z0-9-]+/) || [])[0];
      var name = cls && MDI_MAP[cls];
      if (!name || !PIX.has(name)) return;
      ic.classList.add('xmas-iconswap-nav');
      var s = document.createElement('span'); s.className = 'xmas-navicon'; s.innerHTML = pixOrSvg(name);
      ic.appendChild(s);
    });
  }

  /* ======================= 5h. Font-Awesome OS brand icons (payload platform column) -> pixel OS badges ======================= */
  function decoratePayloadOS() {
    $$('i.payload-platform-icon, i.fa-apple, i.fa-windows, i.fa-linux, i.fa-android, i.fa-freebsd').forEach(function (ic) {
      if (ic.querySelector('.xmas-osbadge')) return;
      var t = (ic.getAttribute('title') || '').toLowerCase(), cn = ic.className.toLowerCase();
      var key = (/mac|apple|osx|ios|darwin/.test(t) || /fa-apple/.test(cn)) ? 'apple'
              : (/win/.test(t) || /fa-windows/.test(cn)) ? 'windows'
              : (/\bbsd/.test(t) || /fa-freebsd/.test(cn)) ? 'bsd'
              : (/linux|unix/.test(t) || /fa-linux/.test(cn)) ? 'linux'
              : (/android/.test(t) || /fa-android/.test(cn)) ? 'android' : null;
      if (!key || !PIX.has('os' + key)) return;
      ic.classList.add('xmas-iconswap-nav');
      var s = document.createElement('span'); s.className = 'xmas-osbadge'; s.innerHTML = pixOrSvg('os' + key);
      ic.appendChild(s);
    });
  }

  /* ======================= 5i. Font-Awesome brand icons (Community links) -> pixel versions ======================= */
  function decorateBrands() {
    $$('i.fa-github, i.fa-twitter, i.fa-x-twitter, i.fa-discord, i.fa-youtube, i.fa-youtube-play').forEach(function (ic) {
      if (ic.querySelector('.xmas-osbadge')) return;
      var cn = ic.className.toLowerCase();
      var name = /fa-github/.test(cn) ? 'navgithub'
               : /fa-x-twitter|fa-twitter/.test(cn) ? 'navtwitter'
               : /fa-discord/.test(cn) ? 'navdiscord'
               : /fa-youtube/.test(cn) ? 'navyoutube' : null;
      if (!name || !PIX.has(name)) return;
      ic.classList.add('xmas-iconswap-nav');
      var s = document.createElement('span'); s.className = 'xmas-osbadge'; s.innerHTML = pixOrSvg(name);
      ic.appendChild(s);
    });
  }

  /* ======================= 12. Frosty overlay on stale beacons ======================= */
  function frostStale() {
    $$('tr.v-data-table__tr').forEach(function (r) {
      var tds = r.querySelectorAll('td');
      if (tds.length < 9) return;
      var last = (tds[8].textContent || '').toLowerCase();
      /* Grade the freeze by how long it's been quiet: day→1 (light dusting) up to year→4 (iced over). */
      var level = /year/.test(last) ? 4 : /month/.test(last) ? 3 : /week/.test(last) ? 2 : /day/.test(last) ? 1 : 0;
      var stale = level > 0;
      r.classList.toggle('xmas-frost', stale);
      /* Whole-row light freeze now carries the meaning; drop the old single snowflake. */
      if (stale) {
        if (r.style.getPropertyValue('--fl') !== String(level)) r.style.setProperty('--fl', level);
        /* Intensity 0..1 per tier — a steep curve so even "month" reads clearly frosty while
           "day" stays a light dusting. Set as a plain number (not a calc) so the CSS size/alpha
           math stays simple length*number and scales correctly. */
        var k = ({ 1: 0.3, 2: 0.64, 3: 0.86, 4: 1 })[level];
        if (r.style.getPropertyValue('--k') !== String(k)) r.style.setProperty('--k', k);
        var tip = 'Frosty — quiet for ' + ((last.trim()) || 'a while');
        if (r.title !== tip) r.title = tip;
      } else {
        if (r.style.getPropertyValue('--fl')) r.style.removeProperty('--fl');
        if (r.style.getPropertyValue('--k')) r.style.removeProperty('--k');
        if ((r.title || '').indexOf('Frosty') === 0) r.removeAttribute('title');
      }
      var mark = tds[8].querySelector('.xmas-frostmark');
      if (mark) mark.remove();
    });
  }

  /* ======================= 15. Festive toasts ======================= */
  function decorateToasts() {
    $$('.v-snackbar').forEach(function (sb) {
      var w = sb.querySelector('.v-snackbar__wrapper') || sb;
      var content = w.querySelector('.v-snackbar__content') || w;
      if (content.querySelector('.xmas-toasticon')) return;
      var k = (sb.className + ' ' + w.className).toLowerCase();
      var kind = /error|danger|fail|red/.test(k) ? 'error' : (/success|green|complete/.test(k) ? 'success' : 'info');
      var ic = document.createElement('span'); ic.className = 'xmas-toasticon';
      ic.innerHTML = (kind === 'error') ? ART.coal : pixOrSvg('holly');
      content.insertBefore(ic, content.firstChild);
      w.classList.add('xmas-toast');
    });
  }

  /* ======================= 16. Holly + candle-flame prompt ======================= */
  function festivePrompt() {
    $$('.command-line-bottom-container').forEach(function (c) {
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      c.classList.add('xmas-prompt');
      if (!c.querySelector('.xmas-holly')) {
        var h = document.createElement('span'); h.className = 'xmas-holly';
        h.innerHTML = pixOrSvg('holly'); c.appendChild(h);
      }
    });
  }

  /* ======================= 14. 'santa' easter egg ======================= */
  var santaBusy = false;
  function santaParty() {
    if (stolen) return;
    if (santaBusy) return;             /* ignore repeats while one run is in progress */
    santaBusy = true;
    startSnow();                       /* a few seconds of snow */
    flyPast();                         /* sleigh victory lap */
    playSleighBells();                 /* festive bells (only if sounds are enabled) */
    setTimeout(function () { santaBusy = false; }, 3000);
  }
  function armEasterEgg() {
    var buf = '';
    addEventListener('keydown', function (e) {
      if (!e.key || e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-6);
      if (buf.slice(-5) === 'santa') { buf = ''; if (stolen) grinchRestore(); else santaParty(); }
      else if (buf === 'grinch') { buf = ''; grinchSteal(); }
    }, true);
  }

  /* ======================= 14b. 'grinch' easter egg — steals the whole theme ======================= */
  /* Type "grinch": every decoration is yanked away one group at a time, as if swiped into a
     sack, then the stylesheet is switched off. The theme is gone until the page is reloaded. */
  function grinchSteal() {
    if (stolen) return;
    stolen = true;
    playSteal();
    /* Drop a sack in the bottom-left; every decoration gets snatched and flies INTO it. */
    var sack = document.createElement('div'); sack.id = 'xmas-sack'; sack.innerHTML = ART.navsack;
    document.body.appendChild(sack);
    var target = { x: 62, y: innerHeight - 74 };   /* the sack's mouth (matches #xmas-sack CSS) */
    function snatch(el, delay) {
      if (!el) return;
      setTimeout(function () {
        var r = el.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        el.style.setProperty('--sx', Math.round(target.x - cx) + 'px');
        el.style.setProperty('--sy', Math.round(target.y - cy) + 'px');
        el.style.setProperty('--spin', ((Math.random() < 0.5 ? -1 : 1) * (220 + Math.random() * 260)).toFixed(0) + 'deg');
        el.classList.add('xmas-stolen');
        if (sack) { sack.classList.remove('bulge'); void sack.offsetWidth; sack.classList.add('bulge'); }
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 920);
      }, delay);
    }
    /* Groups of decorations, grabbed in waves so it reads as a sequential heist. */
    var waves = [
      ['#xmas-snow', '#xmas-ambient', '#xmas-frost', '#xmas-scenery', '#xmas-crew'], /* snow, frost, scenery, snowmen */
      ['.xmas-flyby', '.xmas-rudolph', '.xmas-spark'],                /* anything mid-flight */
      ['#xmas-lights', '#xmas-garland'],                              /* lights & garland */
      ['.xmas-hat', '.xmas-candy', '.xmas-sleigh', '.xmas-gift', '.xmas-wreath', '.xmas-giftbox', '.xmas-navicon', '.xmas-osbadge'], /* logo + swapped icons */
      ['#xmas-empty-agents', '#xmas-login', '#xmas-jingle-btn', '.xmas-gift-wrap'] /* panels & controls */
    ];
    var step = 330, t = 440;   /* let the sack slide in first, then start the snatching */
    waves.forEach(function (sels) {
      sels.forEach(function (sel) { $$(sel).forEach(function (el) { snatch(el, t); }); });
      t += step;
    });
    /* Finale: strip our classes, un-hide the originals we covered, switch the stylesheet off,
       then hoist the full sack away over the shoulder. */
    setTimeout(function () {
      $$('.xmas-frost, .xmas-bauble, .xmas-hat-host, .xmas-iconswap, .xmas-iconswap-gift, .xmas-iconswap-wreath, .xmas-iconswap-giftbox, .xmas-iconswap-nav')
        .forEach(function (el) {
          el.classList.remove('xmas-frost', 'xmas-bauble', 'xmas-hat-host', 'xmas-iconswap', 'xmas-iconswap-gift', 'xmas-iconswap-wreath', 'xmas-iconswap-giftbox', 'xmas-iconswap-nav');
          el.style.removeProperty('--fl'); el.style.removeProperty('--k');
        });
      /* restore OS glyphs we hid inline */
      $$('.os-select-cell span.fa-stack, .os-select-cell i').forEach(function (el) { el.style.removeProperty('display'); });
      /* stop the snowmen animation loop, then sweep up any theme element still mounted
         so nothing is left unstyled (and dumped into the page flow) once the CSS is off */
      try { crew.remove(); } catch (e) {}
      $$('[id^="xmas-"]').forEach(function (el) { if (el.id !== 'xmas-sack' && el.parentNode) el.parentNode.removeChild(el); });
      /* class-injected bits that live inside app nodes (prompt holly, toast icons, stray flyers) */
      $$('.xmas-holly, .xmas-toasticon, .xmas-sleigh, .xmas-reindeer').forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      $$('.xmas-prompt').forEach(function (el) { el.classList.remove('xmas-prompt'); });
      /* turn the theme's CSS off */
      $$('link[href*="/xmas/"], link[href*="xmas.css"]').forEach(function (l) { l.disabled = true; });
      var ps = document.getElementById('xmas-profile-snow-css'); if (ps) ps.remove();
      /* de-festive the tab, too */
      document.title = document.title.replace(/^🎄\s*/, '');
      var fav = document.querySelector('link[rel~="icon"][data-xmas="1"]'); if (fav) fav.remove();
      if (sack) { sack.classList.add('hoist'); setTimeout(function () { if (sack.parentNode) sack.parentNode.removeChild(sack); }, 650); }
      grinchNote();
    }, t + 420);
  }
  function grinchToast(text) {
    var n = document.createElement('div');
    /* inline styles only — during a steal the stylesheet is off */
    n.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%) translateY(-14px);' +
      'z-index:2147483647;background:rgba(20,28,24,.92);color:#cfe9d6;font:600 13px/1.4 system-ui,sans-serif;' +
      'padding:9px 15px;border-radius:9px;box-shadow:0 6px 20px rgba(0,0,0,.45);opacity:0;' +
      'transition:opacity .4s ease,transform .4s ease;pointer-events:none;white-space:nowrap';
    n.textContent = text;
    document.body.appendChild(n);
    requestAnimationFrame(function () { n.style.opacity = '1'; n.style.transform = 'translateX(-50%) translateY(0)'; });
    setTimeout(function () { n.style.opacity = '0'; n.style.transform = 'translateX(-50%) translateY(-14px)'; }, 5200);
    setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 5800);
  }
  function grinchNote() { grinchToast('😼 The Grinch swiped the decorations — type "santa" to bring Christmas back.'); }

  /* 'santa' after a steal puts everything back (no reload): turn the stylesheet back on,
     clear the flag, and let the decorators rebuild — then a festive welcome-back flourish. */
  function grinchRestore() {
    if (!stolen) return;
    stolen = false;
    $$('link[href*="/xmas/"], link[href*="xmas.css"]').forEach(function (l) { l.disabled = false; });
    buildProfileSnow();
    refresh();                 /* rebuilds lights, garland, hat, icons, frost rows, favicon/title, etc. */
    try { crew.init(); } catch (e) {}       /* bring the snowmen back too */
    startSnow(); flyPast(); playJingle();   /* Christmas returns */
    grinchToast('🎅 Christmas is back! 🎄');
  }

  /* ======================= 6. Fairy lights across the top bar ======================= */
  function addLights() {
    var bar = document.getElementById('xmas-lights');
    var cols = ['#ff5a5f', '#ffd568', '#41c359', '#5cc8ff', '#ffffff'];
    var n = Math.max(12, Math.ceil(innerWidth / 30));
    if (bar && +bar.dataset.n === n) return;
    if (!bar) { bar = document.createElement('div'); bar.id = 'xmas-lights'; document.body.appendChild(bar); }
    bar.dataset.n = n;
    var html = '';
    for (var i = 0; i < n; i++) { var col = cols[i % cols.length]; html += '<span class="xl xpix" style="background-image:url(' + PIX.bulb(col) + ');animation-delay:' + ((i % 5) * 0.22).toFixed(2) + 's"></span>'; }
    bar.innerHTML = html;
  }

  /* ======================= 7. Festive favicon + title ======================= */
  function festiveMeta() {
    if (!/^🎄/.test(document.title)) document.title = '🎄 ' + document.title.replace(/^🎄\s*/, '');
    var href = 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">' +
      '<rect x="2" y="11" width="12" height="3" fill="#ffffff"/>' +
      '<rect x="2" y="13" width="12" height="1" fill="#cfe1f0"/>' +
      '<rect x="3" y="9" width="10" height="2" fill="#e5484d"/>' +
      '<rect x="5" y="7" width="7" height="2" fill="#e5484d"/>' +
      '<rect x="7" y="5" width="6" height="2" fill="#e5484d"/>' +
      '<rect x="9" y="3" width="4" height="2" fill="#c0282d"/>' +
      '<rect x="10" y="5" width="3" height="5" fill="#c0282d"/>' +
      '<rect x="4" y="9" width="3" height="1" fill="#ff6b70"/>' +
      '<rect x="11" y="1" width="3" height="3" fill="#ffffff"/></svg>');
    var link = document.querySelector('link[rel~="icon"]');
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    if (link.dataset.xmas !== '1') { link.type = 'image/svg+xml'; link.href = href; link.dataset.xmas = '1'; }
  }

  /* ======================= 3. Rudolph on command send ======================= */
  function runRudolph(container) {
    if (stolen || !container || !motionOK()) return;
    var cs = getComputedStyle(container);
    if (cs.position === 'static') container.style.position = 'relative';
    var r = document.createElement('div');
    r.className = 'xmas-rudolph';
    r.innerHTML = PIX.has('reindeer') ? '<span class="xmas-reindeer" style="display:block;width:46px;height:46px;background-image:url(' + PIX.reindeerSheet() + ')"></span>' : ART.rudolph;
    var h = container.clientHeight || 300;
    r.style.top = Math.max(2, h - 60) + 'px';
    r.style.setProperty('--xmas-dash-end', (container.clientWidth + 90) + 'px');
    r.style.animation = 'xmas-dash 1.35s cubic-bezier(.4,0,.6,1) forwards';
    container.appendChild(r);
    /* golden sparkle trail behind Rudolph */
    var crect = container.getBoundingClientRect();
    var spark = setInterval(function () {
      var rr = r.getBoundingClientRect();
      for (var i = 0; i < 2; i++) {
        var s = document.createElement('span'); s.className = 'xmas-spark';
        s.style.left = (rr.left - crect.left + 4 + Math.random() * 10) + 'px';
        s.style.top = (rr.top - crect.top + 10 + Math.random() * 28) + 'px';
        s.style.setProperty('--sz', (2.5 + Math.random() * 4).toFixed(1) + 'px');
        container.appendChild(s);
        (function (el) { setTimeout(function () { el.remove(); }, 650); })(s);
      }
    }, 55);
    setTimeout(function () { clearInterval(spark); }, 1350);
    setTimeout(function () { r.remove(); }, 1500);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    if (t && t.matches && t.matches('.t-cmd-input') && String(t.value || '').trim()) {
      runRudolph(t.closest('.terminal-container') || $('.terminal-container') || $('.terminal'));
      playDash();                      /* sleigh whoosh + bells (only if sounds are enabled) */
      crewEvent('command');            /* a snowman lobs a snowball when you fire a command */
    }
  }, true);

  /* ======================= 4. Snow + piles on new beacon ======================= */
  var canvas, ctx, flakes = [], piles = null, binW = 6, running = false, spawnUntil = 0, raf = 0, shelves = [];
  function ensureCanvas() { if (canvas) return; canvas = document.createElement('canvas'); canvas.id = 'xmas-snow'; document.body.appendChild(canvas); sizeCanvas(); addEventListener('resize', sizeCanvas); }
  function sizeCanvas() {
    if (!canvas) return; canvas.width = innerWidth; canvas.height = innerHeight; ctx = canvas.getContext('2d');
    var n = Math.ceil(innerWidth / binW) + 1;
    if (!piles || piles.length !== n) { var p = new Float32Array(n); if (piles) for (var i = 0; i < Math.min(n, piles.length); i++) p[i] = piles[i]; piles = p; }
  }
  function startSnow(persist) {
    if (stolen || !motionOK()) return;
    ensureCanvas(); sizeCanvas(); canvas.classList.remove('fading');
    spawnUntil = persist ? Infinity : performance.now() + 6000;
    if (!running) { running = true; raf = requestAnimationFrame(tick); }
    clearTimeout(startSnow._fade);
    if (!persist) startSnow._fade = setTimeout(endSnow, 9500);
  }
  function endSnow() {
    if (!canvas) return; canvas.classList.add('fading');
    setTimeout(function () { running = false; cancelAnimationFrame(raf); flakes = []; shelves = []; if (piles) piles.fill(0); if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height); }, 1500);
  }
  function tick(now) {
    if (!running) return;
    if (now < spawnUntil) for (var k = 0; k < 3; k++) flakes.push({ x: Math.random() * canvas.width, y: -8, r: 1.6 + Math.random() * 2.6, vy: 0.7 + Math.random() * 1.6, vx: -0.4 + Math.random() * 0.8, sway: Math.random() * 6.28 });
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(245,247,245,0.95)'; ctx.beginPath(); ctx.moveTo(0, canvas.height);
    for (var i = 0; i < piles.length; i++) ctx.lineTo(i * binW, canvas.height - piles[i]);
    ctx.lineTo(canvas.width, canvas.height); ctx.closePath(); ctx.fill();
    /* snow settled on shelves (e.g. the login box top) */
    for (var s = 0; s < shelves.length; s++) {
      var sh = shelves[s];
      ctx.fillStyle = 'rgba(245,247,245,0.97)';
      ctx.beginPath(); ctx.moveTo(sh.x0, sh.top + 1.5);
      for (var q = 0; q < sh.pile.length; q++) ctx.lineTo(sh.x0 + q * binW, sh.top - sh.pile[q]);
      ctx.lineTo(sh.x1, sh.top + 1.5); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    for (var j = flakes.length - 1; j >= 0; j--) {
      var f = flakes[j]; f.sway += 0.02; f.y += f.vy; f.x += f.vx + Math.sin(f.sway) * 0.4;
      /* settle onto a shelf top (snow piling up on the login box) */
      var onShelf = false;
      for (var s2 = 0; s2 < shelves.length; s2++) {
        var shf = shelves[s2];
        if (f.x >= shf.x0 && f.x <= shf.x1) {
          var si = Math.floor((f.x - shf.x0) / binW); if (si < 0) si = 0; if (si >= shf.pile.length) si = shf.pile.length - 1;
          var surf = shf.top - shf.pile[si];
          if (f.y >= surf - f.r && f.y <= shf.top + 8) {
            shf.pile[si] += f.r * 0.9;
            if (si > 0) shf.pile[si - 1] += f.r * 0.25; if (si < shf.pile.length - 1) shf.pile[si + 1] += f.r * 0.25;
            if (shf.pile[si] > 26) shf.pile[si] = 26;
            flakes.splice(j, 1); onShelf = true; break;
          }
        }
      }
      if (onShelf) continue;
      var bin = Math.max(0, Math.min(piles.length - 1, Math.round(f.x / binW)));
      var ground = canvas.height - piles[bin];
      if (f.y >= ground - f.r) {
        piles[bin] += f.r * 0.9;
        if (bin > 0) piles[bin - 1] += f.r * 0.25; if (bin < piles.length - 1) piles[bin + 1] += f.r * 0.25;
        if (piles[bin] > canvas.height * 0.22) piles[bin] = canvas.height * 0.22;
        flakes.splice(j, 1); continue;
      }
      /* never draw a flake over a box interior ("not going over it") */
      var hidden = false;
      for (var s3 = 0; s3 < shelves.length; s3++) {
        var shb = shelves[s3];
        if (f.x >= shb.x0 && f.x <= shb.x1 && f.y >= shb.top && f.y <= shb.bottom) { hidden = true; break; }
      }
      if (!hidden) { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); }
    }
    raf = requestAnimationFrame(tick);
  }
  var seen = {}, primed = false, lastScroll = 0, sleighShown = false;
  addEventListener('scroll', function () { lastScroll = performance.now(); }, true);
  function scanBeacons() {
    if (stolen) return;
    if (!/\/agents/.test(location.pathname)) return;
    var rows = $$('table tbody tr'); if (!rows.length) return;
    var pairs = [];
    rows.forEach(function (r) { var m = (r.textContent || '').match(/\b[0-9a-f]{8}\b/); if (m) pairs.push({ g: m[0], r: r }); });
    if (!primed) { pairs.forEach(function (p) { seen[p.g] = 1; }); primed = true; return; }
    if (performance.now() - lastScroll < 1600) { pairs.forEach(function (p) { seen[p.g] = 1; }); return; }
    var isNew = false;
    pairs.forEach(function (p) { if (!seen[p.g]) { seen[p.g] = 1; isNew = true; wrapBeacon(p.r); } });
    if (isNew) { startSnow(); playJingle(); crewEvent('newBeacon'); if (!sleighShown) { sleighShown = true; flyPast(); } }
  }

  /* ======================= 4b. New beacon arrives gift-wrapped ======================= */
  /* A fresh beacon's row shows up under wrapping paper; click it (or wait) to unwrap. */
  function wrapBeacon(row) {
    if (!row || stolen) return;
    /* Append into the LAST cell so the overlay paints ABOVE the earlier cells' content
       (a child of an earlier cell is covered by the cells that follow it). */
    var cells = row.querySelectorAll('td'); var cell = cells[cells.length - 1]; if (!cell) return;
    if (row.querySelector('.xmas-gift-wrap')) return;
    var rr = row.getBoundingClientRect(); var rh = rr.height;
    if (rr.width < 60 || rh < 12) return;   /* not laid out yet, or a 0-height spacer row */
    var w = document.createElement('div');
    w.className = 'xmas-gift-wrap';
    w.title = 'A new beacon arrived — click to unwrap!';
    w.innerHTML =
      '<span class="gw-half gw-l"></span><span class="gw-half gw-r"></span>' +
      '<span class="gw-ribbon-v"></span><span class="gw-ribbon-h"></span>' +
      '<span class="gw-bow">' + ART.bow + '</span>' +
      '<span class="gw-tag">NEW</span>';
    function unwrap() {
      if (w.classList.contains('unwrapping')) return;
      clearTimeout(w.__t);
      w.classList.add('unwrapping');
      setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 760);
    }
    w.addEventListener('click', function (e) { e.stopPropagation(); unwrap(); });
    w.__t = setTimeout(unwrap, 15000);       /* auto-unwrap so it never blocks the row for long */
    cell.appendChild(w);
    /* Pin the box to the row's rect, measured against whatever ancestor is the containing block
       (cells are positioned inconsistently), so it spans the full row however the cell sizes. */
    var op = w.offsetParent || cell; var opr = op.getBoundingClientRect();
    w.style.left = Math.round(rr.left - opr.left) + 'px';
    w.style.top = Math.round(rr.top - opr.top) + 'px';
    w.style.width = Math.round(rr.width) + 'px';
    w.style.height = Math.round(rh) + 'px';
  }

  /* ======================= 8. Snow caps on panels (disabled) ======================= */
  /* Removed: the scalloped white fringe read as "random jagged lines". Strip any
     caps left in the DOM from an earlier version so they clear without a reload. */
  function addSnowCaps() {
    $$('.xmas-snowcap').forEach(function (c) { c.remove(); });
  }

  /* ======================= 9. Baubles for status dots ======================= */
  function baubleDots() { $$('.server-dot').forEach(function (d) { d.classList.add('xmas-bauble'); }); }

  /* ======================= 10. Santa sleigh fly-past ======================= */
  /* Compose sleigh + taut reins + reindeer into ONE svg so the reins actually connect
     them and the spacing is controlled (the separate-spans version left a big empty gap
     because the reindeer art has blank space on its left). The existing art is reused by
     nesting each <svg> at a positioned/scaled box inside a shared coordinate space. */
  function flyScene() {
    if (PIX.has('reindeer') && PIX.has('sleigh')) {
      return '<div class="fly-scene" style="display:inline-flex;align-items:center;height:46px">' +
        '<span style="width:52px;height:46px;display:block">' + PIX.svg('sleigh', '0 0 24 24') + '</span>' +
        '<span style="width:14px;height:3px;background:#6b4a22;align-self:center;border-radius:2px"></span>' +
        '<span class="xmas-reindeer" style="width:46px;height:46px;display:block;background-image:url(' + PIX.reindeerSheet() + ')"></span>' +
        '</div>';
    }
    var sInner = ART.sleigh.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    var rInner = ART.rudolph.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    return '<svg class="fly-scene" viewBox="0 0 188 80" xmlns="http://www.w3.org/2000/svg">' +
      '<g stroke="#6b4a22" stroke-width="2.4" fill="none" stroke-linecap="round">' +
        '<path d="M64 37 C86 31 104 31 118 36"/>' +
        '<path d="M64 41 C86 35 104 35 118 40"/>' +
      '</g>' +
      '<svg x="2" y="12" width="84" height="66" viewBox="0 0 36 28">' + sInner + '</svg>' +
      '<svg class="fly-rd" x="86" y="6" width="100" height="70" viewBox="0 0 170 120">' + rInner + '</svg>' +
      '</svg>';
  }
  function flyPast() {
    if (stolen || !motionOK()) return;
    if (document.querySelector('.xmas-flyby')) return;
    var f = document.createElement('div'); f.className = 'xmas-flyby';
    f.innerHTML = flyScene();
    document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 7000);
  }

  /* ======================= 11. Festive login / connect screen ======================= */
  var loginSnowOn = false;
  function loginBox() {
    var pw = document.querySelector('input[type=password]');
    return pw ? (pw.closest('.v-card, form, .v-sheet') || pw.closest('[class*="card"]')) : null;
  }
  /* register the login box as a snow shelf so flakes settle on top of it and are
     clipped out of its interior; preserve the pile while the box stays put. */
  function syncLoginShelf() {
    var box = loginBox();
    if (!box) { shelves = []; return; }
    var r = box.getBoundingClientRect();
    if (r.width < 60 || r.height < 40) { shelves = []; return; }
    var n = Math.ceil(r.width / binW) + 1;
    var sh = shelves[0];
    if (!sh || sh.pile.length !== n || Math.abs(sh.x0 - r.left) > 2) {
      shelves = [{ x0: r.left, x1: r.right, top: r.top, bottom: r.bottom, pile: new Float32Array(n) }];
    } else { sh.top = r.top; sh.bottom = r.bottom; sh.x0 = r.left; sh.x1 = r.right; }
  }
  function festiveLogin() {
    /* real login/connect screen: a password field and no app toolbar. The profile page
       also has a password field (change password) and hides the toolbar, so it is excluded
       by its own path — the login screen is never at /profile. (The connect screen keeps the
       server sidebar, so we must NOT key off the sidebar's presence.) */
    var isLogin = !!document.querySelector('input[type=password]')
      && !document.querySelector('header.v-toolbar, .v-app-bar')
      && !/\/profile\b/.test(location.pathname);
    document.body.classList.toggle('xmas-login-active', isLogin);
    var greet = document.getElementById('xmas-login');
    if (isLogin) {
      startSnow(true); loginSnowOn = true;
      syncLoginShelf();
      if (!greet) {
        greet = document.createElement('div'); greet.id = 'xmas-login';
        greet.innerHTML = '<div class="xmas-tree">' + ART.tree + '</div>';
        document.body.appendChild(greet);
      }
    } else {
      /* logged in: tear down the login greeting and stop the persistent snow */
      if (greet) greet.remove();
      if (loginSnowOn) { loginSnowOn = false; shelves = []; endSnow(); }
    }
  }

  /* ======================= 12. Tinsel/garland down the sidebar ======================= */
  function addGarland() {
    var g = document.getElementById('xmas-garland');
    var H = innerHeight, topY = 100, botPad = 84, spacing = 50;
    var n = Math.max(5, Math.floor((H - topY - botPad) / spacing));
    if (g && +g.dataset.n === n && +g.dataset.h === H) return;
    if (!g) { g = document.createElement('div'); g.id = 'xmas-garland'; document.body.appendChild(g); }
    g.dataset.n = n; g.dataset.h = H;
    var cols = ['#ff5a5f', '#ffd568', '#41c359', '#5cc8ff', '#ffffff'];
    var cx = 8, amp = 5, i, pts = [];
    for (i = 0; i < n; i++) pts.push([cx + amp * Math.sin(i * Math.PI / 2 + 0.7), topY + i * spacing]);
    /* smooth cord: vertical-tangent cubics through each bulb, hanging from the top string */
    var lead = (54 + pts[0][1]) / 2;
    var d = 'M ' + cx + ' 52 C ' + cx + ' ' + lead.toFixed(1) + ' ' + pts[0][0].toFixed(1) + ' ' + lead.toFixed(1) + ' ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (i = 1; i < n; i++) {
      var ym = ((pts[i - 1][1] + pts[i][1]) / 2).toFixed(1);
      d += ' C ' + pts[i - 1][0].toFixed(1) + ' ' + ym + ' ' + pts[i][0].toFixed(1) + ' ' + ym + ' ' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
    }
    var html = '<svg class="xmas-cord" width="28" height="' + H + '" viewBox="0 0 28 ' + H + '" fill="none"><path d="' + d + '" stroke="#375233" stroke-width="2" stroke-linecap="round"/></svg>';
    for (i = 0; i < n; i++) html += '<span class="xg" style="left:' + (pts[i][0] - 5).toFixed(1) + 'px;top:' + (pts[i][1] - 7).toFixed(1) + 'px;background-image:url(' + PIX.bulb(cols[i % cols.length]) + ');animation-delay:' + ((i % 5) * 0.2).toFixed(2) + 's"></span>';
    g.innerHTML = html;
  }

  /* ======================= 12b. Ambient snow + frost + scenery =======================
     A calm, always-on winter frame: a sparse drifting-snow layer, a soft frost bloom in
     the corners, icicles along the top edge, and a snowy treeline across the bottom. All
     fixed, pointer-events:none, and hidden during the login blizzard (body.xmas-login-active).
     The heavier login snow / profile snow are untouched. */
  function addAmbientSnow() {
    if (document.getElementById('xmas-ambient')) return;
    var box = document.createElement('div'); box.id = 'xmas-ambient';
    var N = 26;
    for (var i = 0; i < N; i++) {
      var f = document.createElement('span'); f.className = 'xmas-flake';
      var dot = document.createElement('i');
      var sz = (2 + Math.random() * 4);
      dot.style.width = dot.style.height = sz.toFixed(1) + 'px';
      f.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      f.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      var dur = (9 + Math.random() * 12);
      f.style.animationDuration = dur.toFixed(1) + 's';
      f.style.animationDelay = (-Math.random() * dur).toFixed(1) + 's';
      dot.style.animationDuration = (3 + Math.random() * 3).toFixed(1) + 's';
      dot.style.animationDelay = (-Math.random() * 4).toFixed(1) + 's';
      f.appendChild(dot); box.appendChild(f);
    }
    document.body.appendChild(box);
  }
  function addFrost() {
    if (document.getElementById('xmas-frost')) return;
    var f = document.createElement('div'); f.id = 'xmas-frost';
    document.body.appendChild(f);
  }
  /* Scenery (icicles + bottom drift/trees) removed by request; ambient snow + frost stay.
     Strip any scenery left in the DOM so it clears without a reload. */
  function addScenery() {
    var s = document.getElementById('xmas-scenery'); if (s) s.remove();
  }

  /* ======================= 13. Jingle on new beacon (off by default) ======================= */
  var jingleOn = localStorage.getItem('xmas-jingle') === '1', actx = null;
  function unlockAudio() { try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {} }
  addEventListener('pointerdown', unlockAudio, { once: false });
  function playJingle() {
    if (!jingleOn || !actx) return;
    var now = actx.currentTime;
    [1047, 1319, 1568, 2093].forEach(function (f, i) {
      var o = actx.createOscillator(), gn = actx.createGain();
      o.type = 'triangle'; o.frequency.value = f; o.connect(gn); gn.connect(actx.destination);
      var t = now + i * 0.11;
      gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.22, t + 0.01); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.start(t); o.stop(t + 0.55);
    });
  }
  /* one metallic bell strike (a few inharmonic partials with a fast decay) */
  function bellHit(t, freq, gain) {
    if (!actx) return;
    [[1, 1], [2.76, 0.4], [5.4, 0.16]].forEach(function (p) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = freq * p[0];
      o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain * p[1], t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.33);
      o.start(t); o.stop(t + 0.38);
    });
  }
  /* a shaken cluster of sleigh bells — used by the 'santa' easter egg */
  function playSleighBells() {
    if (!jingleOn) return; unlockAudio(); if (!actx) return;
    var now = actx.currentTime;
    for (var s = 0; s < 7; s++) {
      var t = now + s * 0.13;
      [1050, 1245, 1480].forEach(function (f) {
        bellHit(t + Math.random() * 0.012, f * (0.97 + Math.random() * 0.06), 0.05);
      });
    }
  }
  /* a quick whoosh + two bells — used when a command is sent (Rudolph dashes) */
  function playDash() {
    if (!jingleOn) return; unlockAudio(); if (!actx) return;
    var now = actx.currentTime;
    var o = actx.createOscillator(), g = actx.createGain(), bq = actx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(320, now); o.frequency.exponentialRampToValueAtTime(880, now + 0.16);
    bq.type = 'lowpass'; bq.frequency.value = 1700;
    o.connect(bq); bq.connect(g); g.connect(actx.destination);
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.09, now + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    o.start(now); o.stop(now + 0.22);
    bellHit(now + 0.06, 1245, 0.045); bellHit(now + 0.13, 1480, 0.045);
  }
  /* The Grinch's getaway: a descending, deflating swoop. */
  function playSteal() {
    if (!jingleOn) return; unlockAudio(); if (!actx) return;
    var now = actx.currentTime;
    var o = actx.createOscillator(), g = actx.createGain(), bq = actx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(760, now); o.frequency.exponentialRampToValueAtTime(90, now + 0.9);
    bq.type = 'lowpass'; bq.frequency.setValueAtTime(2200, now); bq.frequency.exponentialRampToValueAtTime(400, now + 0.9);
    o.connect(bq); bq.connect(g); g.connect(actx.destination);
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.085, now + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
    o.start(now); o.stop(now + 1.02);
  }
  function addJingleToggle() {
    if (document.getElementById('xmas-jingle-btn')) return;
    var b = document.createElement('button'); b.id = 'xmas-jingle-btn'; b.type = 'button';
    b.title = 'Christmas sounds (new beacon, command send, "santa")'; b.innerHTML = pixOrSvg('navbell');
    b.classList.toggle('on', jingleOn);
    b.addEventListener('click', function () {
      unlockAudio(); jingleOn = !jingleOn; localStorage.setItem('xmas-jingle', jingleOn ? '1' : '0');
      b.classList.toggle('on', jingleOn); if (jingleOn) playJingle();
    });
    document.body.appendChild(b);
  }

  /* ======================= 14. Snowman empty-state ======================= */
  function snowmanHTML() {
    return (PIX.has('snowman') ? PIX.svg('snowman', '0 0 24 24') : ART.snowman) + '<div class="xmas-empty-msg">No beacons yet — Santa’s still loading the sleigh 🛷</div>';
  }
  /* The agents table unmounts both when there are genuinely no beacons AND for the first
     second or two of every page load / route change (while the app is still fetching). We
     only want the snowman in the first case, so we wait until the table has been absent a
     couple of seconds and the app isn't showing a loading spinner — otherwise a big snowman
     flashes over the app's own loader on reload. */
  var lastTableSeen = Date.now(), wasOnAgents = false;
  function emptyStates(force) {
    /* generic: replace any Vuetify "no data" text with a snowman */
    $$('td, .v-data-table__empty-wrapper, .v-data-table-rows-no-data').forEach(function (el) {
      if (el.querySelector('.xmas-empty')) return;
      var txt = (el.textContent || '').trim();
      if (!/^(no data available|no matching|no data|no files|no agents|no results|nothing)/i.test(txt)) return;
      var s = document.createElement('div'); s.className = 'xmas-empty'; s.innerHTML = snowmanHTML();
      el.textContent = ''; el.appendChild(s);
    });
    /* agents page: the table unmounts entirely when there are no beacons */
    var box = document.getElementById('xmas-empty-agents');
    var onAgents = /\/agents/.test(location.pathname);
    var hasTable = !!document.querySelector('table');
    if (onAgents && !wasOnAgents) lastTableSeen = Date.now();   /* just arrived: start the grace clock */
    wasOnAgents = onAgents;
    if (hasTable) lastTableSeen = Date.now();                   /* table is up: keep resetting the clock */
    var filtered = $$('input').some(function (i) { return /search/i.test((i.getAttribute('aria-label') || i.placeholder || '')) && String(i.value || '').trim(); });
    var onGraph = !!document.querySelector('.gly-container, [class*="gly-"], [class*="cytoscape"], .v-main canvas');   /* graph view has no <table> */
    var busy = !!document.querySelector('.v-progress-circular, .v-progress-linear, .v-skeleton-loader');
    var settled = (Date.now() - lastTableSeen) > 2500;         /* table absent long enough to mean "empty" */
    var appEmpty = /No active agents|no data available|No matching/i.test(document.body.innerText);  /* only show when the app itself says empty */
    var show = force || (onAgents && !hasTable && !filtered && !onGraph && !busy && settled && appEmpty);
    if (show) {
      if (!box) { box = document.createElement('div'); box.id = 'xmas-empty-agents'; box.innerHTML = snowmanHTML(); document.body.appendChild(box); }
      box.style.display = 'flex';
    } else if (box) { box.style.display = 'none'; }
  }

  /* ======================= 17. Background snow on the profile page ======================= */
  /* The snow is painted as the .v-layout background-image (the only layer that shows behind
     the opaque layout bg yet under the cards, so the reading text stays clear). We generate
     an irregular flake field once — scattered positions + mixed sizes read as snow, not a grid. */
  function buildProfileSnow() {
    if (document.getElementById('xmas-profile-snow-css')) return;
    var seed = 1337;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    var TILE = 460, N = 44, p = [];
    for (var i = 0; i < N; i++) {
      var x = Math.round(rnd() * TILE), y = Math.round(rnd() * TILE);
      var sz = (1.2 + rnd() * rnd() * 3.2).toFixed(1);   /* mostly small flakes, a few large */
      var op = (0.45 + rnd() * 0.5).toFixed(2);
      p.push('radial-gradient(' + sz + 'px ' + sz + 'px at ' + x + 'px ' + y + 'px,rgba(255,255,255,' + op + '),rgba(255,255,255,0))');
    }
    var st = document.createElement('style'); st.id = 'xmas-profile-snow-css';
    st.textContent = 'body.xmas-profile .v-layout{background-image:' + p.join(',') +
      ';background-size:' + TILE + 'px ' + TILE + 'px;animation:xmas-bgfall 13s linear infinite}';
    document.head.appendChild(st);
  }
  /* Adds body.xmas-profile so the generated rule above applies, and hides the string lights. */
  function profilePage() {
    document.body.classList.toggle('xmas-profile', /\/profile\b/.test(location.pathname));
  }

  /* ======================= Reduced-motion / calm gate ======================= */
  function motionOK(){
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return false; } catch (e) {}
    return !document.body.classList.contains('xmas-calm');
  }
  function crewEvent(name){ try { crew && crew.event && crew.event(name); } catch (e) {} }

  /* ======================= Pixel snow-crew (bottom strip) =======================
     A contained pixel-art cast on a thin bottom strip. One shared rAF, transparent,
     pointer-events:none, pauses when the tab is hidden or reduced-motion is on. Reacts to
     real events (new beacon = cheer+throw, command = throw, stale/drop = topple+rebuild),
     and idles with an occasional snowball fight + head-swap. Self-contained + guarded so a
     fault here can never break the rest of the theme. */
  var crew = (function(){
    var C={body1:'#fbffff',body2:'#eef6f6',body3:'#e3edf0',shade:'#d2e3f1',shadeDeep:'#bcd3e8',
      shadow:'rgba(10,16,24,.30)',coal:'#26323a',carrot:'#f0872e',carrotHi:'#ffab5e',
      red:'#e5484d',redDk:'#c0282d',brown:'#7a4a22',gold:'#ffd568',blue:'#5cc8ff'};
    var PX=2, LH=36, host, cv, dctx, off, o, LW=0, raf=0, last=0, on=false;
    var actors=[], balls=[], parts=[], heads=[], fightTimer=14, headTimer=30;
    function Rnd(){ return Math.random(); }
    function rect(x,y,w,h,c){ o.fillStyle=c; o.fillRect(x|0,y|0,w|0,h|0); }
    function disc(cx,cy,r,c){ o.fillStyle=c; cx=Math.round(cx); cy=Math.round(cy); for(var y=-r;y<=r;y++){ var s=Math.round(Math.sqrt(r*r-y*y)); o.fillRect(cx-s,cy+y,s*2+1,1);} }
    function discShade(cx,cy,r,b,sh){ disc(cx,cy,r,b); o.fillStyle=sh; cx=Math.round(cx); cy=Math.round(cy); for(var y=Math.ceil(r*0.5);y<=r;y++){ var s=Math.round(Math.sqrt(r*r-y*y)); o.fillRect(cx,cy+y,s,1);} o.fillStyle=C.body1; o.fillRect(cx-r+1,cy-r+2,2,1); o.fillRect(cx-r+2,cy-r+1,2,1); }
    function pxline(x0,y0,x1,y1,c){ x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1); var dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx-dy; o.fillStyle=c; while(true){ o.fillRect(x0,y0,1,1); if(x0===x1&&y0===y1)break; var e2=2*e; if(e2>-dy){e-=dy;x0+=sx;} if(e2<dx){e+=dx;y0+=sy;} } }
    function star(x,y,c){ x=Math.round(x);y=Math.round(y); o.fillStyle=c; o.fillRect(x,y-1,1,3); o.fillRect(x-1,y,3,1); }
    function drawHat(cx,cy,r,st){ cx=Math.round(cx); cy=Math.round(cy);
      if(st===0){ rect(cx-4,cy-r,8,1,C.coal); rect(cx-2,cy-r-4,5,4,C.coal); rect(cx-2,cy-r-1,5,1,C.red); }
      else if(st===1){ rect(cx-4,cy-r,8,1,'#ffffff'); rect(cx-3,cy-r-3,6,3,C.red); rect(cx-2,cy-r-4,4,1,C.red); rect(cx-1,cy-r-6,2,2,'#ffffff'); }
      else { rect(cx-2,cy-r,4,1,'#6b4a22'); rect(cx-1,cy-r-1,2,1,'#6b4a22'); disc(cx-r,cy-1,2,C.red); disc(cx+r,cy-1,2,C.red); } }
    function drawHead(cx,cy,r,st,body,sh,standing,dir,blink){ discShade(cx,cy,r,body,sh);
      if(standing){ if(!blink){ rect(cx-2,cy-1,1,1,C.coal); rect(cx+1,cy-1,1,1,C.coal); } else { rect(cx-2,cy,1,1,C.coal); rect(cx+1,cy,1,1,C.coal); }
        rect(cx+(dir>0?1:-3),cy+1,3,1,C.carrot); rect(cx+(dir>0?1:-2),cy+1,1,1,C.carrotHi);
        rect(cx-1,cy+3,1,1,C.coal); rect(cx,cy+3,1,1,C.coal); rect(cx+1,cy+2,1,1,C.coal); }
      else { rect(cx-2,cy-1,1,1,C.coal); rect(cx+1,cy-1,1,1,C.coal); }
      drawHat(cx,cy,r,st); }
    function twig(x,y,dir,len,dr){ var ex=x+dir*len,ey=y+dr; pxline(x,y,ex,ey,C.brown); rect(ex,ey,1,1,C.brown); rect(ex+dir,ey-1,1,1,C.brown); rect(ex+dir,ey+1,1,1,C.brown); }
    function drawArms(a,mm,mR,dir,standing){ var up=a.arm; twig(mm.x-dir*mR,mm.y-1,-dir,4,2); if(standing){ var ax=mm.x+dir*mR,ay=mm.y-2,ex=ax+dir*(4+up),ey=ay-up*7; pxline(ax,ay,ex,ey,C.brown); rect(ex,ey,1,1,C.brown); rect(ex+dir,ey-1,1,1,C.brown); rect(ex+dir,ey+1,1,1,C.brown); } }
    function ground(){ return LH-2; }
    function drawSnowman(a,time){ var gy=ground();
      var bob=!motionOK()?0:Math.round(Math.sin(time*2.3+a.phase)*0.5+0.5);
      var hop=a.hop?Math.round(a.hop):0; var sx=a.shiver>0?Math.round(Math.sin(time*40)):0; var x=a.x+sx; var base=gy-bob-hop; var tp=a.topple;
      var bR=6,mR=5,hR=4,dir=a.face;
      var bC={x:x,y:base-6},mC={x:x,y:base-16},hC={x:x,y:base-25};
      var bCol={x:x-dir*2,y:gy-6},mCol={x:x+dir*8,y:gy-5},hCol={x:x+dir*15,y:gy-4};
      function lp(a0,a1){ return a0+(a1-a0)*tp; }
      var bb={x:lp(bC.x,bCol.x),y:lp(bC.y,bCol.y)};
      var mm={x:lp(mC.x,mCol.x),y:lp(mC.y,mCol.y)-Math.sin(tp*Math.PI)*3};
      var hh={x:lp(hC.x,hCol.x),y:lp(hC.y,hCol.y)-Math.sin(tp*Math.PI)*5};
      var standing=tp<0.5;
      o.fillStyle='rgba(235,243,251,.9)'; o.fillRect(x-8,gy,16,2); o.fillRect(x-6,gy-1,12,1);
      o.fillStyle=C.shadow; o.fillRect(x-7,gy+2,14,1);
      var b1=C.body1,b2=C.body2,b3=C.body3,sh=C.shade;
      if(a.dim>0){ b1='#d7e2ea'; b2='#c7d5df'; b3='#bccbd6'; sh='#a7bccf'; }
      discShade(bb.x,bb.y,bR,b3,C.shadeDeep); discShade(mm.x,mm.y,mR,b2,sh);
      if(standing){ rect(mm.x,mm.y-2,1,1,C.coal); rect(mm.x,mm.y+1,1,1,C.coal); rect(mm.x,mm.y+4,1,1,C.coal); }
      var ny=Math.round(lp(base-21,mm.y-2)); rect(mm.x-5,ny,10,2,C.red);
      if(standing){ rect(mm.x+(dir>0?4:-5),ny+1,1,4,C.redDk); rect(mm.x+(dir>0?4:-5),ny+5,2,1,C.red); }
      drawArms(a,mm,mR,dir,standing);
      if(!a.headless){ drawHead(hh.x,hh.y,hR,a.headStyle,b1,sh,standing,dir,a.blink>0); }
      else if(standing){ o.fillStyle=b1; o.fillRect(mm.x-2,mm.y-mR-1,4,2); }
      if(a.cheer>0 && motionOK()){ var cs=[[-6,-30],[7,-33],[0,-37]]; for(var k=0;k<cs.length;k++){ if(((time*6+k)|0)%2){ star(x+cs[k][0],base+cs[k][1],C.gold); } } }
    }
    function drawBall(b){ disc(b.x,b.y,b.r,C.body1); o.fillStyle=C.shade; o.fillRect(Math.round(b.x),Math.round(b.y),b.r,1); }
    function drawHeadProj(h){ drawHead(h.x,h.y,4,h.style,C.body1,C.shade,true,h.dir||1,false); }
    function drawParticle(p){ o.fillStyle=p.col; o.fillRect(Math.round(p.x),Math.round(p.y),1,1); }
    function setState(a,s){ a.state=s; a.t=0; }
    function throwAt(fromI,toI,opts){ opts=opts||{}; var a=actors[fromI]; if(!a||a.topple>0.3||a.headless) return; a.face=(actors[toI].x>=a.x)?1:-1; a.target=toI; a.upward=!!opts.upward; setState(a,'windup'); }
    function spawnBall(a){ var gy=ground(),hx=a.x+a.face*7,hy=gy-23,tgt=actors[a.target]; var tx=a.upward?a.x+a.face*14:(tgt?tgt.x:a.x+a.face*20),ty=a.upward?2:(tgt?gy-25:gy-16); balls.push({x:hx,y:hy,x0:hx,y0:hy,x1:tx,y1:ty,t:0,dur:a.upward?0.7:0.55,r:2,toI:a.upward?-1:a.target,arc:a.upward?10:8}); }
    function hit(i,hard){ var a=actors[i]; if(!a||a.headless) return; puff(a.x,ground()-25,10); setState(a,'hit'); a.down=hard?1:0; if(hard)a.dim=1; }
    function puff(x,y,n){ for(var i=0;i<n;i++){ var an=Rnd()*6.28,sp=0.6+Rnd()*2.2; parts.push({x:x,y:y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-1,life:0.5+Rnd()*0.4,col:Rnd()<0.3?C.blue:C.body1}); } }
    function cheer(i){ var a=actors[i]; if(!a||a.topple>0.3||a.headless) return; setState(a,'cheer'); a.cheer=1; }
    function headSwap(i,j){ if(i==null){ i=0; j=2; } var a=actors[i],b=actors[j]; if(!a||!b||a.headless||b.headless||a.topple>0.3||b.topple>0.3) return;
      a.face=(b.x>a.x)?1:-1; b.face=(a.x>b.x)?1:-1; setState(a,'tossHead'); setState(b,'tossHead'); a.arm=1; b.arm=1; var gy=ground();
      setTimeout(function(){ if(a.headless||b.headless) return; a.headless=1; b.headless=1;
        heads.push({x:a.x,y:gy-25,x0:a.x,y0:gy-25,x1:b.x,y1:gy-25,t:0,dur:0.66,arc:14,style:a.headStyle,toI:j});
        heads.push({x:b.x,y:gy-25,x0:b.x,y0:gy-25,x1:a.x,y1:gy-25,t:0,dur:0.66,arc:8,style:b.headStyle,toI:i});
        puff(a.x,gy-25,4); puff(b.x,gy-25,4); },240); }
    function director(dt){ if(!motionOK()) return; fightTimer-=dt; if(fightTimer<=0){ var i=(Rnd()*3)|0,j; do{ j=(Rnd()*3)|0; }while(j===i); throwAt(i,j); fightTimer=12+Rnd()*10; } headTimer-=dt; if(headTimer<=0){ headSwap(0,2); headTimer=26+Rnd()*16; } }
    function updateActor(a,dt,time){ a.t+=dt; a.blinkAt-=dt; if(a.blinkAt<=0){ a.blink=0.12; a.blinkAt=2+Rnd()*3; } if(a.blink>0) a.blink-=dt; if(a.shiver>0) a.shiver-=dt; if(a.hop){ a.hop*=Math.pow(0.001,dt); if(a.hop<0.3) a.hop=0; }
      switch(a.state){
        case 'windup': a.arm=Math.min(1,a.t/0.4); if(a.t>=0.42){ spawnBall(a); setState(a,'throw'); } break;
        case 'throw': a.arm=Math.max(0,1-a.t/0.3); if(a.t>=0.32){ setState(a,'idle'); a.arm=0; } break;
        case 'cheer': a.arm=0.6+0.4*Math.sin(time*18); if(a.t<0.5) a.hop=Math.sin(a.t/0.5*Math.PI)*4; if(a.t>=1.2){ setState(a,'idle'); a.cheer=0; a.arm=0; } break;
        case 'hit': a.topple=Math.min(1,a.t/0.5); if(a.t>=0.5){ setState(a,a.down?'dead':'downShort'); } break;
        case 'downShort': a.topple=1; if(a.t>=0.8){ setState(a,'rebuild'); } break;
        case 'dead': a.topple=1; if(a.t>=3.2){ a.dim=0; setState(a,'rebuild'); } break;
        case 'rebuild': a.topple=Math.max(0,1-a.t/0.6); if(a.t>=0.62){ a.topple=0; setState(a,'idle'); puff(a.x,ground()-24,6); } break;
        case 'tossHead': a.arm=Math.max(0,1-a.t/0.25); if(a.t>=0.26){ setState(a,'noggin'); a.arm=0; } break;
        case 'noggin': break;
        default: a.arm=0;
      } }
    function updateBalls(dt){ for(var i=balls.length-1;i>=0;i--){ var b=balls[i]; b.t+=dt; var p=Math.min(1,b.t/b.dur); b.x=b.x0+(b.x1-b.x0)*p; b.y=b.y0+(b.y1-b.y0)*p-b.arc*4*p*(1-p); if(p>=1){ if(b.toI>=0) hit(b.toI,false); else puff(b.x,b.y,6); balls.splice(i,1); } } }
    function updateHeads(dt){ for(var i=heads.length-1;i>=0;i--){ var h=heads[i]; h.t+=dt; var p=Math.min(1,h.t/h.dur); h.x=h.x0+(h.x1-h.x0)*p; h.y=h.y0+(h.y1-h.y0)*p-h.arc*4*p*(1-p); h.dir=(h.x1>=h.x0)?1:-1; if(p>=1){ var t=actors[h.toI]; if(t){ t.headStyle=h.style; t.headless=0; setState(t,'idle'); puff(t.x,ground()-25,6); } heads.splice(i,1); } } }
    function updateParts(dt){ for(var i=parts.length-1;i>=0;i--){ var p=parts[i]; p.life-=dt; if(p.life<=0){ parts.splice(i,1); continue; } p.x+=p.vx; p.y+=p.vy; p.vy+=0.12; } }
    function frame(time){ o.clearRect(0,0,LW,LH); for(var k=0;k<actors.length;k++) drawSnowman(actors[k],time); for(var b=0;b<balls.length;b++) drawBall(balls[b]); for(var hi=0;hi<heads.length;hi++) drawHeadProj(heads[hi]); for(var pp=0;pp<parts.length;pp++) drawParticle(parts[pp]); dctx.clearRect(0,0,cv.width,cv.height); dctx.drawImage(off,0,0,LW,LH,0,0,LW*PX,LH*PX); }
    function tick(ts){ if(!on) return; if(document.hidden){ raf=0; return; } if(!motionOK()){ frame(0); raf=0; return; } if(!last) last=ts; var dt=Math.min(0.05,(ts-last)/1000); last=ts; var time=ts/1000; director(dt); for(var i=0;i<actors.length;i++) updateActor(actors[i],dt,time); updateBalls(dt); updateHeads(dt); updateParts(dt); frame(time); raf=requestAnimationFrame(tick); }
    function place(){ var base=Math.max(34, LW-150); for(var i=0;i<3;i++){ var a=actors[i]||(actors[i]={}); a.x=base+i*24; if(a.state===undefined){ a.state='idle'; a.t=0; a.phase=i*1.7; a.topple=0; a.arm=0; a.cheer=0; a.blink=0; a.blinkAt=1.4+i*0.9; a.shiver=0; a.dim=0; a.face=(i===0?1:(i===2?-1:1)); a.down=0; a.hop=0; a.headStyle=i; a.headless=0; } } actors.length=3; if(zone){ zone.style.left=Math.max(0,(base-6)*PX)+'px'; zone.style.width=(66*PX)+'px'; zone.style.height=(LH*PX)+'px'; } }
    function size(){ var w=host.clientWidth||innerWidth; LW=Math.ceil(w/PX); off.width=LW; off.height=LH; cv.width=LW*PX; cv.height=LH*PX; dctx.imageSmoothingEnabled=false; place(); }
    function kick(){ if(on && !raf){ last=0; raf=requestAnimationFrame(tick); } }
    var zone;
    /* a click on the snowmen pokes them: cheer+throw, a snowball fight, a head-swap, or a topple */
    function poke(){ if(!actors.length||!motionOK()) return; kick(); var r=Rnd(), i=(Rnd()*3)|0, j=(i+1+((Rnd()*2)|0))%3; if(r<0.34){ cheer(i); setTimeout(function(){ throwAt(i,j,{upward:true}); },200); } else if(r<0.64){ throwAt(i,j); } else if(r<0.84){ headSwap(0,2); } else { hit(i,true); } }
    return {
      init:function(){ if(host) return; host=document.createElement('div'); host.id='xmas-crew'; cv=document.createElement('canvas'); host.appendChild(cv); document.body.appendChild(host); zone=document.createElement('div'); zone.className='xmas-crew-hit'; zone.title='Poke the snowmen!'; zone.style.cssText='position:absolute;bottom:0;pointer-events:auto;cursor:pointer'; zone.addEventListener('click',poke); host.appendChild(zone); dctx=cv.getContext('2d'); off=document.createElement('canvas'); o=off.getContext('2d'); size(); addEventListener('resize',size); document.addEventListener('visibilitychange',function(){ if(!document.hidden) kick(); }); on=true; kick(); frame(0); },
      event:function(name){ if(!actors.length||!motionOK()) return; kick(); var i=(Rnd()*3)|0;
        if(name==='newBeacon'){ cheer(i); setTimeout(function(){ throwAt(i,(i+1)%3,{upward:true}); },260); }
        else if(name==='command'){ throwAt(i,(i+1)%3); }
        else if(name==='stale'){ var up=[]; for(var k=0;k<3;k++) if(actors[k].topple<0.3&&actors[k].state==='idle'&&!actors[k].headless) up.push(k); if(up.length) hit(up[(Rnd()*up.length)|0],true); }
        else if(name==='headSwap'){ headSwap(0,2); } },
      remove:function(){ on=false; if(raf) cancelAnimationFrame(raf); raf=0; if(host&&host.parentNode) host.parentNode.removeChild(host); host=null; }
    };
  })();

  /* ======================= wiring ======================= */
  function refresh() { if (stolen) return; placeHat(); decorateOS(); decoratePlatform(); decorateIntegrity(); swapIcons(); wreathSearch(); giftPayloads(); swapNav(); toolbarIcons(); swapUtility(); swapByMdi(); decoratePayloadOS(); decorateBrands(); frostStale(); decorateToasts(); festivePrompt(); addLights(); festiveMeta(); addSnowCaps(); baubleDots(); festiveLogin(); profilePage(); addGarland(); addAmbientSnow(); addFrost(); addScenery(); addJingleToggle(); emptyStates(); }
  addEventListener('resize', addLights);
  if (document.body) init(); else addEventListener('DOMContentLoaded', init);
  function init() {
    buildProfileSnow();
    refresh();
    /* Swap icons the instant the app renders them (debounced), so Tuoni's default
       icons don't linger before ours — the CSS pre-hides them meanwhile. */
    var moTimer = null;
    new MutationObserver(function () {
      if (stolen || moTimer) return;
      moTimer = setTimeout(function () {
        moTimer = null;
        if (stolen) return;
        decorateOS(); decoratePlatform(); decorateIntegrity(); swapNav(); toolbarIcons(); swapUtility(); swapByMdi(); decoratePayloadOS(); decorateBrands(); swapIcons(); wreathSearch(); giftPayloads(); placeHat();
      }, 80);
    }).observe(document.body, { childList: true, subtree: true });
    setInterval(refresh, 1000);
    setInterval(scanBeacons, 1500);
    window.__xmasSnow = startSnow;
    window.__xmasRudolph = function () { runRudolph($('.terminal-container') || $('.terminal') || document.body); };
    window.__xmasSleigh = flyPast;
    window.__xmasSnowman = function () { emptyStates(true); };
    window.__xmasSanta = santaParty;
    window.__xmasGrinch = grinchSteal;
    window.__xmasRestore = grinchRestore;
    window.__xmasWrapDemo = function () { var r = $('tr.v-data-table__tr') || $('table tbody tr'); if (r) wrapBeacon(r); };
    window.__xmasLoginSnowDemo = function () {
      var box = $('.v-card'); if (!box) return;
      var r = box.getBoundingClientRect(); var n = Math.ceil(r.width / binW) + 1;
      shelves = [{ x0: r.left, x1: r.right, top: r.top, bottom: r.bottom, pile: new Float32Array(n) }];
      startSnow(true);
    };
    armEasterEgg();
    /* sleigh fly-past is now event-driven (first beacon of a session + the 'santa' egg) rather than a blind 30s timer */
    try { crew.init(); } catch (e) {}
    window.__xmasCrew = crew;
    window.__xmasPix = PIX;
  }
})();
