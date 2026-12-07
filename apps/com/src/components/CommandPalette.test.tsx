import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import CommandPalette, { rankCommands } from './CommandPalette';

const renderPalette = () =>
  render(
    <MemoryRouter>
      <button>before</button>
      <CommandPalette />
    </MemoryRouter>
  );

beforeEach(() => localStorage.clear());

describe('CommandPalette', () => {
  it('opens as a labelled modal dialog with Ctrl+K and focuses the search box', async () => {
    renderPalette();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });

    const dialog = await screen.findByRole('dialog', { name: 'Command menu' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('combobox', { name: 'Search actions' })).toHaveFocus();
    expect(screen.getAllByRole('option')).toHaveLength(6);
  });

  it('filters actions and tracks the highlighted option for screen readers', async () => {
    renderPalette();
    fireEvent.keyDown(document, { key: 'k', metaKey: true });
    const input = await screen.findByRole('combobox');

    await userEvent.type(input, 'git');
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent('View GitHub');
    expect(options[0]).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', options[0].id);
  });

  it('closes on Escape and returns focus to where it was', async () => {
    renderPalette();
    const before = screen.getByRole('button', { name: 'before' });
    before.focus();

    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    await screen.findByRole('dialog');
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(before).toHaveFocus();
  });

  it('can be opened from the mobile button', async () => {
    renderPalette();
    await userEvent.click(screen.getByRole('button', { name: 'Open command menu' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
  });
});

describe('rankCommands', () => {
  const cmd = (id: string) => ({ id, label: id, icon: '', action: () => {} });
  const all = [cmd('a'), cmd('b'), cmd('c')];

  it('puts recently used commands first', () => {
    expect(rankCommands(all, '', ['c', 'a']).map((c) => c.id)).toEqual(['c', 'a', 'b']);
  });

  it('filters case-insensitively', () => {
    expect(rankCommands(all, ' B ', []).map((c) => c.id)).toEqual(['b']);
  });
});
