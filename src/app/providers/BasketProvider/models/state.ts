import { EventItem } from "@/entities/events/model";

export interface BasketStoreItem {
  eventItem: EventItem;
  value: string;
  path: string;
}

export interface BasketStoreActions {
  addItem: (item: EventItem, value: string, path: string) => void;
  removeItem: (item: EventItem) => void;
  clear: () => void;
}

export interface BasketStoreState {
  items: BasketStoreItem[];
  total?: string;
}
