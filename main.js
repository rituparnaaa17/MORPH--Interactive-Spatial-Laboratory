import { init, complete, fanSession } from "./dashboard";
window.addEventListener("error", (e) =>
  console.error(e.message, e.error?.stack),
);
import { draw } from "./render";
import {
  createElement,
  Box,
  FlaskConical,
  Trophy,
  ScanLine,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Focus,
  Layers,
  Mouse,
  Move3d,
  ChevronRight,
  X,
  ChevronLeft,
  Volume2,
  Orbit,
  CircleDot,
  Eye,
  BookOpen,
  Expand,
  ArrowRight,
  AudioLines,
  Camera,
  Upload,
} from "lucide";
const $ = (q) => document.querySelector(q),
  icon = (i, size = 18) =>
    createElement(i, { width: size, height: size, "stroke-width": 1.7 })
      .outerHTML;
const canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  panel = $("#panel"),
  dialog = $("dialog"),
  range = $("#explode");
const defaults = {
  yaw: 0.5,
  pitch: 0.18,
  zoom: 1,
  split: 0,
  goal: 0,
  spin: 0.05,
  speed: 0,
  running: false,
  focus: -1,
  pins: true,
  motor: false,
  xray: false,
  flow: false,
  panel: false,
  drive: 65,
  friction: 10,
};
let s = { ...defaults },
  mode = 0,
  w,
  h,
  dirty = true,
  last = 0,
  drag,
  step = 0;
const parts = [
  "Front grille",
  "Fan blades",
  "Rear grille",
  "Bearings",
  "Rotor & shaft",
  "Stator coils",
  "Motor housing",
  "Stand & base",
];
const lessons = [
  "The curved wires form a barrier in front of the rotating blades. Wide gaps let air through. Rotate the grille to see its shallow rim.",
  "Each blade is pitched to push air along the shaft. The moving blue streaks trace an illustrative path through the blades.",
  "Air enters through this rear guard. Its open pattern lets air reach the blades while keeping the motor side protected.",
  "The inner ring spins with the shaft. The balls roll between the rings, reducing sliding friction. Watch how their centres travel more slowly than the shaft.",
  "Permanent magnets around the rotor interact with the changing field from the coils. The rotor turns the shaft, which carries that motion to the blades.",
  "The controller switches current between groups of copper coils. Watch the bright region move around the stationary ring. The blue loops illustrate the changing field.",
  "The housing supports the motor and shields its moving parts. Slots provide a path for air to carry heat away.",
  "The wide base spreads the weight of the motor and blades. A low centre of mass helps keep the fan stable.",
];
const actions = {};
function btn(id, label, fn, cls = "", title = "") {
  actions[id] = fn;
  return (
    '<button data-act="' +
    id +
    '" class="' +
    cls +
    '" ' +
    (title ? 'aria-label="' + title + '" title="' + title + '"' : "") +
    ">" +
    label +
    "</button>"
  );
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("[data-act]");
  if (b) actions[b.dataset.act]();
});
function refresh() {
  dirty = true;
  $("#power").innerHTML = icon(s.running ? Pause : Play);
  $("#power").title = s.running ? "Pause motion" : "Start motion";
  $("#power").ariaLabel = $("#power").title;
  $("#split").innerHTML =
    icon(Layers) + (s.goal > 0.49 ? "Assemble" : "Disassemble");
  $("nav").innerHTML = ["Explore", "Simulate", "Challenge"]
    .map((v, i) =>
      btn(
        "nav" + i,
        icon([Box, FlaskConical, Trophy][i]) + v,
        () => openMode(i),
        mode === i ? "on" : "",
      ),
    )
    .join("");
  $("#tools").innerHTML = [
    [Plus, "Zoom in", () => zoom(1.15)],
    [Minus, "Zoom out", () => zoom(0.87)],
    [
      RotateCcw,
      "Reset view",
      () => Object.assign(s, { zoom: 1, yaw: 0.5, pitch: 0.18 }),
    ],
    [CircleDot, "Component pins", () => (s.pins = !s.pins), s.pins],
    [
      Eye,
      "X-ray view",
      () => {
        let value = !s.xray;
        openMode(0);
        s.xray = value;
      },
      s.xray,
    ],
    [
      Expand,
      "Fullscreen",
      () =>
        document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen?.(),
    ],
  ]
    .map(([ic, n, f, on], i) =>
      btn(
        "tool" + i,
        icon(ic, 19),
        () => {
          f();
          refresh();
        },
        on ? "on" : "",
        n,
      ),
    )
    .join("");
}
function zoom(k) {
  s.zoom = Math.max(0.53, Math.min(2.8, s.zoom * k));
  dirty = true;
}
function resize() {
  let r = Math.min(devicePixelRatio, 2);
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  canvas.width = w * r;
  canvas.height = h * r;
  ctx.setTransform(r, 0, 0, r, 0, 0);
  dirty = true;
}
window.onresize = resize;
resize();
function tick(t) {
  if ($("main").hidden) {
    requestAnimationFrame(tick);
    return;
  }
  let dt = Math.min(0.07, (t - last) / 1000);
  last = t;
  let target = s.running ? ((s.drive / 100) * 3.1) / (1 + s.friction / 45) : 0;
  s.speed += (target - s.speed) * (1 - Math.exp(-dt * (4 + s.friction * 0.08)));
  if (s.speed < 0.001) s.speed = 0;
  s.spin = (s.spin + s.speed * dt) % (Math.PI * 32);
  if (s.goal !== s.split) {
    s.split +=
      Math.sign(s.goal - s.split) *
      Math.min(Math.abs(s.goal - s.split), dt * 0.64);
    dirty = true;
  }
  if (dirty || s.speed || s.running) {
    draw(ctx, w, h, s);
    dirty = false;
    range.value = Math.round(s.split * 100);
    $("#rail output").textContent = range.value + "%";
    if ($("#rpm")) $("#rpm").textContent = Math.round(s.speed * 480) + " rpm";
  }
  requestAnimationFrame(tick);
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, s.yaw, s.pitch];
};
canvas.onpointermove = (e) => {
  if (!drag) return;
  let dx = e.clientX - drag[0],
    dy = e.clientY - drag[1];
  s.yaw = drag[2] - dx * 0.009;
  s.pitch = Math.max(-0.74, Math.min(0.74, drag[3] + dy * 0.006));
  dirty = true;
};
canvas.onpointercancel = () => (drag = null);
canvas.onpointerup = (e) => {
  if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) {
    let hit = s.hits?.find(
      ({ x, y }) => Math.hypot(e.offsetX - x, e.offsetY - y) < 22,
    );
    if (hit && mode !== 2) lesson(hit.i);
  }
  drag = null;
};
canvas.onwheel = (e) => {
  e.preventDefault();
  zoom(Math.exp(-e.deltaY * 0.001));
};
function change(v, instant = false) {
  if (s.panel || s.xray) {
    let old = s.split;
    openMode(0);
    s.split = old;
  }
  s.goal = v;
  if (instant) s.split = v;
  s.yaw = 0.5 + v * 0.55;
  s.pitch = 0.18;
  s.zoom = 1;
  refresh();
}
range.oninput = () => change(+range.value / 100, true);
$("#split").onclick = () => change(s.goal > 0.49 ? 0 : 1);
$("#power").onclick = () => {
  s.running = !s.running;
  refresh();
};
window.onkeydown = (e) => {
  if ($("main").hidden || dialog.open || e.target.matches("input,button"))
    return;
  if (e.key === "Escape" || e.key === "r") openMode(0);
  if (e.key === " ") {
    e.preventDefault();
    $("#power").click();
  }
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    s.yaw += e.key === "ArrowLeft" ? 0.1 : e.key === "ArrowRight" ? -0.1 : 0;
    s.pitch = Math.max(
      -0.74,
      Math.min(
        0.74,
        s.pitch +
          (e.key === "ArrowUp" ? -0.1 : e.key === "ArrowDown" ? 0.1 : 0),
      ),
    );
    dirty = true;
  }
};
$("#guide").innerHTML = icon(BookOpen) + "Guided tour";
$("#guide").onclick = () => tour(0);
$("aside").innerHTML =
  "<small>COMPONENTS <span>08</span></small>" +
  parts
    .map((n, i) =>
      btn(
        "part" + i,
        '<span class="num">0' +
          (i + 1) +
          "</span>" +
          n +
          icon(ChevronRight, 14),
        () => lesson(i),
      ),
    )
    .join("");
$("#hint").innerHTML =
  icon(Orbit, 16) + " Drag to rotate " + icon(Mouse, 15) + " Scroll to zoom";
function base(m, visible = true) {
  window.speechSynthesis?.cancel();
  mode = m;
  s = { ...defaults, panel: visible, spin: s.spin };
  panel.hidden = !visible;
  $("aside").hidden = $("section").hidden = visible;
  panel.innerHTML = visible
    ? btn("close", icon(X), () => openMode(0), "close", "Close panel")
    : "";
  refresh();
}
function openMode(m) {
  if (!m) fanSession({ view: "model" });
  if (m === 1) return experiment();
  if (m === 2) return challenge(0);
  base(0, false);
}
function narrate(str) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  let v = new SpeechSynthesisUtterance(str);
  v.rate = 0.95;
  window.speechSynthesis.speak(v);
}
function explain(title, desc, next, label, prev) {
  panel.innerHTML +=
    "<h2>" +
    title +
    "</h2><p>" +
    desc +
    '</p><div class="row">' +
    (prev ? btn("prev", icon(ChevronLeft), prev, "", "Previous") : "") +
    (window.speechSynthesis
      ? btn("speak", icon(Volume2), () => narrate(desc), "", "Read aloud")
      : "") +
    btn("next", label + icon(ArrowRight), next, "primary") +
    "</div>";
  refresh();
}
function lesson(i) {
  fanSession({ view: "part", step: i });
  base(0);
  s.focus = i;
  s.running = true;
  s.pins = false;
  s.yaw = 0.59;
  panel.innerHTML += "<small>COMPONENT 0" + (i + 1) + " / 08</small>";
  explain(
    parts[i],
    lessons[i],
    () => lesson((i + 1) % 8),
    "Next part",
    () => lesson((i + 7) % 8),
  );
}
function tour(i) {
  fanSession({ view: "tour", step: i });
  base(0);
  s.pins = false;
  s.running = i > 0;
  s.focus = [-1, 5, -1, 1, -1][i];
  s.motor = i === 2;
  s.flow = i === 4;
  s.yaw = i === 0 ? 1.05 : 0.49;
  if (!i) s.goal = 1;
  panel.innerHTML += "<small>GUIDED TOUR &nbsp; 0" + (i + 1) + " / 05</small>";
  explain(
    [
      "Inside the fan",
      "Create a field",
      "Turn the shaft",
      "Push the air",
      "Follow the flow",
    ][i],
    [
      "Follow the parts as they separate along the motor axis. Look for the copper ring near the rear housing.",
      lessons[5],
      lessons[4],
      lessons[1],
      "Together the motor and blades convert electrical energy into moving air. Try increasing friction in the simulator to see how the fan responds.",
    ][i],
    () => (i === 4 ? experiment() : tour(i + 1)),
    i === 4 ? "Simulate" : "Next",
    i ? () => tour(i - 1) : null,
  );
}
function experiment() {
  base(1);
  const st = fanSession({ view: "experiment" });
  s.drive = st.drive ?? s.drive;
  s.friction = st.friction ?? s.friction;
  s.running = s.flow = true;
  s.pins = false;
  s.yaw = 0.82;
  panel.innerHTML +=
    '<small>EXPERIMENT 01</small><h2>Motor load</h2><p>Increase friction at a fixed drive level. What happens to the airflow?</p><h2 id="rpm"></h2><p>Illustrative RPM · slow motion</p>' +
    ["drive", "friction"]
      .map(
        (k) =>
          "<label>" +
          k.toUpperCase() +
          ' &nbsp; <output id="' +
          k +
          'Value">' +
          s[k] +
          '%</output><input type="range" id="' +
          k +
          '" value="' +
          s[k] +
          '"></label>',
      )
      .join("") +
    btn("flow", "Hide airflow", () => {
      s.flow = !s.flow;
      $("[data-act=flow]").textContent = s.flow
        ? "Hide airflow"
        : "Show airflow";
      dirty = true;
    }) +
    "<p>Extra resistance reduces speed in this simplified motor model.</p>";
  for (let k of ["drive", "friction"])
    $("#" + k).oninput = (e) => {
      s[k] = +e.target.value;
      fanSession({ [k]: s[k] });
      $("#" + k + "Value").textContent = s[k] + "%";
      s.running = true;
      refresh();
    };
  refresh();
}
function challenge(i) {
  base(2);
  s.pins = false;
  s.yaw = 1.05;
  s.split = s.goal = 1 - i / 5;
  let correct = [5, 4, 3, 1, 0][i];
  if (i === 5) {
    complete(0);
    s.running = true;
    s.flow = true;
    return explain(
      "Assembly complete",
      "The motor turns the shaft, the blades push air, and the grille covers the front.",
      () => challenge(0),
      "Try again",
    );
  }
  panel.innerHTML +=
    "<small>REBUILD &nbsp; 0" +
    (i + 1) +
    " / 05</small><h2>Choose a part</h2><p>" +
    [
      "Which part creates the changing magnetic field?",
      "Which part carries permanent magnets and turns the blades?",
      "What reduces friction around the shaft?",
      "What pushes air through the guard?",
      "What covers the spinning blades at the front?",
    ][i] +
    '</p><div class="row">' +
    [0, 1, 2]
      .map((j) => {
        let k = (correct + ((j + i) % 3) * 3) % 8;
        return btn("guess" + j, parts[k], () => {
          if (k === correct) {
            challenge(i + 1);
            s.split = 1 - i / 5;
          } else
            $("#feedback").textContent =
              "Try again. " + lessons[k].split(".")[0] + ".";
        });
      })
      .join("") +
    '</div><p id="feedback" aria-live="polite"></p>';
  refresh();
}
base(0, false);
requestAnimationFrame(tick);
let stream,
  attempt = 0;
function stop() {
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
}
dialog.onclose = () => {
  attempt++;
  stop();
  dialog.innerHTML = "";
};
$("#scan").innerHTML = icon(ScanLine) + "Scan object";
$("#scan").onclick = () => {
  dialog.innerHTML =
    btn("dismiss", icon(X), () => dialog.close(), "close", "Close") +
    '<small>OBJECT SCANNER</small><h2>Scan a desk fan</h2><p>Use a clear front view. MobileNet downloads on demand and checks the image on this device. Scanning currently supports the electric fan. Browse other labs on Home.</p><video hidden autoplay muted playsinline></video><img hidden alt="Captured preview"><div class="row">' +
    btn("camera", icon(Camera) + "Camera", camera) +
    btn("pick", icon(Upload) + "Upload", () => $("#file").click()) +
    '</div><input hidden type="file" accept="image/*" id="file"><p role="status" id="status"></p>' +
    btn(
      "sample",
      "Open sample fan " + icon(ArrowRight),
      () => {
        dialog.close();
        if ($("main").hidden) {
          window.scanTour = () => tour(0);
          location.hash = "lab-0";
        } else tour(0);
      },
      "primary wide",
    );
  dialog.showModal();
  $("#file").onchange = (e) => {
    let file = e.target.files[0];
    if (file) {
      let reader = new FileReader();
      reader.onload = () => check(reader.result);
      reader.readAsDataURL(file);
    }
  };
};
async function camera() {
  if (stream) {
    let v = $("video");
    if (!v.videoWidth) return;
    let temp = document.createElement("canvas");
    temp.width = v.videoWidth;
    temp.height = v.videoHeight;
    temp.getContext("2d").drawImage(v, 0, 0);
    return check(temp.toDataURL());
  }
  let token = ++attempt;
  try {
    let result = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
    });
    if (attempt !== token) {
      result.getTracks().forEach((t) => t.stop());
      return;
    }
    stream = result;
    $("video").hidden = false;
    $("img").hidden = true;
    $("video").srcObject = stream;
    $("[data-act=camera]").textContent = "Capture";
    $("#status").textContent = "";
  } catch {
    if (token === attempt)
      $("#status").textContent = "Camera unavailable. Try uploading a photo.";
  }
}
async function check(src) {
  stop();
  let token = ++attempt,
    img = $("img"),
    msg = $("#status");
  $("video").hidden = true;
  $("[data-act=camera]").textContent = "Camera";
  img.hidden = false;
  img.src = src;
  msg.textContent = "Loading the classifier and checking your image…";
  try {
    await img.decode();
    let list = await Promise.race([
      import("./classify.js").then((m) => m.identify(img)),
      new Promise((_, reject) => setTimeout(reject, 16000)),
    ]);
    if (attempt !== token) return;
    let match = list.find(
      (x) => x.className.includes("electric fan") && x.probability > 0.12,
    );
    msg.textContent = match
      ? "Possible fan match · " +
        Math.round(match.probability * 100) +
        "% model score. Open the representative BLDC fan below."
      : "No clear fan match. Try another angle or use the sample.";
  } catch {
    msg.textContent =
      "Image or model unavailable. Check your connection or try the sample fan.";
  }
}
const ask = document.createElement("button");
ask.id = "ask";
ask.innerHTML = icon(AudioLines) + "Ask MORPH";
$("main").append(ask);
const questions = [
  [/friction|resistance|speed|slower|rpm|load/, experiment],
  [/bearing|balls/, () => lesson(3)],
  [/magnet|field|coil|winding|stator|copper/, () => tour(1)],
  [/shaft|rotor|turn|spin|rotat|motor/, () => tour(2)],
  [/blade|air|wind/, () => tour(3)],
  [/housing|slot|cool/, () => lesson(6)],
  [/base|stand|stable/, () => lesson(7)],
  [/rear|back guard/, () => lesson(2)],
  [/grille|cover|guard/, () => lesson(0)],
  [/disassemble|inside|parts|how|work/, () => tour(0)],
];
ask.onclick = () => {
  dialog.innerHTML =
    btn("dismiss", icon(X), () => dialog.close(), "close", "Close") +
    '<small>LOCAL LESSON GUIDE</small><h2>Ask MORPH</h2><p>Find a demonstration by keyword, or pick a question.</p><form><input aria-label="Your question" placeholder="Why do the blades spin?" required><button class="primary wide">Show me</button></form><p id="answer" role="status"></p>';
  function answer(q) {
    let found = questions.find(([pat]) => pat.test(q.toLowerCase()));
    if (found) {
      dialog.close();
      found[1]();
    } else
      $("#answer").textContent =
        "Try a fan part, airflow, speed or magnetic fields.";
  }
  dialog.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    answer(dialog.querySelector("input").value);
  };
  [
    "How does the motor rotate?",
    "What creates the magnetic field?",
    "What happens if friction increases?",
  ].forEach((q, i) =>
    dialog.insertAdjacentHTML(
      "beforeend",
      btn("prompt" + i, q, () => answer(q), "wide"),
    ),
  );
  dialog.showModal();
};
init(
  () => base(0, false),
  ({ view, step }) => {
    if (view === "tour") tour(step);
    if (view === "part") lesson(step);
    if (view === "experiment") experiment();
  },
);
