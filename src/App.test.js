import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

// CRA's Jest resolver predates the package exports used by react-router-dom.
jest.mock('react-router-dom', () => require('react-router'), { virtual: true });

test('the walkthrough pauses, resumes, stops on the last step and replays', () => {
  jest.useFakeTimers();
  try {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    const press = (name) =>
      fireEvent.click(screen.getByRole('button', { name }));
    const tick = () => act(() => jest.advanceTimersByTime(4400));
    press(/Play walkthrough/);
    tick();
    press(/Pause/);
    tick();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Choose what to shield',
    );
    press(/Continue/);
    tick();
    tick();
    tick();
    expect(screen.getByRole('status')).toHaveTextContent('Return to focus');
    press(/Replay/);
    expect(screen.getByRole('status')).toHaveTextContent('Set your routine');
    press('Previous step');
    expect(screen.getByRole('status')).toHaveTextContent('Return to focus');
  } finally {
    jest.useRealTimers();
  }
});
