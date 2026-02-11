import { useRef, useState, useEffect } from "react";

interface UseVirtualListProps<T> {
  items: T[];
  itemHeight: number; // Tahmini yükseklik piksel cinsinden
  initialSearchQuery?: string;
  overload?: number;
  containerRef?: HTMLDivElement | null;
}

export function useVirtualList<T>({ items, itemHeight, overload = 0, initialSearchQuery = "", containerRef }: UseVirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);

  const itemCount = items.length;
  const viewportHeight = containerRef?.clientHeight ?? itemHeight * Math.max(1, overload || 1);
  const start = Math.max(0, Math.floor(scrollTop / itemHeight));
  const end = Math.min(start + Math.ceil(viewportHeight / itemHeight) + 1, itemCount);

  const virtualItems = items.slice(start, end + (overload || 0)).map((item, i) => ({ item, originalIndex: start + i }));
  const totalHeight = itemCount * itemHeight;

  useEffect(() => {
    if (!containerRef) {
      return;
    }

    const handleScroll = () => {
      setScrollTop(containerRef.scrollTop);
    };

    // Ensure we have the initial scroll position so the first render is populated
    setScrollTop(containerRef.scrollTop);
    containerRef.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      containerRef.removeEventListener("scroll", handleScroll);
    };
  }, [itemCount, itemHeight, overload, containerRef]);

  const scrollToIndex = (index: number) => {
    if (containerRef && index >= 0 && index < itemCount) {
      containerRef.scrollTop = index * itemHeight;
    }
  };

  return {
    virtualItems,
    totalHeight,
    scrollToIndex,
    containerRef,
    searchQuery,
    setSearchQuery,
  };
}
