import { configureGenkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

export default configureGenkit({
  plugins: [
    googleAI({
      apiKey: 'AIzaSyDpKCgNdoajkVMGn-_7DnPJPZTvbSjMnM0',
    }),
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
