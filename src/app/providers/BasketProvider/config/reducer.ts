import type { EventItem } from "@/entities/events/model";
import { useCallback, useReducer } from "react";
import { BasketStoreItem, BasketStoreState } from "../models/state";
import { BasketReducerActions } from "../models/actions";

type HandlerMap = {
  [Type in BasketReducerActions["type"]]: (state: BasketStoreState, action: Extract<BasketReducerActions, { type: Type }>) => BasketStoreState;
};

const calculateTotal = (items: BasketStoreItem[]) =>
  items.length
    ? items
        .reduce((acc, item) => {
          return acc * parseFloat(item.value);
        }, 1)
        .toFixed(2)
    : undefined;

const handlers: HandlerMap = {
  ADD_ITEM: (state, action) => {
    const { eventItem, path, value } = action.payload;

    const cleanSelecteds = state.items.filter((item) => {
      const hasConflict = Boolean(eventItem.NID) && item.eventItem.NID === eventItem.NID && item.path !== path && item.value !== value;
      return !hasConflict;
    });

    const items = [...cleanSelecteds, action.payload];

    return {
      ...state,
      items,
      total: calculateTotal(items),
    };
  },
  REMOVE_ITEM: (state, action) => {
    const { NID } = action.payload;

    const itemToRemove = state.items.find((item) => item.eventItem.NID === NID);

    if (!itemToRemove) {
      return state;
    }

    const items = state.items.filter((item) => item.eventItem.NID !== NID);

    return {
      ...state,
      items,
      total: calculateTotal(items),
    };
  },
  CLEAR: () => ({
    items: [],
    total: undefined,
  }),
};

export function basketReducer(state: BasketStoreState, action: BasketReducerActions): BasketStoreState {
  const handler = handlers[action.type];
  return handler(state, action as never);
}

export const createBasketReducer = () => {
  const [state, dispatch] = useReducer(basketReducer, {
    items: [],
    total: undefined,
  });

  const addItem = useCallback(
    (item: EventItem, value: string, path: string) => {
      dispatch({ type: "ADD_ITEM", payload: { eventItem: item, value, path } });
    },
    [dispatch],
  );

  const removeItem = useCallback(
    (item: EventItem) => {
      dispatch({ type: "REMOVE_ITEM", payload: item });
    },
    [dispatch],
  );

  const clear = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, [dispatch]);

  return {
    state,
    addItem,
    removeItem,
    clear,
  };
};
