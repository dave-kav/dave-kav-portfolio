import React, { FC, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { links } from '@dave-kav/config';
import { fetchRSSFeed } from '../utils/rssFetcher';
import { formatDate, htmlToText, toIsoDate } from '../utils/text';
import { usePageMeta } from '../hooks/usePageMeta';
import { PAGE_META } from '../pageMeta';
import { BlogPost } from '../types/blog';
import ExternalLink from '../components/ExternalLink';
import '../styles/home.css';

type Status = 'loading' | 'ready' | 'error';

const BlogsPage: FC = () => {
  usePageMeta(PAGE_META['/blogs']);

  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    let cancelled = false;
    fetchRSSFeed(links.substackFeed)
      .then((response) => {
        if (cancelled) return;
        setBlogs(response.items);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="home">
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
          href={links.substackSubscribe}
          target="_blank"
          rel="noopener noreferrer"
          className="blogs__subscribe"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Subscribe on Substack
          <span className="visually-hidden"> (opens in a new tab)</span>
        </motion.a>
      </header>

      <section className="blogs__list" aria-label="Posts" aria-busy={status === 'loading'}>
        <div role="status" className={status === 'ready' ? 'visually-hidden' : 'blogs__loading'}>
          {status === 'loading' && 'Loading posts...'}
          {status === 'error' && (
            <>
              Couldn't load posts right now.{' '}
              <ExternalLink href={links.substack}>Read them on Substack</ExternalLink>.
            </>
          )}
        </div>
        {blogs.map((blog, index) => (
          <motion.article
            key={blog.guid || blog.link}
            className="blogs__post"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <time dateTime={toIsoDate(blog.pubDate)}>{formatDate(blog.pubDate)}</time>
            <h2>
              <ExternalLink href={blog.link}>{blog.title}</ExternalLink>
            </h2>
            <p className="blogs__excerpt">{htmlToText(blog.description)}</p>
            <a
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              className="blogs__read-more"
              aria-hidden="true"
              tabIndex={-1}
            >
              Read post &rarr;
            </a>
          </motion.article>
        ))}
      </section>

      <footer className="home__footer">
        <span>&copy; {new Date().getFullYear()} David Kavanagh</span>
        <span className="home__footer-hint">Press ⌘K for options</span>
      </footer>
    </main>
  );
};

export default BlogsPage;
