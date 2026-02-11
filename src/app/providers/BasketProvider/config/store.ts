import { createContext, useContext } from "react";
import { BasketStoreActions, BasketStoreState } from "../models/state";

export const BasketContext = createContext<(BasketStoreState & BasketStoreActions) | undefined>(undefined);

export function useBasket() {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error("useBasket must be used within a BasketProvider");
  }

  return context;
}
