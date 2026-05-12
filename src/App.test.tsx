import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord pointage BTP', () => {
  render(<App />);
  expect(screen.getAllByText(/Pointage Pro BTP/i).length).toBeGreaterThanOrEqual(1);
});
