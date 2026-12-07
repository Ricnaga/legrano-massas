import { MenuProvider } from '@application/menu';
import {
  act,
  fireEvent,
  type RenderResult,
  render,
  renderHook,
  screen,
  waitFor,
} from '@testing-library/react';
import testingUserEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';

const renderWithProviders = (ui: ReactElement): RenderResult =>
  render(ui, {
    wrapper: ({ children }) => (
      <MenuProvider>
        <MemoryRouter>{children}</MemoryRouter>
      </MenuProvider>
    ),
  });

const userEvent = testingUserEvent.setup();

export { act, fireEvent, renderHook, renderWithProviders, screen, userEvent, waitFor };
