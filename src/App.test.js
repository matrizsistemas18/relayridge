// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders relayridge title', () => {
    render(<App />);
    const titleElement = screen.getByText(/relayridge/i);
    expect(titleElement).toBeInTheDocument();
});
