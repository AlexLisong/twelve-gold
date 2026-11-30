#!/bin/bash
# Serve this folder and open the gallery (ES modules need http, not file://).
cd "$(dirname "$0")" && (sleep 1; open http://localhost:8766/index.html) & python3 -m http.server 8766 --directory "$(dirname "$0")"
