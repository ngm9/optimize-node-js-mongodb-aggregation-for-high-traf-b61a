#!/bin/bash
set -e

echo "Stopping containers..."
docker-compose -f /root/task/docker-compose.yml down --volumes --remove-orphans || true

echo "Removing Review API and MongoDB images..."
docker rmi -f $(docker images -q | grep -E 'review-aggregation-optimizer|mongo' || true) || true

echo "Pruning Docker system..."
docker system prune -a --volumes -f

echo "Deleting task directory and cached dependencies..."
rm -rf /root/task || true
if [ -d /root/task/mongodb-data ]; then
  rm -rf /root/task/mongodb-data
fi
if [ -d /root/task/node_modules ]; then
  rm -rf /root/task/node_modules
fi
if [ -d /root/task/.npm ]; then
  rm -rf /root/task/.npm
fi
if [ -d /root/task/.node-gyp ]; then
  rm -rf /root/task/.node-gyp
fi
echo "Cleanup completed successfully! Droplet is now clean."
