#!/bin/bash
set -eou pipefail

#
# Go to the folder where the script is located
#
SCRIPT_PATH=$( dirname -- "$( readlink -f -- "$0"; )"; )
cd $SCRIPT_PATH

###############################################################################
# Loading the configuration file
###############################################################################
source  ./`basename $0 .sh`.cfg

###############################################################################
# CONSTANTS & UTILS
###############################################################################
DATETIME=`date +%Y-%m-%d-%H.%M`

source ~/.bash_profile

echo " ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
echo " ~~~ Executing installation script ~~~"
echo " ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
echo
echo "Starting installation at $DATETIME"

cd ../sources

echo "Installing python deps"
cd ./admin/core/services/embeddings
.venv/bin/pip install -r requirements.txt

cd $SCRIPT_PATH/../sources

echo "Installing project deps"
npm install

echo "Building project"
npm run build

echo "Moving react application into ${WWW_APP_FOLDER}"
sudo mv ./client/dist ${WWW_APP_FOLDER}/${DATETIME}

echo "Keeping last 5 folders in ${WWW_APP_FOLDER}"
cd $WWW_APP_FOLDER
sudo ls -1trd */ | head -n -5 | cut -f1 -d'/' | xargs -d '\n' rm -rf --

echo "Changing HTML link"
sudo ln -sfn ${WWW_APP_FOLDER}/${DATETIME} ${WWW_HTML_LINK}

echo "Changing rights"
sudo chown -R www-data:www-data ${WWW_APP_FOLDER}/${DATETIME}
sudo chown -R www-data:www-data ${WWW_HTML_LINK}

echo "Servers hot reload"
pm2 reload all --update-env
