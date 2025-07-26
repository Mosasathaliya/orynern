import { defineConfig, mergeConfig } from 'vite';
import { vitestConfig } from '@ORYNX AI LABS/vitest-config/frontend';

export default mergeConfig(defineConfig({}), vitestConfig);
