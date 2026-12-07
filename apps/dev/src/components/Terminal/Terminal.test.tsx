import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { experiences, links } from '@dave-kav/config';
import { Terminal } from './Terminal';

const run = async (command: string) => {
  const input = screen.getByRole('textbox');
  await userEvent.type(input, `${command}{Enter}`);
};

const output = () => within(screen.getByRole('log', { name: 'Terminal output' }));

describe('Terminal', () => {
  it('has a labelled, focused command input', async () => {
    render(<Terminal />);
    const input = screen.getByRole('textbox', { name: /type a command/i });
    expect(input).toHaveFocus();
  });

  it('gives the close button an accessible name', async () => {
    render(<Terminal />);
    expect(screen.getByRole('link', { name: /close terminal/i })).toHaveAttribute('href', links.site);
  });

  it('greets visitors with clickable starter commands', async () => {
    render(<Terminal />);
    const welcome = screen.getByRole('region', { name: 'Welcome' });
    await userEvent.click(within(welcome).getByRole('button', { name: 'whoami' }));
    expect(output().getByText(/whoami/)).toBeInTheDocument();
  });

  it('hides the welcome after clear', async () => {
    render(<Terminal />);
    await run('clear');
    expect(screen.queryByRole('region', { name: 'Welcome' })).not.toBeInTheDocument();
  });

  it('runs help', async () => {
    render(<Terminal />);
    await run('help');
    expect(output().getByText(/Available commands:/)).toBeInTheDocument();
  });

  it('reports unknown commands', async () => {
    render(<Terminal />);
    await run('frobnicate');
    expect(output().getByText(/frobnicate: command not found/)).toBeInTheDocument();
  });

  it('navigates into a directory and reads a file built from shared config', async () => {
    render(<Terminal />);
    await run('cd experience');
    expect(screen.getByRole('textbox', { name: /^~\/experience \$/ })).toBeInTheDocument();

    const first = `1_${experiences[0].company.toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
    await run(`cat ${first}`);
    expect(screen.getByRole('log')).toHaveTextContent(experiences[0].role);
  });

  it('shows contact details from the shared links', async () => {
    render(<Terminal />);
    await run('contact');
    expect(screen.getByRole('log')).toHaveTextContent(links.email);
  });

  it('recalls previous commands with the up arrow', async () => {
    render(<Terminal />);
    await run('whoami');
    const input = screen.getByRole('textbox');
    await userEvent.type(input, '{ArrowUp}');
    expect(input).toHaveValue('whoami');
  });

  it('clears the screen', async () => {
    render(<Terminal />);
    await run('whoami');
    await run('clear');
    expect(screen.getByRole('log')).toBeEmptyDOMElement();
  });
});
