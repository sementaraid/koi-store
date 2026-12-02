import { createClient, InferClient } from '@mercurjs/client';
import type { Routes } from '@acme/api/_generated';

const MEDUSA_BACKEND_URL = process.env.BACKEND_INTERNAL_URL || 'http://localhost:9000';

export const sdk: InferClient<Routes> = createClient({
  baseUrl: MEDUSA_BACKEND_URL,
  fetchOptions: {
    headers: {
      'x-publishable-api-key': process.env.PUBLISHABLE_KEY as string,
    },
  },
});
