
import { useState } from 'react';
import { getMovementPath } from '../utils/movement';

export function useCharacterMovement(initialPosition) {
  const [position, setPosition] = useState(initialPosition);
  const [facing, setFacing] = useState('left');
  const [moving, setMoving] = useState(false);

  async function moveTo(room, onArrive) {
    if (moving) return;

    setMoving(true);

    const path = getMovementPath(position, room);

    for (const point of path) {
      setFacing(
        point.x < position.x ? 'left' : 'right'
      );

      await new Promise((resolve) => {
        const distance = Math.abs(point.x - position.x);
        const duration = Math.max(350, distance * 35);

        setPosition(point);

        setTimeout(resolve, duration);
      });
    }

    setMoving(false);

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
