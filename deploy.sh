#!/bin/bash

set -euo pipefail

PROJECT_ID=alphabet-sound-board
IMAGE_NAME=us-central1-docker.pkg.dev/$PROJECT_ID/cloud-run-source-deploy/flask-app:latest
REGION=us-central1
SERVICE_NAME=flask-app

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null
then
  echo "gcloud is not installed. Please install Google Cloud SDK."
  exit 1
fi

# Enable required services (ignore errors if already enabled)
echo "Enabling required Google Cloud services..."
gcloud services enable run.googleapis.com 2>/dev/null || true

# Configure gcloud project
echo "Configuring gcloud project..."
gcloud config set project "$PROJECT_ID"
gcloud config set compute/region "$REGION"

# Function to retry a command with exponential backoff
retry() {
  cmd="$@"
  local max_attempts=5
  local delay=2

  for i in $(seq 1 $max_attempts); do
    echo "Attempting command: $cmd (attempt $i/$max_attempts)"
    eval "$cmd" && return 0
    if [[ $i -lt $max_attempts ]]; then
      echo "Command failed. Waiting $delay seconds before retrying..."
      sleep $delay
      delay=$((delay * 2))
    fi
  done

  echo "Command failed after $max_attempts attempts."
  return 1
}

# Build and push the Docker image and deploy in One Command
echo "Building and deploying Docker image using gcloud builds submit..."
if ! retry gcloud builds submit --tag "$IMAGE_NAME" --region "$REGION" --platform managed --allow-unauthenticated --min-instances=1  .;
then
  echo "Cloud Run deploy failed."
  exit 1
fi
