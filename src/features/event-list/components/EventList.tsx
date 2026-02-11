import React, { useCallback, useState } from "react";
import { EventItem } from "./EventItem";
import { useVirtualList } from "@/features/event-list/hooks/useVirtualList";
import { useEventsData } from "@/features/event-list/hooks/useEventsData";
import { useBasket } from "@/app/providers/BasketProvider";

interface EventListProps {}

const EventList: React.FC<EventListProps> = () => {
  const itemHeight = 80;

  const { data, loading } = useEventsData();

  const [containerRef, setContainerRef] = useState<HTMLDivElement | null>(null);

  const { virtualItems, totalHeight, scrollToIndex } = useVirtualList({
    items: data,
    itemHeight,
    overload: 10,
    containerRef,
  });

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div ref={setContainerRef} style={{ height: "100vh", overflow: "auto" }}>
        <div style={{ height: `${totalHeight}px`, position: "relative" }}>
          {virtualItems.map(({ item, originalIndex }) => (
            <div
              key={`${item.N}-${item.NID}-${originalIndex}`}
              style={{
                position: "absolute",
                top: `${originalIndex * itemHeight}px`,
                width: "100%",
                height: `${itemHeight}px`,
              }}
            >
              <table className="w-full table-fixed">
                <tbody>
                  <EventItem
                    key={`${item.NID}-${item.N}-${item.D}-${item.T}`}
                    item={item}
                  />
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => scrollToIndex(10)}>Index 10'a Git</button>
    </div>
  );
};

export default EventList;
