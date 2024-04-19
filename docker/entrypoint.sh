#!/bin/sh
set -e

# install python deps
cd /sources/admin/core/services/embeddings
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

# install node deps
cd /sources
npm install

# run keystone
# TODO: PROD mode
npm run dev
