
import { useRef, useState } from 'react';
import { getMovementPath } from '../utils/movement';

export function useCharacterMovement(initialPosition) {
  const [position, setPosition] = useState(initialPosition);
  const [facing, setFacing] = useState('left');
  const [moving, setMoving] = useState(false);

  const movementLock = useRef(false);

  async function moveTo(room, onArrive) {
    if (movementLock.current) return;

    movementLock.current = true;
    setMoving(true);

    const path = getMovementPath(position, room);
    let currentPosition = position;

    for (const point of path) {
      const deltaX = point.x - currentPosition.x;
      const deltaY = point.y - currentPosition.y;

      if (deltaX !== 0) {
        setFacing(deltaX < 0 ? 'left' : 'right');
      }

      const distance = Math.sqrt(
        deltaX ** 2 + deltaY ** 2
      );

      const duration = Math.max(350, distance * 35);

      setPosition(point);

      await new Promise((resolve) => {
        setTimeout(resolve, duration);
      });

      currentPosition = point;
    }

    setMoving(false);
    movementLock.current = false;

    if (onArrive) {
      onArrive(room);
    }
  }

  return {
    position,
    facing,
    moving,
    moveTo,
  };
}
