import EventList from "@/features/event-list/components/EventList";
import { Basket } from "@/features/basket/components/Basket";
import { BasketProvider } from "@/app/providers/BasketProvider";

export default function MainPage() {
  return (
    <div>
      <BasketProvider>
        <EventList />
        <Basket />
      </BasketProvider>
    </div>
  );
}
