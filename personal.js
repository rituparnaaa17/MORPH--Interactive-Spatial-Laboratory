import { labs } from "./labs.js";
import { stories } from "./stories.js";
const $ = (q) => document.querySelector(q);
export function profile(data, save, progress) {
  const area = document.createElement("div");
  area.id = "personal";
  $("#catalog").before(area);
  const id = data.lastLab,
    lab = labs[id],
    step = data.sessions[id]?.step;
  area.innerHTML =
    '<div><strong></strong><button id="rename"></button></div><form hidden><input placeholder="First name or nickname" aria-label="Nickname" maxlength="28"><button>Save</button></form>' +
    (lab
      ? '<a href="#lab-' +
        id +
        '">Continue · ' +
        lab[0] +
        (id && step >= 0 && data.sessions[id].mode === "tour"
          ? " / " + stories[id][step][0]
          : "") +
        " →</a>"
      : "");
  function title() {
    area.querySelector("strong").textContent = data.name
      ? "Welcome back, " + data.name
      : "Your study space";
    $("#rename").textContent = data.name ? "Edit name" : "Add name";
  }
  title();
  const form = area.querySelector("form"),
    inp = form.querySelector("input");
  $("#rename").onclick = () => {
    form.hidden = !form.hidden;
    inp.value = data.name || "";
    inp.focus();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    data.name = inp.value.trim();
    save();
    form.hidden = true;
    title();
  };
  if (progress) {
    let notebook = document.createElement("div");
    notebook.className = "notes";
    notebook.innerHTML =
      "<h2>My lab notes</h2><p>Saved in this browser. Open a lab to add or change a note.</p>";
    labs.forEach(([name], i) => {
      if (!data.notes[i]) return;
      const a = document.createElement("a");
      a.href = "#lab-" + i;
      a.textContent = name + " →";
      const p = document.createElement("p");
      p.textContent = data.notes[i];
      notebook.append(a, p);
    });
    $("#catalog").before(notebook);
  }
}
export function note(id, data, save) {
  const el = document.createElement("details");
  el.className = "notes";
  el.innerHTML =
    '<summary>My lab notes</summary><p></p><textarea rows="3" maxlength="1500" aria-label="Lab notes" placeholder="What surprised you? Write a prediction for your next experiment."></textarea><small>Stored in this browser</small>';
  el.querySelector("p").textContent =
    (data.name ? data.name + ", what" : "What") +
    " did you notice in " +
    labs[id][0] +
    "?";
  let field = el.querySelector("textarea");
  field.value = data.notes[id] || "";
  field.oninput = () => {
    data.notes[id] = field.value;
    save();
  };
  if (id === 0) {
    el.id = "fanNotes";
    $("main").after(el);
  } else $(".quiz").before(el);
}
