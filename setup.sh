#!/bin/bash

PROJECT_ID=alphabet-sound-board
IMAGE_NAME=us-central1-docker.pkg.dev/$PROJECT_ID/cloud-run-source-deploy/flask-app:latest
SERVICE_NAME=flask-app

echo "Set project:"
gcloud config set project $PROJECT_ID

echo "Enable required services:"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
