import { PropsWithChildren, useMemo } from "react";
import { createBasketReducer } from "../config/reducer";
import { BasketContext } from "../config/store";

export function BasketProvider({ children }: PropsWithChildren) {
  const { state, addItem, removeItem, clear } = createBasketReducer();

  const value = useMemo(
    () => ({
      ...state,
      addItem,
      removeItem,
      clear,
    }),
    [state, addItem, removeItem, clear],
  );

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}
