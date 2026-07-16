#!/bin/bash
set -e
cd /root/task

echo "Starting docker-compose services..."
docker-compose up -d

# Wait for MongoDB to be healthy
echo "Waiting for MongoDB to be ready..."
RETRIES=15
while ! docker exec mongodb mongosh --username reviewUser --password reviewPass --authenticationDatabase admin --eval 'db.runCommand({ ping: 1 })' reviews_db >/dev/null 2>&1; do
  echo "MongoDB not ready, retrying..."
  RETRIES=$((RETRIES-1))
  if [ $RETRIES -le 0 ]; then
    echo "MongoDB failed to connect after multiple attempts."
    exit 1
  fi
  sleep 3
done

echo "MongoDB is ready. Checking Node.js API..."
RETRIES=10
while ! curl -s http://localhost:3000/healthz | grep 'ok' >/dev/null 2>&1; do
  echo "API not responding, retrying..."
  RETRIES=$((RETRIES-1))
  if [ $RETRIES -le 0 ]; then
    echo "API failed to respond after multiple attempts."
    exit 1
  fi
  sleep 3
done

echo "API and MongoDB containers are up and healthy!"
echo "Application is now ready for optimization task."
