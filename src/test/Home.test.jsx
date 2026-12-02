
/* eslint-env jest */

import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../Context/AuthContext.jsx';
import { Home } from '../page/Home';

jest.mock('../composition/container', () => ({
  container: {
    authService: {
      isConfigured: false,
      subscribe: jest.fn(() => () => {}),
      signOut: jest.fn(),
    },
    localStorageLessonProgressRepository: {},
    firestoreLessonProgressRepository: {},
    getLearningPath: {
      execute: jest.fn(() => ({
        totalLessons: 13,
        getProgress: jest.fn(() => ({ completed: 0, total: 13, percentage: 0 })),
      })),
    },
  },
}));

const renderHome = () =>
  render(
    <AuthProvider>
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    </AuthProvider>
  );

test('renders Fisic Web title', () => {
  renderHome();
  const titleElement = screen.getByText(/Fisic Web/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders Aprende Física button', () => {
  renderHome();
  const buttonElement = screen.getByText(/Aprende Física/i);
  expect(buttonElement).toBeInTheDocument();
});
