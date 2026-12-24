#!/usr/bin/env bash
set -euo pipefail

TUONI_DIR="${TUONI_DIR:-/srv/tuoni}"
COMPOSE_FILE="$TUONI_DIR/docker-compose.yml"
NGINX_CONF="$TUONI_DIR/nginx/tuoni.conf"

red()   { printf '\033[1;31m%s\033[0m\n' "$*"; }
green() { printf '\033[1;32m%s\033[0m\n' "$*"; }
bold()  { printf '\033[1m%s\033[0m\n' "$*"; }

bold "Tuoni Christmas Theme Installer"
echo ""

# --- locate theme files (same dir as this script, or cwd) ---
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [[ -f "$SCRIPT_DIR/xmas.css" ]]; then
    SRC_DIR="$SCRIPT_DIR"
elif [[ -f "./xmas.css" ]]; then
    SRC_DIR="$(pwd)"
else
    red "Cannot find xmas.css / xmas.js — run this script from the repo directory."
    exit 1
fi

# --- preflight checks ---
if [[ ! -f "$COMPOSE_FILE" ]]; then
    red "docker-compose.yml not found at $COMPOSE_FILE"
    echo "Set TUONI_DIR if Tuoni is installed elsewhere: TUONI_DIR=/path/to/tuoni ./install.sh"
    exit 1
fi
if [[ ! -f "$NGINX_CONF" ]]; then
    red "nginx config not found at $NGINX_CONF"
    exit 1
fi

# --- backup originals ---
bold "Backing up originals..."
[[ ! -f "$COMPOSE_FILE.pre-xmas" ]] && cp "$COMPOSE_FILE" "$COMPOSE_FILE.pre-xmas"
[[ ! -f "$NGINX_CONF.pre-xmas" ]]   && cp "$NGINX_CONF"   "$NGINX_CONF.pre-xmas"
green "  Backups: docker-compose.yml.pre-xmas, tuoni.conf.pre-xmas"

# --- copy theme files ---
bold "Copying theme files..."
mkdir -p "$TUONI_DIR/xmas"
cp "$SRC_DIR/xmas.css" "$SRC_DIR/xmas.js" "$TUONI_DIR/xmas/"
green "  Copied to $TUONI_DIR/xmas/"

# --- patch docker-compose.yml (add volume mount) ---
if grep -q '/srv/xmas' "$COMPOSE_FILE"; then
    echo "  docker-compose.yml already has xmas volume — skipping"
else
    bold "Patching docker-compose.yml..."
    # Insert the xmas volume after the ssl key volume line
    sed -i.tmp '/ssl\.key/a\
      - ./xmas:/srv/xmas:ro' "$COMPOSE_FILE"
    rm -f "$COMPOSE_FILE.tmp"
    green "  Added xmas volume mount"
fi

# --- patch nginx config ---
if grep -q '/xmas/' "$NGINX_CONF"; then
    echo "  nginx config already has xmas location — skipping"
else
    bold "Patching nginx config..."

    # Add /xmas/ location block before the first existing location
    sed -i.tmp '/location \/ {/i\
    location /xmas/ {\
        alias /srv/xmas/;\
        add_header Cache-Control "no-cache" always;\
    }\
' "$NGINX_CONF"

    # Add sub_filter inside location / block (after proxy_pass line)
    sed -i.tmp2 '/proxy_pass/a\
        sub_filter '"'"'</head>'"'"' '"'"'<link rel="stylesheet" href="/xmas/xmas.css"><script src="/xmas/xmas.js" defer></script></head>'"'"';\
        sub_filter_once on;\
        proxy_set_header Accept-Encoding "";' "$NGINX_CONF"

    rm -f "$NGINX_CONF.tmp" "$NGINX_CONF.tmp2"
    green "  Added xmas location block and sub_filter injection"
fi

# --- restart ---
bold "Restarting Tuoni nginx..."
cd "$TUONI_DIR"
docker compose up -d tuoni-client-nginx
green "  Done!"

echo ""
green "Christmas theme installed! Open Tuoni in your browser."
echo "  To uninstall: restore the .pre-xmas backup files and docker compose up -d"
echo ""
