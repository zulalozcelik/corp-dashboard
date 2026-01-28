import { z } from 'zod';
const envSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1, 'App name is required'),
  NEXT_PUBLIC_API_URL: z.string().url('API URL must be a valid URL'),
});
const env = envSchema.parse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
export const config = {
  appName: env.NEXT_PUBLIC_APP_NAME,
  apiUrl: env.NEXT_PUBLIC_API_URL,
} as const;