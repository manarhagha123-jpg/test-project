import { render, screen } from '@testing-library/react';
import App from './App';

test('renders pomodoro timer', () => {
  render(<App />);
  const title = screen.getByText(/pomodoro timer/i);
  expect(title).toBeInTheDocument();
});
