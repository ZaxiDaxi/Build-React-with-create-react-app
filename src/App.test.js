import { render, screen } from '@testing-library/react';
import App from './App';

test('renders receipt heading', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /sunrise cafe/i });
  expect(headingElement).toBeInTheDocument();
});
