# Campus Route Finder (BFS)

A small web app that finds the route with the **fewest stops** between two places on a campus map. It uses **Breadth-First Search (BFS)**, written by hand in plain JavaScript.

Made for the Analysis of Algorithms course at NUTECH.

## Features

- **From** and **To** dropdowns with **Find Route**, **Swap** and **Reset** buttons
- A campus map drawn in SVG. The route is an orange line that draws itself, and the start and end places are green.
- The result shows:
  - the route, as a row of place names
  - the number of paths used
  - the number of places BFS visited
- A **Show steps** table lists every BFS step: the current place, the queue and the visited places.
- Clear messages when:
  - a place is not chosen
  - the start and destination are the same
  - there is no route
- `bfs()` reports an unknown place name with an error message instead of crashing.
- The theme is dark, and the layout works on phones and laptops.
- Animations turn off if your system asks for reduced motion.
- `tests.html` runs 5 test cases and shows PASS or FAIL for each.

## How to run

1. Download the project as a ZIP and unzip it, or clone it:
   ```
   git clone https://github.com/Luckyy03/campus-route-finder-bfs.git
   ```
2. Open `index.html` in a browser by double-clicking it. You don't need to install anything, run a server or be online.
3. Choose **From** and **To**, then click **Find Route**.

## How to run the tests

Open `tests.html` in a browser. It runs these 5 cases and shows a pass/fail table:

| # | Test | Expected |
|---|------|----------|
| 1 | Main Gate → Hostel | 4 paths, via Admin Block, Auditorium, Sports Ground |
| 2 | Library → Library | 0 paths |
| 3 | Main Gate → Old Store | No route |
| 4 | Medical Centre → Engineering Block | 6 paths |
| 5 | Main Gate → "Gym" (not on the map) | Error message, no crash |

## File structure

| File | What it does |
|------|--------------|
| `index.html` | The page layout |
| `style.css` | Styling, dark theme and phone layout |
| `graph.js` | The map data (`PLACES`, `PATHS`) and `buildGraph()`, which makes the adjacency list `GRAPH` |
| `bfs.js` | The `bfs()` function only, with no interface code |
| `app.js` | Interface code: dropdowns, buttons, map drawing, result and steps table |
| `tests.html` | Runs the 5 test cases |
| `assets/nutech-logo.png` | University logo |

## How BFS works here

The campus is an undirected, unweighted graph. Places are vertices and paths are edges.

1. Put the start place in the queue and mark it visited.
2. Take the front place out of the queue. If it is the destination, stop.
3. Otherwise, take each neighbour that is not visited yet. Mark it visited, remember which place it came from (its parent), and add it to the queue.
4. Repeat until the queue is empty.
5. If the destination was never visited, there is no route. Otherwise, follow the parents back from the destination to rebuild the route.

BFS checks places in layers: first the places 1 path away, then those 2 paths away, and so on. So the first time it reaches the destination, that route has the fewest stops.

The queue is a normal array with a `head` index. Taking an item out just moves `head` forward, which is O(1). The code doesn't use `array.shift()`, because that can cost O(n) each time.

## Complexity

V = number of places, E = number of paths.

| | Cost |
|---|---|
| BFS search time | **O(V + E)** |
| BFS extra space | **O(V)** (queue, visited set, parent map and route) |
| Storing the graph (adjacency list) | **O(V + E)** |

The **Show steps** table copies the queue and the visited list at every step. This adds **O(V²)** display work. It is only for the table: the BFS search itself stays O(V + E), and the tests run without it.

## How to edit the map

**The current map is sample data.** It is not a survey of the real NUTECH campus.

Open `graph.js`:

- **Add a place:** add `{ name: "Gym", x: 300, y: 350 }` to `PLACES`. `x` and `y` only set where it is drawn, on an 840 × 520 drawing.
- **Add a path:** add `["Gym", "Hostel"]` to `PATHS`. Every path works in both directions.
- If a path uses a name that is not in `PLACES`, `buildGraph()` throws an error that names it, so typos are easy to find.

## Group members

- Luqman Ijaz (F23605005)
- Moazzam Shahzad (F23605017)
- Aiman Afridi (F23605030)
- Aima Rahim (F23605048)

## Course

Analysis of Algorithms, National University of Technology (NUTECH)
