#!/bin/sh
set -e

if [ "$MODE" = "dev" ]; then
  echo "/!\\ Mode is set to DEV /!\\"
else
  echo "/!\\ Mode is set to PRODUCTION /!\\"
fi
echo "(i) Npm version is $(npm -v)"
echo "(i) Node version is $(node -v)"
echo "(i) Python version is $(python3 --version)"

echo
echo " ~"
echo " ~ Install dependencies"
echo " ~"
echo

# install python deps
cd /sources/admin/core/services/embeddings
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

cd /sources
npm install

cd admin
npx prisma generate
cd ..

if [ "$MODE" = "dev" ]; then
  echo
  echo " ~"
  echo " ~ Start admin dev"
  echo " ~"
  echo
  npm run dev
else
  echo
  echo " ~"
  echo " ~ Start admin production"
  echo " ~"
  echo
  mkdir -p $DATA_FOLDER
  npm run start
fi
