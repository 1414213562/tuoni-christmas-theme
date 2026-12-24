<div align="center">

```
        ⭐
       /  \
      / 🎄 \
     /______\
    /  o  .  \
   /  .  o  . \
  / o  .  🎁  .\
 /_______________\
       |||
```

# 🎅 Tuoni Christmas Theme 🎅

### *Transform your C2 into a Winter Wonderland*

**100+ hand-drawn pixel art icons · snowfall · fairy lights · interactive snowmen · easter eggs**

[![MIT License](https://img.shields.io/badge/License-MIT-red.svg?style=for-the-badge&color=c41e3a)](LICENSE)
[![Tuoni](https://img.shields.io/badge/Tuoni-C2-green.svg?style=for-the-badge&color=1b5e20)](https://github.com/shell-dot/tuoni)
[![Christmas](https://img.shields.io/badge/Merry-Christmas!-gold.svg?style=for-the-badge&color=b8860b)](https://github.com/1414213562/tuoni-christmas-theme)

---

</div>

> *A festive client-side CSS + JS theme mod that transforms the entire Tuoni C2 UI into a Christmas wonderland — with **zero changes** to Tuoni's source code.*

![Agents Dashboard](screenshots/xmas-theme-agents-dashboard.jpg)

---

## 🎄 Features

<table>
<tr>
<td width="50%">

### 🎨 Visual Overhaul
- 🖼️ **100+ hand-drawn 24×24 pixel art icons** replace every nav, OS, integrity, and brand icon
- 🎅 Santa hat perched on the Tuoni logo
- ✨ Twinkling fairy lights across the top of every page
- 🎊 Wavy garland with multicolour bulbs down the sidebar
- ❄️ Gentle snowfall across the entire UI
- 🎁 Festive checkboxes (gift boxes)
- 🔴 Baubles for radio buttons
- 🍬 Candy cane toggle switches
- ❄️ Snowflake cursor in the terminal
- 🎄 Christmas-themed tab favicon

</td>
<td width="50%">

### 🕹️ Interactive Features
- ⛄ Three clickable snowmen in the bottom corner with randomised accessories and snowball fights
- 🔔 Jingle bell notification indicator
- 🥚 Hidden easter eggs — try clicking around and typing things...

### 🔧 Technical Approach
- Pure client-side injection via nginx `sub_filter`
- Custom PIX pixel-art engine: 24×24 offscreen canvas rendering
- MutationObserver handles dynamic Vuetify DOM updates
- Works with any Tuoni version

</td>
</tr>
</table>

---

## ⚡ Quick Install

### Prerequisites

- 🖥️ A running Tuoni instance (standard Docker Compose deployment)
- 🔑 SSH access to the Tuoni server

### 🤖 Automated Install (recommended)

```bash
# On your Tuoni server — one line does it all:
curl -sL https://raw.githubusercontent.com/1414213562/tuoni-christmas-theme/main/install.sh | bash
```

Or clone and run:

```bash
git clone https://github.com/1414213562/tuoni-christmas-theme.git
cd tuoni-christmas-theme
./install.sh
```

<details>
<summary>🔨 <b>Manual Install (5 minutes)</b></summary>

<br>

**Step 1 — Copy theme files**

```bash
sudo mkdir -p /srv/tuoni/xmas
sudo cp xmas.css xmas.js /srv/tuoni/xmas/
```

**Step 2 — Add volume mount** to `/srv/tuoni/docker-compose.yml` under `tuoni-client-nginx`:

```yaml
volumes:
  - ./xmas:/srv/xmas:ro
```

**Step 3 — Patch nginx config** (`/srv/tuoni/nginx/tuoni.conf`)

Add this location block:

```nginx
location /xmas/ {
    alias /srv/xmas/;
    add_header Cache-Control "no-cache" always;
}
```

In the main `location /` block, add:

```nginx
sub_filter '</head>' '<link rel="stylesheet" href="/xmas/xmas.css"><script src="/xmas/xmas.js" defer></script></head>';
sub_filter_once on;
proxy_set_header Accept-Encoding "";
```

**Step 4 — Restart and enjoy**

```bash
cd /srv/tuoni && docker compose up -d
```

Open Tuoni in your browser — the theme loads automatically. 🎉

</details>

---

## 🗑️ Uninstall

No Tuoni files are ever modified — removal is clean:

1. Remove `- ./xmas:/srv/xmas:ro` from `docker-compose.yml`
2. Remove the `/xmas/` location block and the `sub_filter` / `proxy_set_header` lines from `nginx/tuoni.conf`
3. Run `docker compose up -d`
4. Optionally delete `/srv/tuoni/xmas/`

---

## ⛄ Demo

<div align="center">

*Watch the snowmen play:*

https://github.com/1414213562/tuoni-christmas-theme/raw/main/screenshots/xmas-snowmen-demo.mp4

*There are also hidden easter eggs to discover — try clicking around and typing things!* 🥚

</div>

---

## 🔍 How It Works

The theme is injected via nginx's `sub_filter` directive — inserting `<link>` and `<script>` tags into every HTML response before `</head>`:

| Layer | What it does |
|-------|-------------|
| **PIX Engine** | Renders all pixel art at 24×24 on an offscreen canvas, caches as PNG data URIs, wraps in SVG for crisp scaling at any size |
| **MutationObserver** | Watches the Vuetify DOM for icon changes and re-themes them on the fly |
| **CSS Layer** | Handles garland, lights, snowfall, form element theming, and cursor changes |

> `proxy_set_header Accept-Encoding ""` disables compression between nginx and upstream so `sub_filter` can process the HTML. Nginx still compresses responses to the browser — no performance impact.

---

<div align="center">

### 🎄 Merry Christmas from the Tuoni Community! 🎄

```
  *  .  *     .   *
    .    *   .   .
  *    ⛄⛄⛄   *
   .  *  .  *  .
```

**[MIT License](LICENSE)** · Built with ❤️ and pixel art

</div>
