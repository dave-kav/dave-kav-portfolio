import React, { ReactNode } from 'react';
import { m } from 'framer-motion';

/** Cross-fade used for every route transition. */
const PageFade = ({ children }: { children: ReactNode }) => (
  <m.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </m.div>
);

export default PageFade;
