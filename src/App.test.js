import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SiteCrafterz portfolio landing page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /digital products that make small brands/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /start a project/i })).toBeInTheDocument();
});
