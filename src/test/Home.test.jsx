
/* eslint-env jest */

import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../Context/AuthContext.jsx';
import { Home } from '../page/Home';
import { container } from '../composition/container';
import { LessonProgress } from '../domain/lesson/LessonProgress.js';

jest.mock('../composition/container', () => ({
  container: {
    authService: {
      isConfigured: false,
      subscribe: jest.fn(() => () => {}),
      signOut: jest.fn(),
    },
    // Repositorios completos: useProgress llama a list() y, si faltara,
    // el catch del hook tragaría el error y renderizaría 0/13 sin que
    // ningún test lo notara (falso positivo).
    localStorageLessonProgressRepository: { list: jest.fn() },
    firestoreLessonProgressRepository: { list: jest.fn() },
    getLearningPath: {
      // La ruta real de producción (singleton), no un mock parcial sin
      // orderedLessons/getNextLessonId.
      execute: jest.fn(() => {
        const { learningPath } = jest.requireActual('../domain/learningPath/index.js');
        return learningPath;
      }),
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

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  container.localStorageLessonProgressRepository.list.mockResolvedValue([]);
  container.firestoreLessonProgressRepository.list.mockResolvedValue([]);
});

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

test('muestra 0/13 lecciones y no ofrece continuar sin progreso guardado', async () => {
  renderHome();

  expect(await screen.findByText('0/13 lecciones')).toBeInTheDocument();
  expect(screen.queryByText('Continúa donde ibas')).not.toBeInTheDocument();

  // El progreso pasó de verdad por el repositorio (no por el catch del hook).
  expect(container.localStorageLessonProgressRepository.list).toHaveBeenCalled();
  expect(container.getLearningPath.execute).toHaveBeenCalled();

  // La ruta que usó Home es la real: 13 lecciones en orden.
  const usedPath = container.getLearningPath.execute.mock.results[0].value;
  expect(usedPath.orderedLessons).toHaveLength(13);
  expect(usedPath.orderedLessons[0]).toBe('cinematica');
  expect(usedPath.orderedLessons[12]).toBe('tecnologia');
  expect(usedPath.getNextLessonId('cinematica')).toBe('dinamica');
  expect(usedPath.getNextLessonId('tecnologia')).toBe(null);
});

test('muestra el progreso real y la última lección visitada', async () => {
  container.localStorageLessonProgressRepository.list.mockResolvedValue([
    new LessonProgress({
      lessonId: 'cinematica',
      completed: true,
      lastVisitedAt: '2026-01-01T00:00:00.000Z',
    }),
    new LessonProgress({
      lessonId: 'dinamica',
      completed: false,
      lastVisitedAt: '2026-01-02T00:00:00.000Z',
    }),
  ]);

  renderHome();

  expect(await screen.findByText('1/13 lecciones')).toBeInTheDocument();
  expect(screen.getByText('Continúa donde ibas')).toBeInTheDocument();
  expect(screen.getByText('Dinámica')).toBeInTheDocument();
  expect(screen.getByText('Retomar lección')).toBeInTheDocument();
});
