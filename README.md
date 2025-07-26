# Placeholder README.md
# Explain how to set up and run the ORYNX AI LABS application

## Setup

1.  Clone the repository
2.  Install pnpm if you don't have it already: `npm install -g pnpm`
3.  Run `pnpm install` to install dependencies
4.  Create a `.env` file in the root directory and add your Gemini API key:
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```

## Deployment

1.  Make the `deploy.sh` script executable: `chmod +x deploy.sh`
2.  Run the deploy script: `./deploy.sh`

This will build and start the application in a Docker container.
