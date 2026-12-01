
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Home } from '../page/Home';

test('renders Fisic Web title', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  const titleElement = screen.getByText(/Fisic Web/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders Aprende Física button', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  const buttonElement = screen.getByText(/Aprende Física/i);
  expect(buttonElement).toBeInTheDocument();
});
