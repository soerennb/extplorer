#!/usr/bin/env bash
# Package the installed production tree as the native release ZIP.
# Run after `composer install --no-dev` and scripts/ensure-ace-assets.sh.
set -euo pipefail

if [[ $# -ne 1 ]]; then
    echo "Usage: $0 <archive.zip>" >&2
    exit 2
fi

cd "$(dirname "$0")/.."
archive="$(realpath -m "$1")"
staging="$(mktemp -d)"
trap 'rm -rf "$staging"' EXIT

mkdir -p "$staging"/writable/{cache/thumbs,cache/dav,config,logs,session} \
    "$staging"/writable/uploads/{temp,shares,chunks} \
    "$staging"/writable/{file_manager_root,shared,trash,versions,runtime,backups} \
    "$staging/docs"
cp writable/.htaccess writable/index.html "$staging/writable/"
cp -R app public vendor examples "$staging/"
cp docs/authentication.md "$staging/docs/"
cp LICENSE.md README.md spark .htaccess nginx.conf.example "$staging/"

rm -f "$archive"
(cd "$staging" && zip -qr "$archive" .)
unzip -tq "$archive"
php scripts/check-release-i18n.php "$archive"
