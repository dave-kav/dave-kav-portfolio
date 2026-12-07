import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import BlogsPage from './BlogsPage';

const mockFetch = (body: unknown, ok = true) => {
  global.fetch = vi.fn(() =>
    ok ? Promise.resolve({ json: () => Promise.resolve(body) }) : Promise.reject(new Error('offline'))
  ) as unknown as typeof fetch;
};

const renderBlogs = () =>
  render(
    <MemoryRouter>
      <BlogsPage />
    </MemoryRouter>
  );

describe('BlogsPage', () => {
  it('shows posts with excerpts as plain text', async () => {
    mockFetch({
      status: 'ok',
      feed: {},
      items: [
        {
          guid: '1',
          title: 'First post',
          link: 'https://example.com/1',
          description: '<p>Hello <img src=x onerror="alert(1)">there</p>',
          content: '',
          pubDate: '2024-03-05 10:00:00',
          author: 'Dave',
        },
      ],
    });
    renderBlogs();

    expect(screen.getByRole('status')).toHaveTextContent('Loading posts...');
    const link = await screen.findByRole('link', { name: /^First post\s*\(opens in a new tab\)$/ });
    expect(link).toHaveAttribute('href', 'https://example.com/1');
    expect(screen.getByText('Hello there')).toBeInTheDocument();
    expect(document.querySelector('.blogs__excerpt img')).toBeNull();
  });

  it('tells the reader when posts cannot be loaded', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockFetch(null, false);
    renderBlogs();

    expect(await screen.findByText(/Couldn't load posts/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read them on Substack/ })).toBeInTheDocument();
  });
});
