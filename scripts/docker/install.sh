#!/usr/bin/env bash
# One-shot installer for a running Jellyfin container (official or linuxserver image).
# Usage: bash <(curl -fsSL https://raw.githubusercontent.com/leesonaa/abyss-jellyfin/main/scripts/docker/install.sh) [container]
# Idempotent: re-run it any time (e.g. after the container is recreated). Needs only docker on the host.
set -euo pipefail
C="${1:-jellyfin}"
URL="https://raw.githubusercontent.com/${ABYSS_REPO:-leesonaa/abyss-jellyfin}/${ABYSS_BRANCH:-main}/scripts/docker/abyss-spotlight.sh"
docker inspect "$C" >/dev/null 2>&1 || { echo "container '$C' not found: pass its name as the argument" >&2; exit 1; }
curl -fsSL "$URL" | docker exec -i -e ABYSS_REPO -e ABYSS_BRANCH "$C" bash -s
echo
echo "Done. Now set Jellyfin Dashboard -> General -> Custom CSS to this single line, then hard-refresh:"
echo "@import url('https://cdn.jsdelivr.net/gh/${ABYSS_REPO:-leesonaa/abyss-jellyfin}@${ABYSS_BRANCH:-main}/appletv.css');"
