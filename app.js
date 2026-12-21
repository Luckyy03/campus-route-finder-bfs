// app.js — interface code: dropdowns, buttons, SVG map, result and steps table.
// Uses PLACES, PATHS, GRAPH from graph.js and bfs() from bfs.js.

const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const message = document.getElementById("message");
const resultBox = document.getElementById("result");
const stepsBody = document.getElementById("steps");
const map = document.getElementById("map");
const SVG_NS = "http://www.w3.org/2000/svg";

// Position of each place by name, for drawing.
const pos = {};
for (const place of PLACES) pos[place.name] = place;

// Fill both dropdowns with the place names.
for (const place of PLACES) {
  fromSelect.add(new Option(place.name, place.name));
  toSelect.add(new Option(place.name, place.name));
}

// Make an SVG element with the given attributes.
function svg(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  return el;
}

// Draw all paths and places; draw the route (list of place names) on top.
function drawMap(route) {
  map.replaceChildren();
  for (const [a, b] of PATHS) {
    map.append(svg("line", { x1: pos[a].x, y1: pos[a].y, x2: pos[b].x, y2: pos[b].y, class: "edge" }));
  }
  if (route.length > 1) {
    const points = route.map(name => pos[name].x + "," + pos[name].y).join(" ");
    // pathLength="1" lets CSS animate the line being drawn from start to end.
    map.append(svg("polyline", { points: points, class: "route-line", pathLength: 1 }));
  }
  for (const place of PLACES) {
    let cls = "node";
    if (route.includes(place.name)) cls += " on-route";
    if (place.name === route[0] || place.name === route[route.length - 1]) cls += " end";
    map.append(svg("circle", { cx: place.x, cy: place.y, r: 11, class: cls }));
    const label = svg("text", { x: place.x, y: place.y + 28, class: "label" });
    label.textContent = place.name;
    map.append(label);
  }
}

function showMessage(text, kind) {
  message.textContent = text;
  message.className = "message " + kind;
}

// route: list of place names, shown as chips (one chip "No route" when empty).
function showResult(route, pathsUsed, visitedCount) {
  const list = document.getElementById("route");
  list.replaceChildren();
  for (const name of (route.length ? route : ["No route"])) {
    const chip = document.createElement("li");
    chip.textContent = name;
    list.append(chip);
  }
  document.getElementById("paths-used").textContent = pathsUsed;
  document.getElementById("visited-count").textContent = visitedCount;
  resultBox.hidden = false;
}

// Fill the "Show steps" table, one row per BFS step.
function showSteps(steps) {
  stepsBody.replaceChildren();
  for (const s of steps) {
    const row = stepsBody.insertRow();
    row.insertCell().textContent = s.step;
    row.insertCell().textContent = s.current;
    row.insertCell().textContent = s.queue.length ? s.queue.join(", ") : "(empty)";
    row.insertCell().textContent = s.visited.join(", ");
  }
}

function clearOutput() {
  message.textContent = "";
  message.className = "message";
  resultBox.hidden = true;
  stepsBody.innerHTML = '<tr><td colspan="4">Find a route to see the BFS steps.</td></tr>';
  drawMap([]);
}

function findRoute() {
  const from = fromSelect.value;
  const to = toSelect.value;
  clearOutput();

  if (!from || !to) {
    showMessage("Please choose both a starting place and a destination.", "error");
    return;
  }

  const result = bfs(GRAPH, from, to, true);
  if (result.error) {
    showMessage(result.error, "error");
    return;
  }
  showSteps(result.steps);

  if (!result.found) {
    showMessage("No route found: " + to + " cannot be reached from " + from + ".", "error");
    showResult([], "–", result.visitedCount);
    return;
  }

  if (from === to) {
    showMessage("Start and destination are the same. You are already at " + from + ".", "info");
  } else {
    showMessage("Route found with the fewest stops.", "ok");
  }
  drawMap(result.path);
  showResult(result.path, result.pathsUsed, result.visitedCount);
}

document.getElementById("find").addEventListener("click", findRoute);

document.getElementById("swap").addEventListener("click", () => {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
  if (fromSelect.value && toSelect.value) findRoute();
});

document.getElementById("reset").addEventListener("click", () => {
  fromSelect.value = "";
  toSelect.value = "";
  clearOutput();
});

drawMap([]);
