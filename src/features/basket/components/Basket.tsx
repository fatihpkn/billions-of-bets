import { useBasket } from "@/app/providers/BasketProvider";
import { PropsWithChildren, FC } from "react";

interface BasketProps {}

export const Basket: FC<PropsWithChildren<BasketProps>> = ({ children }) => {
  const { items, total } = useBasket();

  return (
    <div className="fixed bottom-2 right-2 border border-amber-300 bg-amber-50 py-2 px-4 space-y-2">
      {items.map((item) => (
        <div key={item.eventItem.NID} className="py-1 px-1 space-x-2 border border-amber-300 rounded-4xl">
          <span>{item.eventItem.OCG[1].MBS}</span> KOD: <b>{item.eventItem.C}</b> {item.eventItem.N} - <b>Oran: {item.value}</b>
        </div>
      ))}
      <div>Toplam: {total}</div>
    </div>
  );
};
