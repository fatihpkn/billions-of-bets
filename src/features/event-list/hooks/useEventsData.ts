import { useEffect, useState } from "react";
import { loadEventData } from "@/shared/api/events/loadEvents";
import type { EventItem } from "@/entities/events/model";

export function useEventsData() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<EventItem[]>([]);

  const loadData = async () => {
    setLoading(true);

    try {
      const data = await loadEventData();
      setData(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    loading,
    data,
  };
}
