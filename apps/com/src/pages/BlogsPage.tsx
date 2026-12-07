import React, { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchWritingFeed } from '../utils/writingFeed';
import { usePageMeta } from '../hooks/usePageMeta';
import { PAGE_META } from '../pageMeta';
import { WritingPost } from '../types/blog';
import '../styles/home.css';

const SUBSTACK_URL = 'https://davekav.substack.com';

type LoadState = 'loading' | 'ready' | 'error';

const BlogsPage: FC = () => {
  usePageMeta(PAGE_META['/blogs']);

  const [blogs, setBlogs] = useState<WritingPost[]>([]);
  const [state, setState] = useState<LoadState>('loading');

  useEffect(() => {
    const controller = new AbortController();
    fetchWritingFeed(controller.signal)
      .then((feed) => {
        setBlogs(feed.posts);
        setState('ready');
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error('Error loading blog posts:', error);
        setState('error');
      });
    return () => controller.abort();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <main className="home">
      {/* Header */}
      <header className="blogs__header">
        <Link to="/" className="blogs__back">&larr; Back</Link>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Writing
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Thoughts on software engineering, distributed systems, and building things.
        </motion.p>
        <motion.a
          href={`${SUBSTACK_URL}/subscribe`}
          target="_blank"
          rel="noopener noreferrer"
          className="blogs__subscribe"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Subscribe on Substack
        </motion.a>
      </header>

      {/* Posts */}
      <section className="blogs__list" aria-busy={state === 'loading'}>
        {state === 'loading' && (
          <div className="blogs__loading" role="status">Loading posts...</div>
        )}
        {state === 'error' && (
          <div className="blogs__error" role="alert">
            <p>Posts couldn&rsquo;t be loaded right now.</p>
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
              Read them on Substack &rarr;
            </a>
          </div>
        )}
        {state === 'ready' && (
          blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              className="blogs__post"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {blog.pubDate && <time dateTime={blog.pubDate}>{formatDate(blog.pubDate)}</time>}
              <h2>
                <a href={blog.link} target="_blank" rel="noopener noreferrer">
                  {blog.title}
                </a>
              </h2>
              {blog.excerpt && <p className="blogs__excerpt">{blog.excerpt}</p>}
              <a
                href={blog.link}
                target="_blank"
                rel="noopener noreferrer"
                className="blogs__read-more"
              >
                Read post &rarr;
              </a>
            </motion.article>
          ))
        )}
      </section>

      {/* Footer */}
      <footer className="home__footer">
        <span>&copy; {new Date().getFullYear()} David Kavanagh</span>
        <span className="home__footer-hint">Press ⌘K for options</span>
      </footer>
    </main>
  );
};

export default BlogsPage;
