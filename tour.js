import { stories } from "./stories.js";
import { layers } from "./layers.js";
import { labs } from "./labs.js";
import {
  createElement,
  Volume2,
  ChevronRight,
  ChevronLeft,
  Layers,
  BookOpen,
  Microscope,
  ArrowRight,
} from "lucide";
const icon = (i) => createElement(i, { width: 17, height: 17 }).outerHTML;
const $ = (q) => document.querySelector(q);
export function createTour({ id, data, save, cv, inputs, change, reduced }) {
  const steps = stories[id],
    memory = (data.sessions[id] ??= {}),
    lab = labs[id],
    pairs = steps[4];
  let closeup = 0,
    zoom = 0;
  let pos = memory.step ?? -1,
    split = pos >= 0 ? 1 : 0,
    target = split,
    rate = 1,
    auto = false,
    elapsed = 0,
    mode = memory.mode || "tour",
    narrating = false;
  const stage = $("#studio"),
    side = $(".controls");
  stage.insertAdjacentHTML(
    "beforebegin",
    '<div id="modes"><button>' +
      icon(BookOpen) +
      " Guided tour</button><button>" +
      icon(Microscope) +
      " Experiment</button></div>",
  );
  stage.insertAdjacentHTML(
    "afterend",
    '<div class="controls" id="learn"></div>',
  );
  cv.insertAdjacentHTML(
    "afterend",
    '<div id="assembly"><button id="separate"></button><input aria-label="Layer separation" type="range" min="0" max="100"><output></output></div>',
  );
  $(".bar").insertAdjacentHTML(
    "beforeend",
    '<button id="slow">0.4× slow</button>',
  );
  side.insertAdjacentHTML(
    "beforeend",
    '<div id="try"><small>TRY BOTH SETTINGS</small><div class="bar"><button>' +
      pairs[0] +
      "</button><button>" +
      pairs[3] +
      "</button></div><p>" +
      pairs[6] +
      "</p></div>",
  );
  const learn = $("#learn"),
    slider = $("#assembly input");
  function remember() {
    Object.assign(memory, {
      step: pos,
      mode,
      settings: Array.from(inputs, (el) => +el.value),
    });
    save();
  }
  if (memory.settings)
    inputs.forEach((el, j) => (el.value = memory.settings[j]));
  function stop() {
    narrating = false;
    window.speechSynthesis?.cancel();
  }
  function speech() {
    if (narrating) {
      stop();
      $("#listen").textContent = "Read aloud";
      return;
    }
    let u = new SpeechSynthesisUtterance($("#script").textContent);
    u.rate = 0.94;
    narrating = true;
    $("#listen").textContent = "Stop voice";
    u.onend = u.onerror = () => {
      if ($("#listen") && learn.isConnected) {
        narrating = false;
        $("#listen").textContent = "Read aloud";
      }
    };
    window.speechSynthesis.speak(u);
  }
  function lesson() {
    const overview = pos < 0;
    learn.innerHTML =
      "<small>" +
      (overview ? "MEET THE MODEL" : "TOUR &nbsp; 0" + (pos + 1) + " / 04") +
      "</small><h2>" +
      (overview ? lab[2] : steps[pos][0]) +
      '</h2><p id="script">' +
      (overview
        ? lab[4] + " Select a layer to follow its motion."
        : steps[pos][1]) +
      '</p><div id="stops">' +
      steps
        .slice(0, 4)
        .map(
          ([title], k) =>
            '<button aria-pressed="' +
            (k === pos) +
            '"><span>0' +
            (k + 1) +
            "</span>" +
            title +
            icon(ChevronRight) +
            "</button>",
        )
        .join("") +
      '</div><div class="bar">' +
      (overview
        ? ""
        : '<button id="prev" aria-label="Previous step">' +
          icon(ChevronLeft) +
          "</button>") +
      '<button id="forward" class="primary">' +
      (overview ? "Start tour" : pos === 3 ? "Try it" : "Next step") +
      icon(ArrowRight) +
      '</button></div><div class="bar">' +
      (window.speechSynthesis
        ? '<button id="listen">' + icon(Volume2) + " Read aloud</button>"
        : "") +
      '<button id="auto">' +
      (auto ? "Stop tour" : "Auto tour") +
      "</button></div>";
    learn
      .querySelectorAll("#stops button")
      .forEach((el, k) => (el.onclick = () => select(k)));
    if (!overview) {
      const focus = document.createElement("button");
      focus.textContent = closeup ? "All layers" : "Close-up";
      focus.onclick = () => {
        closeup = 1 - closeup;
        focus.textContent = closeup ? "All layers" : "Close-up";
        change();
      };
      learn.lastElementChild.append(focus);
    }
    if ($("#listen")) $("#listen").onclick = speech;
    if ($("#prev")) $("#prev").onclick = () => select(pos - 1);
    $("#forward").onclick = () =>
      pos === 3 ? switchMode("experiment") : select(pos + 1);
    $("#auto").onclick = () => {
      auto = !auto;
      if (auto) {
        select(pos < 0 || pos === 3 ? 0 : pos, true);
        change(true);
      } else lesson();
    };
  }
  function select(k, keep = false) {
    auto = keep;
    closeup = 0;
    elapsed = 0;
    stop();
    pos = k;
    target = pos < 0 ? 0 : 1;
    lesson();
    remember();
    change();
  }
  function switchMode(m) {
    stop();
    auto = false;
    mode = m;
    side.hidden = m === "tour";
    learn.hidden = $("#assembly").hidden = m !== "tour";
    $("#tone")?.toggleAttribute("hidden", m === "tour");
    $("#modes")
      .querySelectorAll("button")
      .forEach((btn, j) => {
        btn.setAttribute("aria-pressed", j === Number(m === "experiment"));
        btn.onclick = () => switchMode(j ? "experiment" : "tour");
      });
    if (mode === "tour") lesson();
    remember();
    change(false, true);
  }
  $("#separate").onclick = () => {
    if (target > 0.5) select(-1);
    else {
      target = 1;
      change();
    }
  };
  slider.oninput = () => {
    zoom = closeup = 0;
    auto = false;
    split = target = slider.value / 100;
    stop();
    if (target < 0.5) pos = -1;
    lesson();
    remember();
    change();
  };
  $("#slow").onclick = () => {
    rate = rate === 1 ? 0.4 : 1;
    $("#slow").textContent = rate === 1 ? "0.4× slow" : "1× speed";
    change(true);
  };
  cv.onclick = (e) => {
    if (mode !== "tour") return;
    if (closeup) {
      closeup = 0;
      lesson();
      change();
      return;
    }
    if (split < 0.7) {
      target = 1;
      change();
      return;
    }
    let box = cv.getBoundingClientRect();
    select(
      +(e.clientX > box.x + box.width / 2) +
        2 * (e.clientY > box.y + box.height / 2),
    );
  };
  $("#try")
    .querySelectorAll("button")
    .forEach(
      (el, j) =>
        (el.onclick = () => {
          inputs.forEach((inp, k) => (inp.value = pairs[j * 3 + 1 + k]));
          change(true);
          remember();
        }),
    );
  inputs.forEach((inp) => inp.addEventListener("change", remember));
  return {
    start: () => switchMode(mode),
    get rate() {
      return rate;
    },
    get tour() {
      return mode === "tour";
    },
    reset() {
      rate = 1;
      $("#slow").textContent = "0.4× slow";
      if (mode === "tour") select(-1);
      remember();
    },
    get moving() {
      return (
        mode === "tour" &&
        (Math.abs(zoom - closeup) > 0.0001 || Math.abs(split - target) > 0.0001)
      );
    },
    render(time, dt, playing) {
      if (mode !== "tour") return false;
      if (auto && playing) {
        elapsed += dt;
        if (elapsed > 10) {
          if (pos < 3) select(pos + 1, true);
          else {
            auto = false;
            lesson();
          }
        }
      }
      split = reduced
        ? target
        : split +
          Math.sign(target - split) *
            Math.min(Math.abs(target - split), dt * 1.28);
      let val = Math.round(100 * split);
      slider.value = val;
      $("#assembly output").textContent = val + "%";
      let title = target > 0.5 ? "Reassemble" : "Separate";
      if ($("#separate").textContent !== title)
        $("#separate").innerHTML = icon(Layers) + title;
      zoom = reduced
        ? closeup
        : zoom +
          Math.sign(closeup - zoom) *
            Math.min(Math.abs(closeup - zoom), dt * 2.4);
      layers(cv, id, time, split, pos, undefined, undefined, true, zoom);
      return true;
    },
  };
}
