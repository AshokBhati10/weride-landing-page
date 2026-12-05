export const stops = [
  { id: 'plan', pin: 'A', name: 'Plan route', x: 94, y: 385, screen: 'route-options', alt: 'WeRide compares a fastest route and an alternate', title: 'Give the crew one plan.', copy: 'Choose a destination, compare routes, and share the meetup before anyone sets off.', features: ['Route comparison', 'Shared meetup'] },
  { id: 'meet', pin: 'B', name: 'Roll call', x: 236, y: 273, screen: 'meetup', alt: 'WeRide meetup screen with riders checked in', title: 'Know who’s ready to roll.', copy: 'See who has arrived at the meetup before the group pulls away.', features: ['Rider check-ins', 'Rollout readiness'] },
  { id: 'crew', pin: 'C', name: 'Live map', x: 373, y: 385, screen: 'crew-map', alt: 'WeRide live crew map and quick signal controls', title: 'Keep the crew on one map.', copy: 'Follow rider positions, spot a stale location, and send a quick signal when the group needs to slow down.', features: ['Live positions', 'Quick signals'] },
  { id: 'hazards', pin: 'D', name: 'Hazards', x: 566, y: 318, screen: 'hazard-alert', alt: 'WeRide warning a rider about a pothole on the route', title: 'Share what’s ahead.', copy: 'Report debris, potholes, and other hazards. Reports near your route can change the path and ETA.', features: ['Hazard reports', 'Hazard-aware routing'] },
  { id: 'sos', pin: 'E', name: 'Offline SOS', x: 473, y: 160, screen: 'sos-controls', alt: 'WeRide SOS controls and practice drill', title: 'An SOS can wait for signal.', copy: 'Hold to trigger an alert. If data drops, WeRide queues it on the device and can sync it when the connection returns.', features: ['Hold to send', 'Offline alert queue'] },
  { id: 'recap', pin: 'F', name: 'Recap', x: 682, y: 104, screen: 'recap', alt: 'WeRide ride recap with the recorded route and ride details', title: 'Replay the ride you rode.', copy: 'Open the ride log to review the route and revisit the day with the crew.', features: ['Ride log', 'Route replay'] },
];

export const roads = [
  { from: 0, to: 1, path: 'M94 385 C148 389 134 319 181 327 S226 313 236 273' },
  { from: 1, to: 2, path: 'M236 273 C287 229 330 261 319 318 C312 353 337 367 373 385' },
  { from: 1, to: 4, path: 'M236 273 C252 220 227 173 294 169 C358 165 384 211 473 160' },
  { from: 2, to: 3, path: 'M373 385 C417 409 440 383 461 357 C491 320 514 334 566 318' },
  { from: 4, to: 3, path: 'M473 160 C407 201 430 255 473 267 C514 281 556 263 566 318' },
  { from: 3, to: 5, path: 'M566 318 C586 358 649 303 648 258 C648 204 722 177 682 104' },
  { from: 4, to: 5, path: 'M473 160 C511 134 535 165 580 144 S635 76 682 104' },
];

function shortestPath(start, target, lengths) {
  const queue = [{ stop: start, cost: 0, legs: [] }];
  const visited = new Set();

  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const item = queue.shift();
    if (item.stop === target) return item;
    if (visited.has(item.stop)) continue;
    visited.add(item.stop);

    roads.forEach((road, edge) => {
      if (road.from !== item.stop && road.to !== item.stop) return;
      const forward = road.from === item.stop;
      const stop = forward ? road.to : road.from;
      if (visited.has(stop)) return;
      const length = lengths[edge];
      const leg = { edge, start: forward ? 0 : length, end: forward ? length : 0 };
      queue.push({ stop, cost: item.cost + length, legs: [...item.legs, leg] });
    });
  }
}

export function routeTo(position, target, lengths) {
  if ('stop' in position) return shortestPath(position.stop, target, lengths);

  // A new choice can start anywhere on the current road, in either direction.
  const { edge, offset } = position;
  const road = roads[edge];
  const options = [[road.from, 0], [road.to, lengths[edge]]].map(([stop, end]) => {
    const tail = shortestPath(stop, target, lengths);
    const distance = Math.abs(end - offset);
    return {
      cost: distance + tail.cost,
      legs: distance > 0.01 ? [{ edge, start: offset, end }, ...tail.legs] : tail.legs,
    };
  });
  return options[0].cost <= options[1].cost ? options[0] : options[1];
}
