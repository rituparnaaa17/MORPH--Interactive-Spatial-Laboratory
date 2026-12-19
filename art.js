import { layers } from "./layers";
import { draw } from "./render";
const pi = Math.PI,
  tau = 2 * pi;
let planet;
function texture() {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 720;
  const c = cv.getContext("2d"),
    image = c.createImageData(720, 720),
    buf = image.data;
  for (let y = 0; y < 720; y++)
    for (let x = 0; x < 720; x++) {
      const u = x / 360 - 1,
        v = y / 360 - 1,
        r = u * u + v * v;
      if (r > 1) continue;
      let z = Math.sqrt(1 - r),
        lat = v + 0.13 * z + 0.001 * Math.sin(u * 13 + v * 49),
        l = lat * 60,
        bands =
          Math.sin(l) * 7 +
          Math.cos(l * 0.43) * 10 +
          Math.sin(l * 2.69) * 4 +
          Math.sin(l * 5.36) * 2 +
          Math.cos(l * 0.31) * 11 +
          Math.random() * 8,
        light = Math.max(
          0,
          Math.min(1, -0.62 * u - 0.71 * v + 0.36 * z + 0.18),
        ),
        rim = Math.pow(1 - z, 4);
      const p = (y * 720 + x) * 4;
      [250, 201, 163].forEach(
        (n, k) =>
          (buf[p + k] =
            [23, 14, 46][k] +
            (n + bands - [24, 17, 30][k]) * light +
            rim * [111, 89, 140][k] +
            Math.max(0, u) * [28, 15, 40][k]),
      );
      buf[p + 3] = 255;
    }
  c.putImageData(image, 0, 0);
  return cv;
}
export function paint(cv, id, t, a, b, live = false) {
  const c = cv.getContext("2d"),
    w = cv.width,
    h = cv.height;
  if (!w || !h) return;
  if (id >= 8) return layers(cv, id, t, 0, -1, a, b, false);
  if (id === 0) {
    draw(c, w, h, {
      yaw: 0.42 + Math.sin(t * 0.55) * 0.13,
      pitch: 0.17,
      spin: t * 0.35,
      speed: 0,
      focus: -1,
      split: 0,
      zoom: 1.01,
      drive: 60,
      panel: false,
    });
    return;
  }
  c.clearRect(0, 0, w, h);
  c.save();
  let unit = Math.min(w / 480, h / 300);
  c.translate(w / 2, h / 2);
  c.scale(unit, unit);
  const circle = (x, y, r, color, sw = 0) => {
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      if (sw) {
        c.lineWidth = sw;
        c.strokeStyle = color;
        c.stroke();
      } else {
        c.fillStyle = color;
        c.fill();
      }
    },
    line = (pts, color, width = 2) => {
      c.beginPath();
      pts.forEach((p) => c.lineTo(...p));
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke();
    },
    gradient = (g, colors) => {
      colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
      return g;
    },
    linear = (x, y, X, Y, ...colors) =>
      gradient(c.createLinearGradient(x, y, X, Y), colors),
    halo = (x, y, r, col) =>
      circle(
        x,
        y,
        r,
        gradient(c.createRadialGradient(x, y, 0, x, y, r), [
          col,
          "transparent",
        ]),
      ),
    metal = (r) =>
      linear(
        -r,
        -r,
        r,
        r,
        "#060613",
        "#afb4ca",
        "#4d5170",
        "#101320",
        "#707692",
        "#15141e",
      ),
    many = (n, fn) => {
      for (let i = 0; i < n; i++) fn((i / n) * tau, i);
    };
  if (id === 7) {
    planet ??= texture();
    c.rotate(-0.31);
    c.scale(live ? 0.84 : 1, live ? 0.84 : 1);
    halo(0, 0, 202, "#bb77ffb0");
    for (let half = 1; half >= 0; half--) {
      if (!half) {
        c.save();
        c.scale(1, 0.916);
        c.shadowColor = "#ecd2ff";
        c.shadowBlur = 9;
        c.drawImage(planet, -96, -96, 192, 192);
        c.restore();
      }
      c.save();
      c.scale(1, 0.24);
      for (let j = 106; j < 225; j += 0.65) {
        if ((j > 181 && j < 191) || (j > 214 && j < 220)) continue;
        c.beginPath();
        c.arc(0, 0, j, half * pi, (half + 1) * pi);
        c.lineWidth = 0.95;
        c.globalAlpha =
          (0.66 + 0.22 * Math.sin(j * 2.52) + 0.12 * Math.cos(j * 1.43)) *
          (j < 138 ? 0.48 : j > 191 ? 0.7 : 1);
        c.strokeStyle = linear(
          -210,
          0,
          220,
          0,
          "#be95ef",
          "#fff1db",
          "#e3bfc9",
          "#8b75b4",
          "#c6acf5",
        );
        c.stroke();
      }
      c.globalAlpha = 1;
      c.restore();
      if (live) {
        let r = a / 630,
          phase = ((t * b * 3600) / Math.sqrt(a ** 3 / 37931000)) % tau;
        c.beginPath();
        c.ellipse(0, 0, r, r * 0.24, 0, half * pi, (half + 1) * pi);
        c.strokeStyle = "#ebfdff";
        c.lineWidth = 1.4;
        c.stroke();
        if (Math.floor(phase / pi) === half) {
          c.shadowBlur = 14;
          c.shadowColor = "white";
          circle(r * Math.cos(phase), r * 0.24 * Math.sin(phase), 5, "white");
          c.shadowBlur = 0;
        }
      }
    }
  } else if (id === 1) {
    c.rotate(0.32);
    c.translate(0, -31);
    let power = Math.min(1, Math.sqrt((a * a) / b) / 3.9);
    halo(0, 0, 180, "rgba(255,146,30," + power * 0.93 + ")");
    c.beginPath();
    c.moveTo(-37, 87);
    c.bezierCurveTo(-38, 54, -79, 46, -79, -15);
    c.bezierCurveTo(-79, -119, 79, -119, 79, -15);
    c.bezierCurveTo(79, 46, 38, 54, 37, 87);
    c.closePath();
    c.fillStyle = linear(
      -80,
      0,
      80,
      0,
      "#fffffff0",
      "#ffd59226",
      "#ffffff04",
      "#ffd39640",
      "#fffddfc9",
    );
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = "#fce2bac9";
    c.stroke();
    line(
      [
        [-14, 84],
        [-23, 36],
        [-35, -15],
      ],
      "#cab3a2",
      3,
    );
    line(
      [
        [14, 84],
        [23, 36],
        [35, -15],
      ],
      "#cab3a2",
      3,
    );
    c.shadowColor = "#ffad3c";
    c.shadowBlur = 30 * power;
    line(
      [
        [-35, -15],
        [-21, 9],
        [-7, -15],
        [7, 9],
        [21, -15],
        [35, 9],
        [35, -15],
      ],
      a ? "#fff7be" : "#635047",
      4,
    );
    c.shadowBlur = 0;
    if (a > 0) {
      let pts = [
        [-14, 84],
        [-23, 36],
        [-35, -15],
        [-21, 9],
        [-7, -15],
        [7, 9],
        [21, -15],
        [35, 9],
        [35, -15],
        [23, 36],
        [14, 84],
      ];
      many(4, (_, i) => {
        let f = (((t * a) / b) * 3 + i * 2.5) % 10,
          j = Math.floor(f),
          k = f - j;
        circle(
          pts[j][0] * (1 - k) + pts[j + 1][0] * k,
          pts[j][1] * (1 - k) + pts[j + 1][1] * k,
          2.8,
          "#fff",
        );
      });
    }
    halo(0, -4, 73, "rgba(255,205,81," + power + ")");
    for (let j = 0; j < 6; j++) {
      c.fillStyle = linear(
        -39,
        0,
        39,
        0,
        "#19172a",
        "#848396",
        "#fff3d7",
        "#625866",
        "#1d1e2c",
      );
      c.beginPath();
      c.roundRect(-39 + j, 82 + j * 10, 78 - 2 * j, 12, 6);
      c.fill();
    }
    line(
      [
        [-17, 146],
        [17, 146],
      ],
      "#ac9d9c",
      9,
    );
  } else if (id === 2) {
    let delta = Math.sin(t * a * 0.021) * b * 0.09;
    c.save();
    c.rotate(-0.24);
    c.scale(0.87, 1);
    for (let j = 30; j >= 0; j -= 2) circle(j * 0.7, j * 0.28, 120, metal(120));
    circle(0, 0, 118, "#0a1323");
    circle(0, 0, 115, "#68e1fa", 1.5);
    many(8, (x) => circle(107 * Math.cos(x), 107 * Math.sin(x), 4, metal(107)));
    circle(0, 0, 100, metal(110));
    circle(
      0,
      0,
      96,
      gradient(c.createRadialGradient(0, 0, 40, 0, 0, 96), [
        "#070918",
        "#254053",
        "#101326",
        "#303442",
        "#09091a",
      ]),
    );
    for (let r = 43; r < 84; r += 4) circle(0, 0, r, "#89cad331", 1);
    circle(
      delta,
      0,
      40,
      gradient(c.createRadialGradient(-17, -19, 1, 0, 0, 41), [
        "#b5f6ff",
        "#39808c",
        "#101a2b",
        "#010515",
      ]),
    );
    for (let r = 48 + ((t * 70) % (23000 / a)); r < 198; r += 23000 / a)
      circle(0, 0, r, "rgba(99,235,255," + (b / 100) * (1 - r / 198) + ")", 2);
    c.restore();
  } else if (id === 3) {
    let v = (a * b) / (a - b),
      k = Math.min(195 / a, 195 / v, (6.5 * a) / v),
      x = -a * k,
      X = v * k,
      y = (-61 * k) / 4,
      Y = (-y * v) / a;
    line(
      [
        [-228, 0],
        [228, 0],
      ],
      "#cbdfff65",
      1,
    );
    for (let f of [-1, 1]) circle(f * b * k, 0, 4, "#f098e6");
    c.beginPath();
    c.ellipse(0, 0, 29, 121, 0, 0, tau);
    c.fillStyle = linear(
      -30,
      0,
      30,
      0,
      "#fff1ff",
      "#a27bf875",
      "#7eeaff2b",
      "#ecdbff",
    );
    c.fill();
    c.strokeStyle = "#e7c4ff";
    c.stroke();
    for (let [px, py] of [
      [x, y],
      [X, Y],
    ]) {
      line(
        [
          [px, 0],
          [px, py],
        ],
        "#faf9ff",
        4,
      );
      let d = Math.sign(py) * Math.min(Math.abs(py) / 2, 12);
      line(
        [
          [px - 7, py - d],
          [px, py],
          [px + 7, py - d],
        ],
        "white",
        3,
      );
    }
    for (let [j, col] of [
      [y, "#ff9ac6"],
      [0, "#91faff"],
    ]) {
      c.shadowColor = col;
      c.shadowBlur = 11;
      line(
        [
          [x, y],
          [0, j],
          [X, Y],
        ],
        col,
        2,
      );
      let f = t % 2;
      circle(
        f < 1 ? x * (1 - f) : X * (f - 1),
        f < 1 ? y + (j - y) * f : j + (Y - j) * (f - 1),
        3,
        "white",
      );
    }
  } else if (id === 4) {
    let R = a * 1.86,
      r = b * 1.86;
    for (let d of [-1, 1]) {
      let an = Math.asin((R - r) / 232);
      line(
        [
          [-116 + R * Math.sin(an), d * R * Math.cos(an)],
          [116 + r * Math.sin(an), d * r * Math.cos(an)],
        ],
        "#adc1df",
        5,
      );
    }
    for (let [x, n, rad, angle] of [
      [-116, a, R, t],
      [116, b, r, (t * a) / b],
    ]) {
      c.save();
      c.translate(x, 0);
      c.rotate(angle);
      many(n, (th) => {
        line(
          [
            [Math.cos(th) * (rad - 4), Math.sin(th) * (rad - 4)],
            [Math.cos(th) * (rad + 5), Math.sin(th) * (rad + 5)],
          ],
          "#bdc9de",
          5,
        );
      });
      circle(0, 0, rad - 6, metal(rad), 13);
      many(5, (th) =>
        line(
          [
            [0, 0],
            [Math.cos(th) * (rad - 7), Math.sin(th) * (rad - 7)],
          ],
          "#61749e",
          11,
        ),
      );
      circle(0, 0, 17, metal(19));
      circle(0, 0, 7, "#0a0c18");
      circle(rad - 7, 0, 5, "#6af1ff");
      c.restore();
    }
  } else if (id === 5) {
    c.translate(0, -108);
    let len = 65 + a * 0.86;
    line(
      [
        [-73, 0],
        [73, 0],
      ],
      metal(70),
      13,
    );
    c.beginPath();
    c.arc(0, 0, len, 1.1, 2.04);
    c.strokeStyle = "#ffdc9966";
    c.stroke();
    c.rotate(0.23 * Math.cos(t * Math.sqrt((b * 100) / a)));
    line(
      [
        [0, 0],
        [0, len],
      ],
      "#fedaa6",
      4,
    );
    circle(0, 0, 12, metal(15));
    circle(
      0,
      len,
      32,
      gradient(c.createRadialGradient(-14, len - 15, 1, 0, len, 34), [
        "#fffec8",
        "#f5ae48",
        "#6c3916",
        "#eda967",
      ]),
    );
  } else {
    c.rotate(-0.13);
    c.fillStyle = linear(
      0,
      -60,
      0,
      60,
      "#bb8557",
      "#3e1b17",
      "#632f25",
      "#361815",
    );
    c.fillRect(-240, -60, 480, 120);
    many(12, (_, j) =>
      line(
        [
          [-227 + j * 39, -60],
          [-227 + j * 39, 60],
        ],
        "#b99e83",
        3,
      ),
    );
    for (let y of [-44, -23, 23, 44])
      line(
        [
          [-240, y],
          [240, y],
        ],
        "#ffefc7aa",
        2,
      );
    let n = a * 5.7;
    line(
      [
        [-215, 0],
        [215, 0],
      ],
      "#f5eee877",
      2,
    );
    c.shadowColor = "#59ffb4";
    c.shadowBlur = 14;
    line(
      Array.from({ length: 140 }, (_, j) => [
        215 - (n * j) / 139,
        31 * Math.sin((j * pi) / 139) * Math.sin(((t * 50) / a) * Math.sqrt(b)),
      ]),
      "#83ffc7",
      4,
    );
    circle(215 - n, 0, 8, "white");
  }
  c.restore();
}
