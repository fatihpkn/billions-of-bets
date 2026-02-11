import React, { memo, useCallback, useState } from "react";
import type { EventItem } from "@/entities/events/model";
import { useBasket } from "@/app/providers/BasketProvider";
import { Paths } from "@/shared/lib/utility-types/Paths";

interface EventItemProps {
  item: EventItem;
}

type EventItemPath = Paths<EventItem>;

interface EventItemCell {
  path?: EventItemPath;
  selectable?: boolean;
  children?: React.ReactNode;
}

const TopCells: EventItemCell[] = [
  { children: "Yorumlar" },
  {},
  { children: 1 },
  { children: "x" },
  { children: "2" },
  { path: "OCG.5.OC.25.N" },
  { path: "OCG.5.OC.26.N" },
  { children: "H1" },
  { children: "1" },
  { children: "x" },
  { children: "2" },
  { children: "H2" },
  { path: "OCG.2.OC.3.N" },
  { path: "OCG.2.OC.4.N" },
  { path: "OCG.2.OC.5.N" },
  { children: "Var" },
  { children: "Yok" },
  { children: "+99" },
];

const BottomCells: EventItemCell[] = [
  { children: "Yorumlar" },
  { path: "OCG.1.MBS" },
  { path: "OCG.1.OC.0.O", selectable: true },
  { path: "OCG.1.OC.1.O", selectable: true },
  {},
  { path: "OCG.5.OC.25.O", selectable: true },
  { path: "OCG.5.OC.26.O", selectable: true },
  {},
  {},
  {},
  {},
  {},
  { path: "OCG.2.OC.3.O", selectable: true },
  { path: "OCG.2.OC.4.O", selectable: true },
  { path: "OCG.2.OC.5.O", selectable: true },
  {},
  {},
  { children: "3" },
];

function EventItemComponent({ item }: EventItemProps) {
  const { addItem, removeItem } = useBasket();

  const [selectedIndexes, setSelectedIndexes] = useState<Record<string, number>>({});

  const uniqueKeyPath = `${item.NID}-${item.N}-${item.D}-${item.T}`;

  const createSelectHandler = useCallback(
    (path: EventItemPath, index: number) =>
      useCallback(
        (_selectedPath: EventItemPath, value: string) => {
          if (selectedIndexes[uniqueKeyPath] === index) {
            const newSelectedPaths = { ...selectedIndexes };
            delete newSelectedPaths[uniqueKeyPath];
            setSelectedIndexes(newSelectedPaths);
            removeItem(item);
          } else {
            const newSelectedPaths = { ...selectedIndexes };
            newSelectedPaths[uniqueKeyPath] = index;
            setSelectedIndexes(newSelectedPaths);
            addItem(item, value, path);
          }
        },
        [item, selectedIndexes],
      ),
    [item, selectedIndexes],
  );

  return (
    <>
      <tr className="text-center">
        <EventItemCell className="text-left w-4/19">
          {item.D} {item.DAY} {item.LN}
        </EventItemCell>
        {TopCells.map((cell, index) => (
          <EventItemCell key={`top-${cell.path}-${index}`} path={cell.path} {...cell} item={item} />
        ))}
      </tr>
      <tr className="text-center">
        <EventItemCell className="text-left w-4/19 space-x-1">
          <b>{item.C}</b>
          <span>{item.T}</span>
          <span>{item.N}</span>
        </EventItemCell>
        {BottomCells.map((cell, index) => (
          <EventItemCell
            key={`bottom-${cell.path}-${index}`}
            path={cell.path}
            {...cell}
            item={item}
            isSelected={cell.path ? selectedIndexes[uniqueKeyPath] === index : undefined}
            onSelect={cell.path ? createSelectHandler(cell.path, index) : undefined}
          />
        ))}
      </tr>
    </>
  );
}

const EventItemCell = memo(EventItemCellComponent);

type EventItemCellProps = React.PropsWithChildren<{
  selectable?: boolean;
  isSelected?: boolean;
  path?: EventItemPath;
  item?: EventItem;
  onSelect?: (path: EventItemPath, itemValue: string) => void;
}> &
  Omit<React.HTMLAttributes<HTMLTableCellElement>, "onSelect">;

function EventItemCellComponent({ children, selectable, path, item, onSelect, isSelected, className = "", ...rest }: EventItemCellProps) {
  const paths = path?.split(".") || [];

  const itemValue = paths.length
    ? paths.reduce((acc, path) => {
        // @ts-ignore
        return acc?.[path];
      }, item)
    : null;

  const mergedClassName = `text-center text-sm px-3 py-2 border border-gray-300 ${className}`;

  const handleClick = (event: React.MouseEvent<HTMLTableCellElement>) => {
    event.stopPropagation();

    if (!selectable || typeof itemValue === "object" || !itemValue || !item || !path) {
      return;
    }

    onSelect?.(path, itemValue);
  };

  return (
    <td {...rest} className={isSelected ? `${mergedClassName} bg-amber-100` : mergedClassName} onClick={handleClick}>
      {typeof itemValue !== "object" ? itemValue : children}
    </td>
  );
}

const EventItem = memo(EventItemComponent);

export { EventItem };
