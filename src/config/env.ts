import { existsSync } from 'node:fs';

// Loads .env into process.env when the file exists. In production the
// variables come from the environment itself, so the file is optional.
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. See .env.example.`);
  }
  return value;
}
