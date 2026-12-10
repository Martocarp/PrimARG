import { useRef } from 'react';

export const DRAG_THRESHOLD = 6;

export function useCanvasGestures() {
  const gesture = useRef({ pointers: new Map(), moved: false });

  function track(event) {
    if (event.pointerType !== 'touch' || !event.currentTarget.contains(event.target)) return;
    const { pointers } = gesture.current;
    if (event.type === 'pointerdown') {
      if (!pointers.size) gesture.current.moved = false;
      pointers.set(event.pointerId, [event.clientX, event.clientY]);
      if (pointers.size > 1) gesture.current.moved = true;
      return;
    }
    const start = pointers.get(event.pointerId);
    if (!start) return;
    const moved = Math.hypot(event.clientX - start[0], event.clientY - start[1]) >= DRAG_THRESHOLD;
    if (moved || event.type === 'pointercancel') gesture.current.moved = true;
    if (event.type !== 'pointermove') pointers.delete(event.pointerId);
  }

  return {
    onPointerDownCapture: track,
    onPointerMoveCapture: track,
    onPointerUpCapture: track,
    onPointerCancelCapture: track,
    onClickCapture(event) {
      const native = event.nativeEvent;
      const touch = native.pointerType === 'touch' || native.sourceCapabilities?.firesTouchEvents;
      if (touch && gesture.current.moved && event.currentTarget.contains(event.target)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
  };
}
