import { createTour } from "./tour";
import { profile, note } from "./personal";
import {
  createElement,
  House,
  ChartNoAxesColumn,
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Bookmark,
  Play,
  Pause,
  RotateCcw,
  Check,
  Orbit,
  BookOpen,
  Volume2,
  VolumeX,
} from "lucide";
import { labs } from "./labs";
import { paint } from "./art";
const $ = (q) => document.querySelector(q),
  ic = (i, z = 17) =>
    createElement(i, { width: z, height: z, "stroke-width": 1.8 }).outerHTML;
const home = document.createElement("div");
home.id = "dashboard";
document.body.append(home);
const fan = $("main"),
  brand = $("header strong"),
  fanNav = $("header nav");
brand.tabIndex = 0;
brand.role = "link";
brand.title = "Back to dashboard";
brand.onclick = () => (location.hash = "home");
brand.onkeydown = (e) => {
  if (e.key === "Enter") brand.click();
};
const links = document.createElement("div");
links.id = "links";
fanNav.after(links);
let data = { done: [], saved: [], sessions: {}, notes: {} };
try {
  Object.assign(data, JSON.parse(localStorage.getItem("morph2")));
} catch {}
function save() {
  try {
    localStorage.setItem("morph2", JSON.stringify(data));
  } catch {}
}
export function complete(i) {
  if (!data.done.includes(i)) data.done.push(i);
  save();
}
let timer,
  featured = 7,
  group = "All",
  last = 0,
  stopSound = () => {},
  reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const catalog = ["All", ...new Set(labs.map((x) => x[1]))];
function stamp(idx) {
  return data.done.includes(idx) ? ic(Check) + " Completed" : labs[idx][1];
}
function cards(list) {
  $("#cards").innerHTML =
    list
      .map((i) => {
        const [name, cat, topic, color] = labs[i];
        return (
          '<article style="--hue:' +
          color +
          '"><a href="#lab-' +
          i +
          '"><div class="art"><canvas width="900" height="550"></canvas></div><small>' +
          stamp(i) +
          "</small><h3>" +
          name +
          ic(ArrowUpRight, 19) +
          "</h3><p>" +
          topic +
          '</p></a><button class="save" aria-label="Bookmark ' +
          name +
          '" aria-pressed="' +
          data.saved.includes(i) +
          '">' +
          ic(Bookmark) +
          "</button></article>"
        );
      })
      .join("") ||
    '<p class="empty">No labs here yet. Try another subject or search term.</p>';
  document.querySelectorAll("#cards article").forEach((card, j) => {
    let i = list[j],
      cv = card.querySelector("canvas"),
      lab = labs[i];
    const frame = (t) => paint(cv, i, t, lab[5]?.[3], lab[6]?.[3]);
    frame(0.25);
    let loop;
    card.onpointerenter = () => {
      if (!reduced && i !== 7) {
        let start = performance.now();
        function run(time) {
          if (!cv.isConnected) return;
          frame(0.25 + (time - start) / 1000);
          loop = requestAnimationFrame(run);
        }
        loop = requestAnimationFrame(run);
      }
    };
    card.onpointerleave = () => {
      cancelAnimationFrame(loop);
      frame(0.25);
    };
    card.querySelector("button").onclick = (e) => {
      let saved = data.saved.includes(i);
      data.saved = saved
        ? data.saved.filter((v) => v !== i)
        : [...data.saved, i];
      save();
      e.currentTarget.setAttribute("aria-pressed", !saved);
      if (group === "Saved" && saved) {
        card.onpointerleave();
        refreshCards();
      }
    };
  });
}
function refreshCards() {
  const term = $("#query").value.toLowerCase().trim();
  cards(
    labs
      .map((_, i) => i)
      .filter(
        (i) =>
          (group === "All" ||
            group === labs[i][1] ||
            (group === "Saved" && data.saved.includes(i)) ||
            (group === "Completed" && data.done.includes(i))) &&
          labs[i].slice(0, 3).join(" ").toLowerCase().includes(term),
      ),
  );
}
function hero() {
  const order = [7, 0, 2],
    page = order.indexOf(featured),
    [name, subject, topic, color] = labs[featured];
  const box = $("#feature");
  box.style.setProperty("--hue", color);
  box.innerHTML =
    '<canvas id="stars"></canvas><canvas id="orb" width="1000" height="600"></canvas><div class="heroCopy"><small>' +
    ic(Orbit) +
    " FEATURED LAB</small><h1>" +
    name +
    "</h1><p>" +
    [
      labs[7][4],
      "Take a desk fan apart and trace how a changing magnetic field turns the blades.",
      labs[2][4],
    ][page] +
    '</p><a class="primary launch" href="#lab-' +
    featured +
    '">Launch lab ' +
    ic(ArrowRight, 19) +
    '</a></div><div class="pager"><button aria-label="Previous feature">' +
    ic(ChevronLeft) +
    "</button><span>0" +
    (page + 1) +
    ' <b>/ 03</b></span><button aria-label="Next feature">' +
    ic(ChevronRight) +
    "</button></div>";
  const sky = $("#stars"),
    orb = $("#orb");
  sky.width = 1600;
  sky.height = 520;
  const c = sky.getContext("2d");
  for (let j = 0; j < 1000; j++) {
    let x = Math.random() * 1600,
      y = Math.random() * 520;
    c.fillStyle = "rgba(255,255,255," + Math.random() * 0.84 + ")";
    c.beginPath();
    c.arc(x, y, Math.random() ** 4 * 1.95 + 0.26, 0, 7);
    c.fill();
    if (j % 51 === 0) {
      c.fillRect(x - 6, y, 12, 0.65);
      c.fillRect(x, y - 6, 0.65, 12);
    }
  }
  paint(orb, featured, 0.4, 300, 65);
  box.onpointermove = (e) => {
    if (!reduced) {
      let r = box.getBoundingClientRect();
      orb.style.translate =
        ((e.clientX - r.left) / r.width - 0.5) * 20 +
        "px " +
        ((e.clientY - r.top) / r.height - 0.5) * 13 +
        "px";
    }
  };
  box.querySelectorAll("button").forEach(
    (b, j) =>
      (b.onclick = () => {
        featured = order[(page + (j ? 1 : 2)) % 3];
        hero();
      }),
  );
}
function dashboard(progress) {
  group = progress ? "Completed" : "All";
  home.innerHTML =
    (progress
      ? '<div class="progress"><small>ON THIS DEVICE</small><h1>My progress</h1><p>' +
        data.done.length +
        " of " +
        labs.length +
        " challenges completed · " +
        data.saved.length +
        ' saved labs</p><progress max="' +
        labs.length +
        '" value="' +
        data.done.length +
        '"></progress></div>'
      : '<div id="feature"></div>') +
    '<div id="catalog"><div class="shelf"><h2>' +
    (progress ? "My collection" : "Explore labs") +
    "</h2><label>" +
    ic(Search) +
    '<input type="search" id="query" placeholder="Search labs or topics" aria-label="Search labs"></label></div><div id="filters"></div><div id="cards"></div></div>';
  if (!progress) hero();
  profile(data, save, progress);
  $("#filters").innerHTML = (progress ? ["Completed", "Saved", "All"] : catalog)
    .map(
      (g) => '<button aria-pressed="' + (group === g) + '">' + g + "</button>",
    )
    .join("");
  $("#filters").onclick = (e) => {
    if (e.target.tagName !== "BUTTON") return;
    group = e.target.textContent;
    $("#filters")
      .querySelectorAll("button")
      .forEach((el) => el.setAttribute("aria-pressed", el === e.target));
    refreshCards();
  };
  $("#query").oninput = refreshCards;
  refreshCards();
}
function experiment(i) {
  let [
    name,
    subject,
    topic,
    color,
    desc,
    p,
    q,
    calc,
    why,
    [question, opt0, opt1, right],
  ] = labs[i];
  let a = p[3],
    b = q[3],
    playing = !reduced,
    time = 0,
    previous = 0;
  home.innerHTML =
    '<a class="back" href="#home">' +
    ic(ChevronLeft) +
    ' All labs</a><div id="lesson" style="--hue:' +
    color +
    '"><div id="studio"><small>' +
    subject.toUpperCase() +
    " / " +
    topic.toUpperCase() +
    "</small><h1>" +
    name +
    '</h1><canvas width="1056" height="660" aria-label="' +
    topic +
    ' demonstration"></canvas><div class="bar"><button id="run"></button><button id="reset">' +
    ic(RotateCcw) +
    " Reset</button>" +
    ([2, 6].includes(i)
      ? '<button id="tone">' + ic(Volume2) + " Play tone</button>"
      : "") +
    '</div></div><div class="controls"><small>EXPERIMENT</small><h2>' +
    topic +
    "</h2><p>" +
    desc +
    '</p><div id="readout"></div>' +
    [p, q]
      .map(
        ([label, min, max, val, unit, step], k) =>
          "<label>" +
          label +
          '<output></output><input type="range" min="' +
          min +
          '" max="' +
          max +
          '" step="' +
          (step || 1) +
          '" value="' +
          val +
          '"></label>',
      )
      .join("") +
    "<details open><summary>How it works</summary><p>" +
    why +
    '</p></details></div></div><div class="quiz"><small>QUICK CHALLENGE</small><h2>' +
    question +
    '</h2><div class="bar"><button>' +
    opt0 +
    "</button><button>" +
    opt1 +
    '</button></div><p role="status"></p></div>';
  let cv = $("#studio canvas"),
    inputs = document.querySelectorAll(".controls input"),
    osc,
    vol,
    ac;
  note(i, data, save);
  const guide = createTour({
    id: i,
    data,
    save,
    cv,
    inputs,
    reduced,
    change(start, silence) {
      if (start) playing = true;
      if (silence) stopSound();
      update();
    },
  });
  function update() {
    inputs.forEach((el, j) => el.setAttribute("aria-label", [p, q][j][0]));
    a = Number(inputs[0].value);
    b = Number(inputs[1].value);
    let [val, unit, f] = calc(a, b);
    $("#readout").innerHTML =
      "<strong>" +
      Number(val.toFixed(2)) +
      " " +
      unit +
      "</strong><span>" +
      f +
      "</span>";
    inputs.forEach(
      (el, j) =>
        (el.previousElementSibling.textContent = el.value + " " + [p, q][j][4]),
    );
    $("#run").innerHTML = playing ? ic(Pause) + " Pause" : ic(Play) + " Play";
    if (osc) {
      osc.frequency.value = i === 2 ? a : val;
      vol.gain.value = i === 2 ? b * 0.00045 : 0.035;
    }
    if (!guide.render(time, 0, playing)) paint(cv, i, time, a, b, true);
  }
  if ($("#tone")) {
    $("#tone").onclick = () => {
      if (osc) {
        stopSound();
        return;
      }
      playing = true;
      ac = new AudioContext();
      osc = ac.createOscillator();
      vol = ac.createGain();
      osc.connect(vol);
      vol.connect(ac.destination);
      update();
      osc.start();
      $("#tone").innerHTML = ic(VolumeX) + " Stop tone";
      stopSound = () => {
        if (!osc) return;
        osc.stop();
        ac.close();
        osc = null;
        $("#tone").innerHTML = ic(Volume2) + " Play tone";
      };
    };
  }
  inputs.forEach((el) => (el.oninput = update));
  $("#run").onclick = () => {
    playing = !playing;
    if (!playing) stopSound();
    update();
  };
  $("#reset").onclick = () => {
    inputs.forEach((el, j) => (el.value = [p, q][j][3]));
    time = 0;
    guide.reset();
    stopSound();
    update();
  };
  $(".quiz .bar").onclick = (e) => {
    let target = e.target.closest("button");
    if (!target) return;
    if (target.textContent === [opt0, opt1][right]) {
      complete(i);
      $(".quiz p").innerHTML =
        'Correct! Challenge completed. &nbsp; <a href="#lab-' +
        ((i + 1) % labs.length) +
        '">Next lab →</a>';
    } else
      $(".quiz p").textContent =
        "Try again. Change one slider and compare the readout.";
  };
  function frame(now) {
    if (!home.contains(cv)) return;
    if ((playing || guide.moving) && now - previous > 32) {
      let dt = Math.min(0.08, (now - previous) / 1000);
      if (playing) time += dt * guide.rate;
      if (!guide.render(time, dt, playing)) paint(cv, i, time, a, b, true);
      previous = now;
    }
    timer = requestAnimationFrame(frame);
  }
  guide.start();
  timer = requestAnimationFrame(frame);
}
export function fanSession(fields = {}) {
  let record = (data.sessions[0] ??= {});
  Object.assign(record, fields);
  save();
  return record;
}
export function init(reset, resume) {
  function route() {
    stopSound();
    cancelAnimationFrame(timer);
    window.speechSynthesis?.cancel();
    const hash = location.hash,
      idx =
        /^#lab-\d+$/.test(hash) && labs[Number(hash.slice(5))]
          ? Number(hash.slice(5))
          : -1;
    $("#fanNotes")?.remove();
    if (idx >= 0) {
      data.lastLab = idx;
      save();
    }
    let isFan = idx === 0;
    if (!fan.hidden) reset();
    fan.hidden = fanNav.hidden = !isFan;
    links.hidden = home.hidden = isFan;
    home.innerHTML = "";
    if (isFan) {
      note(0, data, save);
      window.dispatchEvent(new Event("resize"));
      if (window.scanTour) {
        window.scanTour();
        window.scanTour = null;
      } else resume(fanSession());
    } else {
      links.innerHTML =
        '<a href="#home" class="' +
        (idx < 0 && hash !== "#progress" ? "active" : "") +
        '">' +
        ic(House) +
        ' Home</a><a href="#progress" class="' +
        (hash === "#progress" ? "active" : "") +
        '">' +
        ic(ChartNoAxesColumn) +
        " My progress</a>";
      if (idx > 0) experiment(idx);
      else dashboard(hash === "#progress");
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
}
