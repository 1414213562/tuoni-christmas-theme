# Tuoni Christmas Theme

A festive client-side theme mod that transforms the Tuoni C2 UI into a Christmas wonderland — with zero changes to Tuoni's source code.

![Agents Dashboard](screenshots/xmas-theme-agents-dashboard.jpg)

## Features

**Visual overhaul**
- 100+ hand-drawn 24x24 pixel art icons replace every navigation, OS, integrity, and brand icon
- Santa hat on the Tuoni logo
- Twinkling fairy lights across the top of every page
- Wavy garland with multicolour bulbs down the sidebar
- Gentle snowfall across the entire UI
- Festive checkboxes (gift boxes), radio buttons (baubles), and toggle switches (candy canes)
- Snowflake cursor in the terminal
- Christmas-themed tab favicon

**Interactive features**
- Three clickable snowmen in the bottom corner with randomised accessories
- **Grinch easter egg** — type `grinch` anywhere to watch him steal all the decorations; type `santa` to bring them back
- Jingle bell notification indicator

![Sidebar Icons](screenshots/xmas-theme-sidebar-icons.png)

## Quick Install

### Prerequisites

- A running Tuoni instance using the standard Docker Compose deployment
- SSH access to the Tuoni server

### Automated Install

```bash
# On your Tuoni server:
curl -sL https://raw.githubusercontent.com/1414213562/tuoni-christmas-theme/main/install.sh | bash
```

Or clone and run:

```bash
git clone https://github.com/1414213562/tuoni-christmas-theme.git
cd tuoni-christmas-theme
./install.sh
```

### Manual Install (5 minutes)

**1. Copy theme files**

```bash
sudo mkdir -p /srv/tuoni/xmas
sudo cp xmas.css xmas.js /srv/tuoni/xmas/
```

**2. Add volume mount** to `/srv/tuoni/docker-compose.yml` under the `tuoni-client-nginx` service volumes:

```yaml
- ./xmas:/srv/xmas:ro
```

**3. Patch nginx config** — edit `/srv/tuoni/nginx/tuoni.conf`:

Add this location block (before or after the existing ones):

```nginx
location /xmas/ {
    alias /srv/xmas/;
    add_header Cache-Control "no-cache" always;
}
```

In the main `location /` block, add these three lines:

```nginx
sub_filter '</head>' '<link rel="stylesheet" href="/xmas/xmas.css"><script src="/xmas/xmas.js" defer></script></head>';
sub_filter_once on;
proxy_set_header Accept-Encoding "";
```

**4. Restart**

```bash
cd /srv/tuoni
docker compose up -d
```

Open Tuoni in your browser — the theme loads automatically.

## Uninstall

1. Remove the `- ./xmas:/srv/xmas:ro` line from `docker-compose.yml`
2. Remove the `location /xmas/` block and the three `sub_filter` / `proxy_set_header` lines from `nginx/tuoni.conf`
3. `docker compose up -d`
4. Optionally delete `/srv/tuoni/xmas/`

No Tuoni files are modified by this theme — it's purely additive.

## How It Works

The theme is injected via nginx's `sub_filter` directive, which inserts a `<link>` and `<script>` tag into every HTML response before `</head>`. The JS runs client-side on page load and:

1. **PIX engine** — renders all pixel art at 24x24 on an offscreen canvas, caches as PNG data URIs, wraps in SVG for crisp scaling
2. **MutationObserver** — watches the Vuetify DOM for icon changes and re-themes them on the fly
3. **CSS layer** — handles garland, lights, snowfall, form element theming, and cursor changes

The `proxy_set_header Accept-Encoding ""` directive disables compression between nginx and the upstream Tuoni container so `sub_filter` can process the HTML. Nginx still compresses responses to the browser, so there's no performance impact.

## Demo

### Navigation Tour
![Navigation Tour](screenshots/xmas-theme-navigation-tour.gif)

### Snowmen
![Snowmen](screenshots/xmas-theme-snowmen.gif)

### Grinch Easter Egg
![Grinch Easter Egg](screenshots/xmas-theme-grinch-easter-egg.gif)

## Licence

[MIT](LICENSE)
