import { stories } from "./stories.js";
import { labs } from "./labs.js";
// Each layer uses its own local bounds. A single blend factor moves the assembly
// into a four-part study layout without slicing or stretching a bitmap.
export function layers(
  cv,
  id,
  t,
  spread = 0,
  active = -1,
  a = labs[id][5][3],
  b = labs[id][6][3],
  labels = true,
  zoom = 0,
) {
  const c = cv.getContext("2d"),
    w = cv.width,
    h = cv.height,
    S = Math.sin,
    C = Math.cos,
    P = Math.PI,
    U = P * 2,
    hue = labs[id][3];
  c.clearRect(0, 0, w, h);
  c.save();
  c.translate(w / 2, h / 2);
  c.scale(w / 520, h / 325);
  c.lineJoin = "round";
  c.lineCap = "round";
  const many = (n, fn) => {
    for (let k = 0; k < n; k++) fn(k, (k * U) / n);
  };
  const line = (pts, col, width = 2) => {
    c.beginPath();
    pts.forEach((p) => c.lineTo(...p));
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke();
  };
  function fill(col, sw = 0) {
    if (sw) {
      c.lineWidth = sw;
      c.strokeStyle = col;
      c.stroke();
    } else {
      c.fillStyle = col;
      c.fill();
    }
  }
  function rect(x, y, w, h, col, r = 4, sw = 0) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    fill(col, sw);
  }
  function oval(x, y, r, col, v = r, sw = 0) {
    c.beginPath();
    c.ellipse(x, y, r, v, 0, 0, U);
    fill(col, sw);
  }
  function grad(x, y, X, Y, ...cols) {
    let g = c.createLinearGradient(x, y, X, Y);
    cols.forEach((v, i) => g.addColorStop(i / (cols.length - 1), v));
    return g;
  }
  const chrome = (x, w) =>
      grad(
        x,
        0,
        x + w,
        0,
        "#24233d",
        "#ddedf9",
        "#777c9c",
        "#393850",
        "#b9c5e8",
        "#37324e",
      ),
    gold = (x, w) =>
      grad(
        x,
        0,
        x + w,
        0,
        "#7b3614",
        "#ffc67c",
        "#fff1cc",
        "#d56e30",
        "#753019",
      );
  function glow(x, y, r, color = hue) {
    c.save();
    c.shadowBlur = 18;
    c.shadowColor = color;
    oval(x, y, r, color);
    c.restore();
  }
  function arrow(x, y, X, Y, col) {
    line(
      [
        [x, y],
        [X, Y],
      ],
      col,
      2.5,
    );
    let angle = Math.atan2(Y - y, X - x);
    for (let d of [-0.55, 0.55])
      line(
        [
          [X, Y],
          [X - 8 * C(angle + d), Y - 8 * S(angle + d)],
        ],
        col,
        2.5,
      );
  }
  function path(points, u, col) {
    let f = (((u % 1) + 1) % 1) * (points.length - 1),
      n = Math.floor(f),
      q = f - n;
    glow(
      points[n][0] * (1 - q) + points[n + 1][0] * q,
      points[n][1] * (1 - q) + points[n + 1][1] * q,
      2.5,
      col,
    );
  }
  const parts = [];
  function add(n, x, y, z, fn) {
    parts.push({ n, x, y, z, fn });
  }
  const sky = "#88ecff",
    white = "#f5f3ff",
    pink = "#ff8fc9";
  if (id === 1) {
    add(3, 0, -32, 0.58, () => {
      c.beginPath();
      c.moveTo(-38, 58);
      c.bezierCurveTo(-37, 20, -87, 12, -87, -56);
      c.bezierCurveTo(-87, -154, 87, -154, 87, -56);
      c.bezierCurveTo(87, 12, 37, 20, 38, 58);
      c.closePath();
      fill(
        grad(-87, 0, 87, 0, "#ffc9729c", "#ffeabe1c", "#fff1c008", "#ffdf9677"),
      );
      fill("#fff0c999", 1.6);
      c.beginPath();
      c.arc(0, -47, 71, 3.6, 4.3);
      fill("#fffdf08a", 5);
    });
    add(1, 0, 20, 0.82, () => {
      for (let d of [-1, 1]) {
        let pts = [
          [d * 13, 76],
          [d * 17, 29],
          [d * 38, -40],
        ];
        line(pts, chrome(-42, 84), 3);
        if (a) path(pts, (d * t * 0.15 * a) / b, white);
      }
    });
    add(2, 0, -40, 1.47, () => {
      let pts = Array.from({ length: 121 }, (_, j) => [
        -38 + (j * 76) / 120,
        -40 + 7 * S((j * P) / 5),
      ]);
      c.shadowColor = "#ff9833";
      c.shadowBlur = a ? 24 : 0;
      line(pts, a ? "#ff983b" : "#988974", 5);
      line(pts, a ? "#fff5bf" : "#73666a", 1.6);
      if (a)
        many(8, (_, v) => {
          let k = (t * 0.65) % 1;
          c.globalAlpha = (1 - k) * 0.7;
          line(
            [
              [(46 + k * 24) * C(v), -40 + (16 + k * 22) * S(v)],
              [(57 + k * 24) * C(v), -40 + (26 + k * 22) * S(v)],
            ],
            hue,
            2,
          );
        });
    });
    add(0, 0, 87, 1.12, () => {
      rect(-22, 101, 44, 21, "#151625");
      rect(-15, 119, 30, 8, gold(-15, 30));
      many(6, (j) =>
        rect(-40 + j, 55 + j * 9, 80 - j * 2, 10, chrome(-40, 80)),
      );
    });
  } else if (id === 2) {
    let d = S(t * a * 0.021) * b * 0.12;
    function disk(x, ry, r, col) {
      oval(x, 0, r, col, ry);
    }
    add(0, -126, 0, 0.58, () => {
      many(49, (j) =>
        disk(
          -159 + j,
          84,
          32,
          grad(0, -82, 0, 82, "#58587c", "#bbbfd1", "#24233b", "#100f1f"),
        ),
      );
      disk(-110, 84, 33, chrome(-143, 66));
      disk(-110, 43, 17, "#0a0b19");
      disk(-110, 27, 10, chrome(-120, 20));
    });
    add(1, -74, 0, 0.89, () => {
      many(19, (j) => {
        let x = -112 + 3.6 * j + d;
        oval(x, 0, 13, gold(x - 13, 26), 40, 3);
      });
      line(
        [
          [-74, 39],
          [-76, 46],
          [-108, 48],
        ],
        "#c78155",
      );
    });
    add(2, 18, 0, 0.45, () => {
      let x = -47 + d;
      c.beginPath();
      c.moveTo(x, -34);
      c.lineTo(66, -117);
      c.lineTo(66, 117);
      c.lineTo(x, 34);
      c.closePath();
      fill(grad(0, -117, 0, 117, "#3f4966", "#838fb1", "#171a36", "#0a0b13"));
      disk(66, 117, 43, chrome(23, 86));
      disk(66, 107, 39, grad(0, -107, 0, 107, "#101225", "#3e5972", "#121623"));
      disk(69 + d, 44, 17, chrome(52 + d, 34));
      oval(66, 0, 43, hue, 117, 2);
    });
    add(3, 156, 0, 0.62, () => {
      many(13, (j) =>
        many(13, (k) => {
          let x = 120 + j * 9;
          oval(
            x + b * 0.055 * S((5 * t * a) / 300 - (j * a) / 400),
            k * 12 - 72,
            1.65,
            sky,
          );
        }),
      );
    });
  } else if (id === 3) {
    let f = 76;
    add(0, -152, -38, 1.15, () => {
      line(
        [
          [-209, 0],
          [-99, 0],
        ],
        "#9194b7",
      );
      arrow(-152, 0, -152, -76, white);
      oval(-152, -76, 4, hue);
    });
    add(1, 0, 0, 0.49, () => {
      oval(
        0,
        0,
        24,
        grad(-24, 0, 24, 0, "#e7fbff", "#96daef52", "#9473ff26", "#ebbfff"),
        111,
      );
      oval(0, 0, 24, sky, 111, 1.6);
      let pts = [
        [-152, -76],
        [0, 0],
        [152, 76],
      ];
      line(pts, sky);
      path(pts, t * 0.38, white);
    });
    add(2, 0, -10, 0.57, () => {
      line(
        [
          [-198, 0],
          [198, 0],
        ],
        "#ffffff50",
        1,
      );
      let pts = [
        [-152, -76],
        [0, -76],
        [152, 76],
      ];
      line(pts, pink);
      path(pts, t * 0.38, white);
      for (let d of [-1, 1]) glow(f * d, 0, 4, pink);
    });
    add(3, 153, 33, 1, () => {
      rect(148, -21, 8, 118, "#fffbfc33");
      arrow(152, 0, 152, 76, white);
      glow(152, 76, 4, pink);
    });
  } else if (id === 4) {
    const gear = (x, n, r, v) => {
      c.save();
      c.translate(x, 0);
      c.rotate(v);
      many(n, (_, k) =>
        line(
          [
            [(r - 3) * C(k), (r - 3) * S(k)],
            [(r + 4) * C(k), (r + 4) * S(k)],
          ],
          white,
          5,
        ),
      );
      oval(0, 0, r - 6, chrome(-r, r * 2), r - 6, 11);
      many(5, (_, k) =>
        line(
          [
            [0, 0],
            [(r - 7) * C(k), (r - 7) * S(k)],
          ],
          "#798cb0",
          9,
        ),
      );
      oval(0, 0, 15, chrome(-15, 30));
      glow(0, -r + 6, 4, sky);
      c.restore();
    };
    add(1, -109, 0, 0.55, () => gear(-109, 42, 87, t));
    add(3, 109, 0, 1.18, () => gear(109, 18, 37, (t * 42) / 18));
    add(2, 0, -5, 0.45, () => {
      for (let d of [-1, 1]) {
        line(
          [
            [-89, 85 * d],
            [117, 36 * d],
          ],
          "#778099",
          5,
        );
        many(18, (j) => {
          let u = (((j / 18 + d * t * 0.412) % 1) + 1) % 1;
          oval(-89 + 206 * u, d * (85 - 49 * u), 3, sky);
        });
      }
    });
    add(0, -109, 0, 0.51, () => {
      c.translate(-109, 0);
      c.rotate(t);
      rect(-7, -103, 14, 111, chrome(-7, 14));
      rect(-23, -110, 46, 12, hue);
      oval(0, 0, 11, "#292f44");
    });
  } else if (id === 5) {
    let phase = t * Math.sqrt(9.81 / 0.9),
      x = (k) => 175 * S(0.39 * C(k)),
      y = (k) => -91 + 175 * C(0.39 * C(k));
    add(3, 0, 65, 1, () => {
      many(50, (j) => {
        c.globalAlpha = 1 - j / 50;
        oval(x(phase - j * 0.042), y(phase - j * 0.042), 3, hue);
      });
    });
    add(1, 0, -6, 0.58, () =>
      line(
        [
          [0, -91],
          [x(phase), y(phase)],
        ],
        hue,
        5,
      ),
    );
    add(0, 0, -91, 1, () => {
      rect(-83, -114, 166, 14, chrome(-83, 166));
      oval(0, -91, 15, chrome(-15, 30));
      oval(0, -91, 6, "#12111a");
    });
    add(2, 0, 78, 0.83, () => {
      let X = x(phase),
        Y = y(phase),
        g = c.createRadialGradient(X - 10, Y - 12, 0, X, Y, 31);
      ["#fffae3", "#fac25e", "#733a17", "#ffb759"].forEach((v, i) =>
        g.addColorStop(i / 3, v),
      );
      oval(X, Y, 31, g);
    });
  } else if (id === 6) {
    let pts = (m) =>
      Array.from({ length: 121 }, (_, j) => [
        -154 + j * 3,
        42 * S((P * j) / 120) * m,
      ]);
    add(0, 0, 0, 0.46, () => {
      rect(
        -216,
        -62,
        432,
        124,
        grad(0, -62, 0, 62, "#a67352", "#482323", "#29151a"),
      );
      many(12, (j) => rect(-195 + j * 34, -62, 3, 124, "#bcb9ae"));
      for (let y of [-46, -26, 25, 45])
        line(
          [
            [-216, y],
            [216, y],
          ],
          "#eacfac",
          1.5,
        );
      oval(-154, 0, 8, white);
    });
    add(1, 206, 0, 0.74, () => {
      rect(192, -80, 28, 160, chrome(192, 28));
      many(5, (j) => oval(206, j * 23 - 46, 5, "#191829"));
    });
    add(3, 24, 0, 0.5, () => {
      c.setLineDash([4, 5]);
      for (let d of [-1, 1]) line(pts(d), "#ceffefac", 1.5);
    });
    add(2, 24, 0, 0.5, () => {
      line(pts(S(6 * t)), hue, 3);
      glow(26, 42 * S(6 * t), 4, white);
    });
  } else if (id === 7) {
    let r1 = 140,
      r2 = 211,
      angle = t * 0.9;
    add(0, 0, 0, 0.68, () => {
      oval(
        0,
        0,
        79,
        grad(-60, -54, 47, 65, "#ffdfaf", "#bf8895", "#584979", "#15122e"),
        73,
      );
      c.beginPath();
      c.ellipse(0, 0, 79, 73, 0, 0, U);
      c.clip();
      many(49, (j) => {
        let y = j * 3 - 72;
        line(
          [
            [-85, y],
            [85, y],
          ],
          j % 3 ? "#ffd8b01c" : "#371b3f25",
          2,
        );
      });
    });
    for (let [j, r, col] of [
      [1, r1, "#ffcc89"],
      [2, r2, "#c596ff"],
    ])
      add(j, 0, 0, 92 / r, () => {
        c.rotate(-0.29);
        many(30, (k) =>
          oval(
            0,
            0,
            r + k * 0.8 - 10,
            col + "72",
            (r + k * 0.8 - 10) * 0.32,
            0.8,
          ),
        );
        many(60, (k, v) => {
          let f = v + angle * (r1 / (r + (k % 9))) ** 1.5;
          oval((r + (k % 9)) * C(f), (r + (k % 9)) * 0.32 * S(f), 1.4, white);
        });
      });
    add(3, 0, 0, 0.45, () => {
      c.rotate(-0.29);
      for (let r of [r1, r2]) {
        let f = angle * (r1 / r) ** 1.5;
        oval(0, 0, r, "#ffffff80", r * 0.32, 1);
        glow(r * C(f), r * 0.32 * S(f), 6, r === r1 ? "#ffcc89" : "#c596ff");
      }
    });
  } else if (id === 8) {
    add(3, 0, 50, 0.51, () => {
      rect(-148, -43, 296, 150, chrome(-148, 296));
      rect(-140, -36, 280, 136, "#122643");
      for (let d of [-1, 1]) {
        line(
          [
            [25 * d, 94],
            [25 * d, 130],
            [124 * d, 130],
          ],
          d === 1 ? "#ff8377" : sky,
          5,
        );
        rect(d * 123 - 9, 124, 18, 12, chrome(d * 123 - 9, 18));
      }
    });
    add(1, 0, 12, 0.63, () => {
      rect(-143, -65, 286, 155, "#acc3d9");
      many(18, (j) => {
        let x = -140 + (j % 6) * 47,
          y = -62 + Math.floor(j / 6) * 51;
        rect(
          x,
          y,
          45,
          49,
          grad(x, y, x + 45, y + 49, "#1659a0", "#0e224d", "#3376bc"),
        );
        many(11, (k) =>
          line(
            [
              [x + 2 + k * 4, y + 3],
              [x + 2 + k * 4, y + 47],
            ],
            "#86bdff80",
            0.6,
          ),
        );
      });
    });
    add(2, 0, 10, 0.62, () => {
      many(6, (j) => {
        let x = -118 + j * 47;
        line(
          [
            [x, -58],
            [x, 81],
          ],
          "#c3e6ff",
          2,
        );
        if (a)
          glow(x, -58 + 139 * (((t * a * b) / 18000 + j * 0.24) % 1), 3, sky);
      });
      line(
        [
          [-118, 81],
          [117, 81],
        ],
        white,
      );
    });
    add(0, 0, -40, 0.48, () => {
      rect(
        -150,
        -75,
        300,
        154,
        grad(-150, -75, 150, 79, "#eaffff73", "#cfe1ff07", "#ffffff30"),
      );
      rect(-150, -75, 300, 154, "#cfedffbd", 5, 2);
      many(7, (j) => {
        c.globalAlpha = a / 1000;
        let y = -149 + 85 * ((t * 0.64 + j * 0.18) % 1);
        line(
          [
            [-93 + j * 38, y],
            [-103 + j * 38, y + 25],
          ],
          "#ffe5a6",
          2.6,
        );
      });
    });
  } else if (id === 9) {
    add(1, 0, 0, 0.56, () => {
      rect(-119, -90, 238, 180, chrome(-119, 238), 19, 31);
      many(6, (j) =>
        rect(
          -130 + j * 5,
          -101 + j * 5,
          260 - 10 * j,
          202 - 10 * j,
          "#151b3477",
          18,
          1,
        ),
      );
    });
    for (let [j, x, n] of [
      [0, -119, a],
      [3, 119, b],
    ])
      add(j, x, 0, 0.83, () => {
        let count = 5 + Math.round(n / 12);
        many(count, (k) => {
          let y = -55 + (k * 110) / count;
          oval(x, y, 44, gold(x - 44, 88), 10, 6);
          oval(x, y, 44, "#ffdba670", 10, 1);
        });
        for (let d of [-1, 1])
          line(
            [
              [x, d * 56],
              [x * 1.6, d * 56],
            ],
            "#e4a374",
            4,
          );
      });
    add(2, 0, 0, 0.54, () => {
      let pts = [
        [-119, -90],
        [119, -90],
        [119, 90],
        [-119, 90],
        [-119, -90],
      ];
      line(pts, "#a9eeff88", 2);
      many(16, (j) => path(pts, j / 16 + S(t * 3) * 0.2, sky));
    });
  } else if (id === 10) {
    let push = (1 - C(2 * t)) * 25,
      y = -66 + push,
      Y = -28 - (push * 10) / b,
      R = 24 * Math.sqrt(b / 10);
    add(1, 0, 22, 0.52, () => {
      let pts = [
        [-120, y],
        [-120, 95],
        [108, 95],
        [108, Y],
      ];
      line(pts, "#3bd6ef80", 24);
      rect(-144, y, 48, 95 - y, "#1ad8ef77");
      rect(108 - R, Y, 2 * R, 95 - Y, "#1ad8ef77");
      many(15, (j) => path(pts, j / 15 + push / 500, sky));
    });
    for (let [j, x, r, h] of [
      [0, -120, 24, y],
      [2, 108, R, Y],
    ])
      add(j, x, -24, 0.425, () => {
        for (let d of [-1, 1]) rect(x + d * r - 3, -85, 6, 185, "#b4d3ea");
        rect(x - 9, h - 55, 18, 55, chrome(x - 9, 18));
        rect(x - r, h - 10, r * 2, 18, chrome(x - r, r * 2));
        if (!j) arrow(x, h - 60 - a * 0.16, x, h - 58, hue);
      });
    add(3, 108, -119, 0.85, () => {
      rect(31, Y - 64, 154, 13, chrome(31, 154));
      rect(
        62,
        Y - 93,
        92,
        29,
        grad(62, Y - 90, 154, Y - 60, "#ad93ff", "#50388d"),
      );
      line(
        [
          [80, Y - 90],
          [80, Y - 67],
        ],
        white,
      );
    });
  } else if (id === 11) {
    let k = Math.sqrt(b / a),
      shift = 35 * C(k * t),
      y = 57 + shift;
    add(0, 0, -115, 1.25, () => {
      rect(-72, -129, 144, 22, chrome(-72, 144));
      for (let d of [-1, 1]) oval(55 * d, -118, 6, "#0f1022");
    });
    add(1, 0, -26, 0.51, () => {
      line(
        Array.from({ length: 350 }, (_, j) => [
          36 * S((j * U) / 35),
          -108 + ((108 + y) * j) / 350 + 6 * C((j * U) / 35),
        ]),
        chrome(-36, 72),
        7,
      );
    });
    add(2, 0, 77, 0.82, () => {
      rect(
        -35 - a * 3,
        y,
        70 + a * 6,
        42,
        grad(-40, y, 40, y + 42, "#f7d5ff", "#9b56ce", "#311a70"),
        7,
      );
      c.font = "bold 15px sans-serif";
      c.textAlign = "center";
      c.fillStyle = white;
      c.fillText(a + " kg", 0, y + 26);
    });
    add(3, 0, 57, 0.8, () => {
      c.setLineDash([4, 6]);
      line(
        [
          [-112, 57],
          [112, 57],
        ],
        "#ffffff8c",
        1.5,
      );
      c.setLineDash([]);
      if (Math.abs(shift) > 2) arrow(78, y, 78, 57, hue);
    });
  }
  for (let { n, x, y, z, fn } of parts) {
    c.save();
    let tx = (n % 2 ? 1 : -1) * 125,
      ty = (n < 2 ? -1 : 1) * 76 - 12;
    if (zoom && n !== active && zoom >= 1) {
      c.restore();
      continue;
    }
    let scale = 1 + (z - 1) * spread;
    if (n === active) {
      tx *= 1 - zoom;
      ty *= 1 - zoom;
      scale *= 1 + 1.22 * zoom;
    }

    c.translate(tx * spread, ty * spread);
    c.scale(scale, scale);
    c.translate(-x * spread, -y * spread);
    if (active >= 0 && active !== n) c.globalAlpha = 0.28 * (1 - zoom);
    fn();
    c.restore();
  }
  if (labels && spread > 0.82 && zoom < 0.01)
    for (let n = 0; n < 4; n++) {
      let x = (n % 2 ? 1 : -1) * 125,
        y = (n < 2 ? -1 : 1) * 76;
      c.save();
      c.globalAlpha = (spread - 0.82) / 0.18;
      rect(
        x - 115,
        y - 72,
        230,
        143,
        active === n ? hue + "18" : "#ffffff03",
        12,
      );
      rect(x - 115, y - 72, 230, 143, active === n ? hue : "#ffffff22", 12, 1);
      c.fillStyle = active === n ? hue : white;
      c.font = "500 12px s, sans-serif";
      c.textAlign = "center";
      c.fillText("0" + (n + 1) + "   " + stories[id][n][0], x, y + 61);
      c.restore();
    }
  c.restore();
}
