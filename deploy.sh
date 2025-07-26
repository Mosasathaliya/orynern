#!/bin/bash

set -euo pipefail

PROJECT_ID=alphabet-sound-board
IMAGE_NAME=us-central1-docker.pkg.dev/$PROJECT_ID/cloud-run-source-deploy/orynx-ai-labs:latest
REGION=us-central1
SERVICE_NAME=orynx-ai-labs-app
export PATH=$PATH:/home/user/.npm-global/bin
# Check if gcloud is installed
if ! command -v gcloud &> /dev/null
then
  echo "gcloud is not installed. Please install Google Cloud SDK."
  exit 1
fi

# Enable required services (ignore errors if already enabled)
echo "Enabling required Google Cloud services..."
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com 2>/dev/null || true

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

  echo "Command failed after $max_attempts."
  return 1
}

# Install pnpm locally if it's not already available
if ! command -v pnpm &> /dev/null; then
  echo "Installing pnpm locally..."
  npm install -g pnpm
  export PATH="$PATH:/home/user/.local/bin"
fi

# Find pnpm path
#PNPM_PATH=$(find . -name pnpm -path "*/hosting/node_modules/*")
# Install dependencies using pnpm
echo "Installing dependencies using pnpm..."
pnpm install

# Build and push the Docker image using gcloud builds submit
echo "Building and pushing Docker image using gcloud builds submit..."
if ! retry gcloud builds submit --config cloudbuild.yaml  .;
then
  echo "Cloud Run deploy failed."
  exit 1
fi

# Deploy to Cloud Run
echo "Deploying the app to Cloud Run..."
if ! retry gcloud run deploy $SERVICE_NAME --image $IMAGE_NAME --platform managed --region $REGION --allow-unauthenticated --min-instances=1;
then
  echo "Cloud Run deploy failed."
  exit 1
fi
