# CHANGELOG

## [Unreleased] - 2025-07-26

-   Fixed issue with root package.json name containing spaces, causing errors during dependency installation.
-   Created .env file to store the Gemini API key.
-   Generated basic Dockerfile and docker-compose.yml files.
-   Created deploy.sh script to build and run the Docker containers.
-   Updated README.md with setup and deployment instructions.

## [1.0.17] - 2024-09-12

### Added

- Added placeholder UI for the user dashboard (`packages/frontend/editor-ui/src/views/Dashboard.vue`) to display a list of workflows.

## [1.0.16] - 2024-09-12

### Added

- Added the nlp input component on `packages/frontend/editor-ui/src/views/WorkflowOnboardingView.vue`.

## [1.0.15] - 2024-09-12

### Changed

- Added a basic implementation of the NLPInput component, with a placeholder API call.

## [1.0.14] - 2024-09-12

### Added

- Added a new service `packages/cli/src/services/ai.service.ts` to parse queries via gemini.
- Added a new endpoint `packages/cli/src/routes/genkit.ts` to expose the AI functionality.
- Updated base server `packages/cli/src/Server.ts` to include the new route.

## [1.0.11] - 2024-09-12

### Changed

- Removed telemetry calls by modifying `packages/cli/src/telemetry/index.ts`.
 - Added a placeholder for the `Powered by ORYNX AI` footer.

## [1.0.9] - 2024-09-12

### Changed

- Disabled telemetry calls by modifying `packages/cli/src/telemetry/index.ts`.
    - Commented out `init` method.
    - Commented out `trackWorkflowExecution` method.
    - Commented out rudderStack flush call in `stopTracking` method.
 - Added a placeholder section for Gemini AI integration, which is not implemented due to tool limitations. 

## [1.0.8] - 2024-09-12

### Changed

 - Modified the Logo component to use the ORYNX logo, temporarily pointing to a hardcoded image path `/home/user/n8n/WhatsApp Image 2025-07-26 at 09.54.22_ad27ac1b.jpg` in the LogoIcon component.

## [1.0.7] - 2024-09-12

### Changed

- Disabled license checks and external activation calls by modifying `packages/cli/src/license.ts`.
    - Commented out LicenseManager initialization.
    - Commented out `activate`, `reload`, `renew`, and `clear` functions.
    - Modified the `isLicensed` function to always return `true`.

## [1.0.5] - 2024-09-12

### Changed

- Updated favicon path in `packages/frontend/editor-ui/index.html` to point to the ORYNX logo.

## [1.0.4] - 2024-09-12

### Changed

- Replaced all occurrences of "n8n" with "ORYNX AI LABS" across the entire project (excluding node_modules).

## [1.0.3] - 2024-09-12

### Changed

- Updated primary color to `#00BFFF` and version card background color to `#0C1A24` in `packages/frontend/editor-ui/src/n8n-theme-variables.scss`.

## [1.0.2] - 2024-09-12

### Changed

- Replaced "n8n-app" id with "orynx-ai-labs-app" in `packages/frontend/editor-ui/src/App.vue`.

## [1.0.1] - 2024-09-12

### Changed

- Replaced "n8n.io" with "ORYNX AI LABS" in the title of `packages/frontend/editor-ui/index.html`.

## [1.0.0] - 2024-09-12

### Added

- Initial project setup for "ORYNX AI LABS" rebranding and customization of n8n.
- Began branding efforts: replacing "n8n" references with "ORYNX AI LABS".
