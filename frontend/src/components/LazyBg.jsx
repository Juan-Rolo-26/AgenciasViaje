import { useEffect, useRef, useState } from "react";

/**
 * Renders a div whose CSS backgroundImage is only applied once the element
 * approaches the viewport, avoiding eager downloads of off-screen card images.
 */
export default function LazyBg({ imageUrl, className = "", style = {}, children, ...rest }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLoaded(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loaded]);

  const mergedStyle =
    loaded && imageUrl
      ? { ...style, backgroundImage: `url("${imageUrl}")` }
      : style;

  return (
    <div ref={ref} className={className} style={mergedStyle} {...rest}>
      {children}
    </div>
  );
}
