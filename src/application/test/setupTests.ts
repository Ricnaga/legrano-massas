import { STORAGE_KEY } from '@application/config';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
  localStorage.removeItem(STORAGE_KEY);
});
