import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { experiences, links } from '@dave-kav/config';
import { Terminal } from './Terminal';

const run = (command: string) => {
  const input = screen.getByRole('textbox');
  userEvent.type(input, `${command}{enter}`);
};

const output = () => within(screen.getByRole('log', { name: 'Terminal output' }));

describe('Terminal', () => {
  it('has a labelled, focused command input', () => {
    render(<Terminal />);
    const input = screen.getByRole('textbox', { name: /type a command/i });
    expect(input).toHaveFocus();
  });

  it('gives the close button an accessible name', () => {
    render(<Terminal />);
    expect(screen.getByRole('link', { name: /close terminal/i })).toHaveAttribute('href', links.site);
  });

  it('runs help', () => {
    render(<Terminal />);
    run('help');
    expect(output().getByText(/Available commands:/)).toBeInTheDocument();
  });

  it('reports unknown commands', () => {
    render(<Terminal />);
    run('frobnicate');
    expect(output().getByText(/frobnicate: command not found/)).toBeInTheDocument();
  });

  it('navigates into a directory and reads a file built from shared config', () => {
    render(<Terminal />);
    run('cd experience');
    expect(screen.getByRole('textbox', { name: /^~\/experience \$/ })).toBeInTheDocument();

    const first = `1_${experiences[0].company.toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
    run(`cat ${first}`);
    expect(screen.getByRole('log')).toHaveTextContent(experiences[0].role);
  });

  it('shows contact details from the shared links', () => {
    render(<Terminal />);
    run('contact');
    expect(screen.getByRole('log')).toHaveTextContent(links.email);
  });

  it('recalls previous commands with the up arrow', () => {
    render(<Terminal />);
    run('whoami');
    const input = screen.getByRole('textbox');
    userEvent.type(input, '{arrowup}');
    expect(input).toHaveValue('whoami');
  });

  it('clears the screen', () => {
    render(<Terminal />);
    run('whoami');
    run('clear');
    expect(screen.getByRole('log')).toBeEmptyDOMElement();
  });
});
