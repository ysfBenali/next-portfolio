'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import Header from '../Header';
import Footer from '../Footer';

const noopSubscribe = () => () => {};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  // false on the server and while hydrating, true afterwards
  const hasMounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [open]);

  if (!hasMounted) {
    return null;
  }

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header open={open} onOpen={setOpen} />
        {children}
        <Footer />
      </div>
    </>
  );
};

export default Layout;
