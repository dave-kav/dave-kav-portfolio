import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import BlogsPage from './BlogsPage';

const mockFetch = (body: unknown, ok = true) => {
  global.fetch = vi.fn(() =>
    ok
      ? Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) })
      : Promise.reject(new Error('offline'))
  ) as unknown as typeof fetch;
};

const renderBlogs = () =>
  render(
    <MemoryRouter>
      <BlogsPage />
    </MemoryRouter>
  );

describe('BlogsPage', () => {
  it('shows posts from writing.json as plain text', async () => {
    mockFetch({
      ok: true,
      fetchedAt: '2024-03-06T00:00:00.000Z',
      posts: [
        {
          id: '1',
          title: 'First post',
          link: 'https://example.com/1',
          pubDate: '2024-03-05T10:00:00.000Z',
          // Excerpts are plain text by the time they reach the page; markup must render as text.
          excerpt: 'Hello <img src=x onerror="alert(1)"> there',
        },
      ],
    });
    renderBlogs();

    expect(screen.getByRole('status')).toHaveTextContent('Loading posts...');
    const link = await screen.findByRole('link', { name: /^First post\s*\(opens in a new tab\)$/ });
    expect(link).toHaveAttribute('href', 'https://example.com/1');
    expect(global.fetch).toHaveBeenCalledWith('/writing.json', expect.anything());
    expect(screen.getByText(/Hello <img/)).toBeInTheDocument();
    expect(document.querySelector('.blogs__excerpt img')).toBeNull();
  });

  it('shows the error state when the build wrote no posts', async () => {
    mockFetch({ ok: false, fetchedAt: '2024-03-06T00:00:00.000Z', posts: [] });
    renderBlogs();

    expect(await screen.findByText(/Couldn't load posts/)).toBeInTheDocument();
  });

  it('tells the reader when posts cannot be loaded', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockFetch(null, false);
    renderBlogs();

    expect(await screen.findByText(/Couldn't load posts/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read them on Substack/ })).toBeInTheDocument();
  });
});
