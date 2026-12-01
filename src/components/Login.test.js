import { fireEvent, render, screen } from '@testing-library/react';
import Login from './Login';

test('sign-in validation works without a name input and does not log credentials', () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  try {
    render(<Login />);
    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'demo@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Demo123!' } });
    fireEvent.submit(screen.getByRole('form', { name: 'Sign-in preview' }));
    expect(screen.getByRole('status')).toHaveTextContent('not connected to an account service');
    expect(log).not.toHaveBeenCalled();
  } finally {
    log.mockRestore();
  }
});

test('signup validates a visible name and clears feedback when switching modes', () => {
  render(<Login />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to sign-up' }));
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'demo@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Demo123!' } });
  fireEvent.submit(screen.getByRole('form', { name: 'Sign-up preview' }));
  expect(screen.getByRole('alert')).toHaveTextContent('name');
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Demo User' } });
  fireEvent.submit(screen.getByRole('form', { name: 'Sign-up preview' }));
  expect(screen.getByRole('status')).toHaveTextContent('Input looks valid');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to sign-in' }));
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
