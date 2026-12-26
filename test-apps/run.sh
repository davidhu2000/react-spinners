#!/bin/sh
# Starts a test app with react-spinners installed as npm would ship it.
# Run it again to pick up changes.
# Usage: test-apps/run.sh nextjs
set -e
root=$(cd "$(dirname "$0")/.." && pwd)
app="$root/test-apps/$1"

cd "$root"
npm pack --silent --pack-destination "$app"
npm run --silent clean

cd "$app"
yarn install
# The dev servers' caches would keep the previous package.
rm -rf node_modules/react-spinners node_modules/.vite .next
mkdir node_modules/react-spinners
tar -xzf react-spinners-*.tgz -C node_modules/react-spinners --strip-components=1
rm react-spinners-*.tgz
yarn dev
