#!/bin/sh
set -e
su - node 

cd /sources
npm install
npm run dev
