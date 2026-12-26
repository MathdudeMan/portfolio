import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory
  const env = loadEnv(mode, process.cwd(), '');

  return {
    // Set the base URL from your env variable, defaulting to '/'
    base: import.meta.env.BASE_URL || '/',
  };
});