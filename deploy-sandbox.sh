#!/bin/bash

echo "Backing up db..."
cp ./server/server/database/senior_project.db "./server/server/database/senior_project_backup_$(date +%Y%m%d_%H%M%S).db"

# Plan on doing your own git stuff when redeploying
# echo "Updating code..."
# sudo git pull

echo "Deploying this version..."
git describe

git log -1

# In sandbox, we don't usually deploy nginx conf files because there's only one nginx
# so it would mess with prod. Uncomment these if we do want to change nginx config.
#
# echo "Moving nginx config to /etc/nginx/conf.d/"
# sudo cp /home/website-test/RIT-SE-Senior-Project/nginx/senior-project.conf /etc/nginx/conf.d/
# echo "Moving tls_params config to ~/../../etc/nginx/conf.d/"
# sudo cp /home/website-test/RIT-SE-Senior-Project/nginx/tls_params /etc/nginx/

echo "Installing dependencies"
cd /home/website-test/RIT-SE-Senior-Project/server
sudo npm install

cd /home/website-test/RIT-SE-Senior-Project/ui
sudo npm install --legacy-peer-deps

echo "Building react app"
sudo npm run-script build

cd ..
echo "Stopping nginx"
sudo systemctl stop nginx
echo "Starting nginx"
sudo systemctl start nginx


# Kill pm2 instead of just stopping if there are changes to .env
echo "Stopping pm2"
sudo pm2 stop dev
echo "Starting pm2"
sudo pm2 start /home/website-test/RIT-SE-Senior-Project/ecosystem.dev.config.js
