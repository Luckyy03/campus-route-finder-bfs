// graph.js — the campus map data.
// To edit the map: change PLACES (name + position on the drawing) and PATHS (pairs of place names).

// x, y are only used to draw the map (SVG area is 840 x 520). BFS ignores them.
const PLACES = [
  { name: "Main Gate",         x: 80,  y: 460 },
  { name: "Parking",           x: 80,  y: 300 },
  { name: "Medical Centre",    x: 80,  y: 130 },
  { name: "Admin Block",       x: 260, y: 460 },
  { name: "Auditorium",        x: 260, y: 260 },
  { name: "Old Store",         x: 250, y: 100 },
  { name: "Library",           x: 440, y: 400 },
  { name: "Sports Ground",     x: 440, y: 80  },
  { name: "CS Department",     x: 620, y: 470 },
  { name: "Cafeteria",         x: 620, y: 300 },
  { name: "Engineering Block", x: 750, y: 400 },
  { name: "Mosque",            x: 760, y: 190 },
  { name: "Hostel",            x: 620, y: 80  }
];

// Each pair is one two-way (undirected) path. Old Store has no paths on purpose.
const PATHS = [
  ["Main Gate", "Parking"],
  ["Main Gate", "Admin Block"],
  ["Parking", "Medical Centre"],
  ["Admin Block", "Library"],
  ["Admin Block", "Auditorium"],
  ["Library", "CS Department"],
  ["Library", "Cafeteria"],
  ["CS Department", "Engineering Block"],
  ["Cafeteria", "Engineering Block"],
  ["Cafeteria", "Mosque"],
  ["Mosque", "Hostel"],
  ["Hostel", "Sports Ground"],
  ["Auditorium", "Sports Ground"]
];

// Build the adjacency list: { "Main Gate": ["Parking", "Admin Block"], ... }
function buildGraph(places, paths) {
  const graph = {};
  for (const place of places) graph[place.name] = [];
  for (const [a, b] of paths) {
    // Catches spelling mistakes when someone edits PATHS.
    if (!graph[a] || !graph[b]) throw new Error("Unknown place in path: " + a + " - " + b);
    graph[a].push(b);   // undirected: add the path in both directions
    graph[b].push(a);
  }
  return graph;
}

const GRAPH = buildGraph(PLACES, PATHS);
