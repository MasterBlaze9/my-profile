import { Suspense, useEffect, useRef, useState } from "react";

// Mounts the wrapped (lazy) canvas once its placeholder nears the viewport.
const withLazyCanvas = (LazyComponent, { className = "w-full h-full", rootMargin = "200px" } = {}) => {
  const LazyCanvas = (props) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const node = ref.current;
      if (!node || visible) return undefined;
      if (typeof IntersectionObserver === "undefined") {
        setVisible(true);
        return undefined;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { rootMargin }
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, [visible]);

    return (
      <div ref={ref} className={className}>
        {visible && (
          <Suspense fallback={null}>
            <LazyComponent {...props} />
          </Suspense>
        )}
      </div>
    );
  };

  return LazyCanvas;
};

export default withLazyCanvas;
