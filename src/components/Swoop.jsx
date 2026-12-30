import { useEffect, useRef, useState } from 'react';

// Wraps a section. When it scrolls into view, every child marked with
// data-swoop="left | right | up | down | pop" swoops into place.
// Stagger children with style={{ '--d': '0.2s' }}.
export default function Swoop({ as: Tag = 'section', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (shown) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown(true);
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag ref={ref} className={`swoop ${shown ? 'swoop-in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
