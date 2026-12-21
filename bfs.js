// bfs.js — Breadth-First Search: finds the route with the fewest paths (stops).
// Only the algorithm lives here, no interface code.

// graph: adjacency list, e.g. { "Library": ["Admin Block", "CS Department", "Cafeteria"], ... }
// start, goal: place names
// recordSteps: true to keep a trace of every step (for the "Show steps" table)
// Returns { found, path, pathsUsed, visitedCount, steps, error }
function bfs(graph, start, goal, recordSteps) {
  // 1. Unknown place names are reported, not crashed on.
  if (!Object.hasOwn(graph, start) || !Object.hasOwn(graph, goal)) {
    const bad = Object.hasOwn(graph, start) ? goal : start;
    return { found: false, path: [], pathsUsed: null, visitedCount: 0, steps: [], error: "Unknown place: " + bad };
  }

  // 2. Queue = array + head index. Items before head are already taken out.
  const queue = [start];
  let head = 0;
  const visited = new Set([start]);   // places already added to the queue
  const parent = {};                  // parent[place] = the place we reached it from
  parent[start] = null;
  const steps = [];

  // 3. Take places out in the same order they went in (first in, first out).
  while (head < queue.length) {
    const current = queue[head];
    head++;                            // O(1) dequeue: just move the head forward

    const reachedGoal = (current === goal);
    if (!reachedGoal) {
      for (const next of graph[current]) {
        if (!visited.has(next)) {      // mark when added, so no place enters the queue twice
          visited.add(next);
          parent[next] = current;
          queue.push(next);
        }
      }
    }

    if (recordSteps) {
      steps.push({ step: steps.length + 1, current: current, queue: queue.slice(head), visited: [...visited] });
    }
    if (reachedGoal) break;            // first time we take out the goal = fewest paths
  }

  // 4. Goal never reached: there is no route.
  if (!visited.has(goal)) {
    return { found: false, path: [], pathsUsed: null, visitedCount: visited.size, steps: steps };
  }

  // 5. Rebuild the route by following parents back from the goal, then reverse it.
  const path = [];
  for (let place = goal; place !== null; place = parent[place]) path.push(place);
  path.reverse();

  return { found: true, path: path, pathsUsed: path.length - 1, visitedCount: visited.size, steps: steps };
}
