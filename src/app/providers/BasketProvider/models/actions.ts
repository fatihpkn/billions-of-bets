import { EventItem } from "@/entities/events/model";
import { BasketStoreItem } from "./state";

export type BasketReducerActions = { type: "ADD_ITEM"; payload: BasketStoreItem } | { type: "CLEAR" } | { type: "REMOVE_ITEM"; payload: EventItem };
