
const STAIR_X = 84;
const GROUND_Y = 88;
const UPPER_Y = 43;

export function getMovementPath(current, room) {
  const destinationX = room.x + room.w / 2;
  const destinationY = room.floor === 'upper'
    ? UPPER_Y
    : GROUND_Y;

  const currentFloor =
    current.y < 55 ? 'upper' : 'ground';

  const destinationFloor = room.floor;

  const path = [];

  // Same floor: move horizontally.
  if (currentFloor === destinationFloor) {
    path.push({
      x: destinationX,
      y: destinationY,
    });

    return path;
  }

  // Different floors: reach staircase first.
  path.push({
    x: STAIR_X,
    y: current.y,
  });

  // Climb or descend the staircase.
  path.push({
    x: STAIR_X,
    y: destinationY,
  });

  // Walk to the selected room.
  path.push({
    x: destinationX,
    y: destinationY,
  });

  return path;
}
