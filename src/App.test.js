import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import App from './App';
import { AGENT } from './content';

jest.mock('@emailjs/browser', () => ({ __esModule: true, default: { send: jest.fn() } }));

// Stands in for the DOM that Nexora's widget.js adds to the page.
const mountWidget = () => {
  const host = document.createElement('div');
  host.dataset.fakeWidget = '';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<div class="panel"><form><textarea></textarea></form></div><button class="launcher"></button>';
  root.querySelector('.launcher').onclick = () => root.querySelector('.panel').classList.toggle('open');
  root.querySelector('form').requestSubmit = jest.fn();
  document.body.appendChild(host);
  return root;
};

beforeEach(() => emailjs.send.mockReset());
afterEach(() => {
  document.querySelectorAll('[data-fake-widget], #nexora-widget').forEach((el) => el.remove());
});

test('switches between quick answers', () => {
  render(<App />);
  expect(screen.getByText(/password manager with its own backend/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Where do you work?' }));
  expect(screen.getByText(/full-time since September 2024/)).toBeInTheDocument();
});

test('loads the Nexora agent, and points to the form until it is ready', () => {
  render(<App />);
  expect(document.getElementById('nexora-widget').dataset.agentId).toBe(AGENT.id);
  expect(screen.getByRole('link', { name: 'Send me a message' })).toBeInTheDocument();
});

test('passes a typed question to the agent', async () => {
  render(<App />);
  const widget = mountWidget();
  fireEvent.change(await screen.findByLabelText(/Ask my AI agent/), { target: { value: 'Do you know Python?' } });
  fireEvent.click(screen.getByRole('button', { name: 'Ask' }));
  expect(widget.querySelector('.panel')).toHaveClass('open');
  expect(widget.querySelector('textarea').value).toBe('Do you know Python?');
  expect(widget.querySelector('form').requestSubmit).toHaveBeenCalled();
});

test('sends the contact form, and keeps the message if sending fails', async () => {
  render(<App />);
  const fill = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fill('Name', 'Asha');
  fill('Email', 'asha@example.com');
  fill('Subject', 'Role');
  fill('Message', 'Hello');

  emailjs.send.mockRejectedValueOnce(new Error('offline'));
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  expect(screen.getByLabelText('Message')).toHaveValue('Hello');

  emailjs.send.mockResolvedValueOnce({});
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
  await waitFor(() => expect(screen.getByText('Message sent')).toBeInTheDocument());
  expect(emailjs.send.mock.calls[1][2]).toMatchObject({ from_name: 'Asha', from_email: 'asha@example.com', message: 'Hello' });
});
