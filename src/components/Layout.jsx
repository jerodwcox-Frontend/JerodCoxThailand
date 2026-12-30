import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import useAutoSwoop from './useAutoSwoop';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    // Links like /updates#optout scroll to their own spot
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [location.pathname]);

  useAutoSwoop(location.pathname);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
