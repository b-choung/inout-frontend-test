import { useState } from "react";

export function useDragPosition(
  sheetHeight: number,
  closeThreshold = 0.4,
  onClose?: () => void
) {
  const [dragStartY, setDragStartY] = useState<number | null>(null);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const getClientY = (e: React.MouseEvent | React.TouchEvent) =>
    "touches" in e ? e.touches[0].clientY : e.clientY;

  const onDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setDragStartY(getClientY(e));
    setIsDragging(true);
    e.stopPropagation();
  };

  const onDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragStartY === null) return;
    const diff = getClientY(e) - dragStartY;
    setTranslateY(diff > 0 ? diff : 0);
  };

  const onDragEnd = () => {
    if (dragStartY === null) return;

    if (translateY > sheetHeight * closeThreshold) {
      onClose?.();
    }

    setTranslateY(0);
    setDragStartY(null);
    setIsDragging(false);
  };

  return { translateY, onDragStart, onDragMove, onDragEnd, isDragging };
}
