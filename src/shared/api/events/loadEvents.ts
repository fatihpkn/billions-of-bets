import { EventItem } from "@/entities/events/model";

export const loadEventData = async () => {
  return import("../../../entities/events/data-20262622110.json").then((data) => data.default) as Promise<EventItem[]>;
};
