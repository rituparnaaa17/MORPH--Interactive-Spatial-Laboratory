// Orthographic projection. Distances are in model units along the motor shaft.
export function draw(c, w, h, s) {
  const mobile = w <= 800,
    p = s.split,
    focus = s.focus,
    small = mobile && s.panel,
    pi = Math.PI,
    tau = pi * 2;
  const area = mobile ? h - (small ? 370 : 272) : h - 145;
  const cx = mobile ? w * 0.48 : w * (s.panel ? 0.62 : 0.558),
    cy = (mobile ? (small ? 15 : 101) : 10) + area * 0.5;
  const a = s.yaw,
    b = s.pitch,
    C = Math.cos(a),
    S = Math.sin(a),
    D = Math.sin(b),
    E = Math.cos(b);
  const u =
    Math.min(
      area / (focus >= 0 ? 4.75 : 5.15),
      (mobile ? w * 0.81 : w * (s.panel ? 0.48 : 0.56)) / (4.25 + 4.75 * p),
    ) * s.zoom;
  const steel = [
      "#676881",
      "#f4f6ff",
      "#9495af",
      "#5c5c79",
      "#282742",
      "#9394b0",
      "#424158",
    ],
    dark = [
      "#15152a",
      "#64647b",
      "#292943",
      "#111224",
      "#070815",
      "#393956",
      "#19192d",
    ],
    edge = ["#d1bfff", "#696781", "#36314e", "#151423", "#4d4969", "#b4aff2"],
    purple = ["#6a3fee", "#e1ccff", "#a175ff", "#653ad3", "#bdaaff"],
    copper = ["#813619", "#ffb66d", "#ffdeb6", "#cd682f", "#7f321e", "#f99e56"];
  c.clearRect(0, 0, w, h);
  c.save();
  c.translate(cx, cy);
  c.scale(u, u);
  function grad(colors, x, y, X, Y) {
    let g = c.createLinearGradient(x, y, X, Y);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function ring(x, y, rx, ry, color, l = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, tau);
    if (l) {
      c.strokeStyle = color;
      c.lineWidth = l;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  function line(points, color, l) {
    c.strokeStyle = color;
    c.lineWidth = l;
    c.beginPath();
    points.forEach((v) => c.lineTo(...v));
    c.stroke();
  }
  function repeat(n, fn) {
    for (let i = 0; i < n; i++) fn((i * tau) / n, i);
  }
  const Z = [0.5, 0, -0.38, -0.74, -0.82, -0.95, -1.34, 0].map(
    (z, i) => z + [3.55, 2.28, 1.05, 0.34, -0.69, -1.7, -2.65, 0][i] * p,
  );
  let selected = focus >= 0,
    motor = s.motor || [5].includes(focus);
  let origin = selected ? Z[focus] : -0.24;
  const mag = selected
    ? [1, 1.1, 1, 5, 3.4, 2.1, 2.15, 1.3][focus]
    : motor
      ? 2.55
      : 1;
  let y0 = focus === 7 ? -1.4 : selected || motor ? 0 : -0.5;
  if (!selected && !motor) {
    let y = 1.99 * E - 0.4 * D;
    let glow = c.createRadialGradient(0, y, 0, 0, y, 2.8);
    glow.addColorStop(0, "#a286ff55");
    glow.addColorStop(1, "#7857ff00");
    c.save();
    c.translate(0, y);
    c.scale(1, 0.19);
    ring(0, 0, 2.8, 2.8, glow);
    c.restore();
    for (let r of [1.35, 1.6, 2.47, 2.55])
      ring(0, y, r, r * 0.145, "#ae94ff48", 0.007);
    repeat(120, (t, i) =>
      line(
        [
          [2.47 * Math.cos(t), y + 0.358 * Math.sin(t)],
          [
            (i % 5 ? 2.51 : 2.55) * Math.cos(t),
            y + (i % 5 ? 0.364 : 0.37) * Math.sin(t),
          ],
        ],
        i % 5 ? "#b897ff66" : "#ded7ff99",
        0.008,
      ),
    );
    ring(0.03, y, 1.18, 0.16, "#050611bb");
  }
  c.scale(mag, mag);
  function pt(x, y, z) {
    return [
      x * C - (z - origin) * S,
      (y + y0) * E + (x * S + (z - origin) * C) * D,
    ];
  }
  function plane(z, fn, r = 0) {
    c.save();
    c.translate(...pt(0, 0, z));
    c.transform(C, S * D, 0, E, 0, 0);
    c.rotate(r);
    fn();
    c.restore();
  }
  function drum(z, r, d, palette, face = palette) {
    let n = Math.ceil(d * 72) + 1,
      sign = Math.sign(C) || 1;
    let shade = grad(palette, -0.3 * r, -r, 0.26 * r, r);
    for (let k = 0; k <= n; k++) {
      let v = z + sign * d * (k / n - 0.5);
      plane(v, () =>
        ring(0, 0, r, r, k === n ? grad(face, -r, -r, r, r) : shade),
      );
    }
    plane(z + sign * d * 0.5, () => ring(0, 0, r, r, "#e4deff66", 0.009));
  }
  function stand() {
    let [x, y] = pt(0, 2.4, -0.58);
    for (let i = 12; i >= 0; i--)
      ring(
        x,
        y + i * 0.009,
        1.13,
        0.14 + Math.abs(D) * 0.37,
        i === 0
          ? grad(dark, -0.8, y - 0.3, 1, y + 0.2)
          : i === 6
            ? "#ad8cff"
            : grad(steel, -1, y, 1, y),
      );
    let col = grad(dark, x - 0.24, 0, x + 0.24, 0);
    line([[x, y], [x, y - 1.1], pt(0, 0.44, -0.87)], col, 0.45);
    line(
      [[x - 0.13, y], [x - 0.13, y - 1.1], pt(-0.13, 0.44, -0.87)],
      "#e9e7ff42",
      0.027,
    );
    ring(x, y, 0.34, 0.09, grad(steel, x - 0.4, y, x + 0.4, y));
    ring(x - 0.07, y + 0.115, 0.14, 0.016, "#b89aff");
  }
  function grille(z, front) {
    let d = front ? 1 : -1;
    drumRim(z - d * 0.16);
    plane(z, () => {
      let g = grad(steel, -1.4, -1.4, 1.4, 1.4);
      for (let r of [0.42, 1.06, 1.65]) ring(0, 0, r, r, g, 0.012);
      repeat(front ? 64 : 48, (t) => {
        c.save();
        c.rotate(t);
        c.beginPath();
        c.moveTo(0.36, 0);
        c.bezierCurveTo(0.67, -0.03, 1.32, -0.21, 1.76, -0.37);
        c.lineWidth = 0.014;
        c.strokeStyle = grad(front ? steel : dark, 0.3, 0, 1.73, 0);
        c.stroke();
        c.restore();
      });
      ring(0, 0, 1.8, 1.8, g, 0.034);
    });
    if (front) {
      drum(z + 0.03, 0.405, 0.11, steel, dark);
      plane(z + 0.093, () => {
        ring(0, 0, 0.346, 0.346, grad(purple, -0.3, -0.3, 0.3, 0.3), 0.017);
        ring(0, 0, 0.31, 0.31, grad(dark, -0.2, -0.35, 0.2, 0.3));
        for (let j of [-0.12, 0])
          line(
            [
              [j - 0.065, 0.1],
              [j + 0.04, -0.1],
            ],
            "#e3dcff",
            0.056,
          );
        line(
          [
            [0.04, -0.11],
            [0.146, 0.1],
          ],
          "#ab8aff",
          0.056,
        );
      });
    }
  }
  function drumRim(z) {
    for (let i = 0; i < 24; i++)
      plane(z + (i - 12) * 0.014 * Math.sign(C), () =>
        ring(
          0,
          0,
          1.82,
          1.82,
          grad(
            i === 22 ? purple : i === 23 ? steel : dark,
            -0.4,
            -1.8,
            0.4,
            1.8,
          ),
          0.085,
        ),
      );
  }
  function blades(z) {
    plane(
      z,
      () => {
        repeat(7, (t) => {
          c.save();
          c.rotate(t);
          c.beginPath();
          c.moveTo(0.18, -0.13);
          c.bezierCurveTo(0.69, -0.54, 1.37, -0.72, 1.61, -0.33);
          c.bezierCurveTo(1.8, 0.02, 1.54, 0.68, 1.27, 0.59);
          c.bezierCurveTo(0.91, 0.45, 0.97, 0.06, 0.18, 0.12);
          c.closePath();
          c.fillStyle = grad(
            [
              "#171332",
              "#534795",
              "#9c8bea",
              "#7462c1",
              "#312c73",
              "#161732",
              "#917aff",
            ],
            0.67,
            -0.59,
            1.13,
            0.62,
          );
          c.fill();
          c.strokeStyle = "#dfd6ff99";
          c.lineWidth = 0.011;
          c.stroke();
          c.restore();
        });
      },
      s.spin,
    );
    drum(z, 0.38, 0.28, dark, steel);
  }
  function bearing(z) {
    plane(
      z,
      () => {
        for (let r of [0.13, 0.3])
          ring(0, 0, r, r, grad(steel, -0.3, -0.3, 0.3, 0.3), 0.065);
        repeat(9, (t) => {
          let x = 0.214 * Math.cos(t),
            y = 0.214 * Math.sin(t);
          ring(
            x,
            y,
            0.058,
            0.058,
            grad(steel, x - 0.04, y - 0.04, x + 0.04, y + 0.04),
          );
        });
      },
      s.spin * 0.5,
    );
  }
  function rotor(z) {
    drum(z, 0.092, 1.28, steel);
    drum(z, 0.343, 0.36, dark);
    plane(
      z + 0.185,
      () => {
        repeat(6, (t, i) => {
          c.beginPath();
          c.arc(0, 0, 0.277, t, t + 0.89);
          c.strokeStyle = i % 2 ? "#9880ff" : "#69dbf8";
          c.lineWidth = 0.107;
          c.stroke();
        });
        ring(0, 0, 0.103, 0.103, grad(steel, -0.1, 0, 0.1, 0));
      },
      s.spin,
    );
  }
  function stator(z) {
    plane(z, () => {
      ring(0, 0, 0.68, 0.68, grad(steel, -0.61, -0.6, 0.61, 0.6), 0.1);
      repeat(12, (t, i) => {
        c.save();
        c.rotate(t);
        c.fillStyle = grad(steel, 0.3, 0, 0.78, 0);
        c.fillRect(0.398, -0.064, 0.3, 0.128);
        for (let k = 0; k < 9; k++) {
          c.fillStyle = grad(copper, 0, -0.103, 0, 0.103);
          c.fillRect(0.431 + k * 0.025, -0.101, 0.022, 0.202);
        }
        if (motor && s.running && Math.cos(t - s.spin * 3) > 0.35) {
          c.shadowBlur = 15;
          c.shadowColor = "#ffb365";
          c.fillStyle = "#ffcb6288";
          c.fillRect(0.424, -0.104, 0.225, 0.208);
        }
        c.restore();
      });
    });
    if (motor)
      plane(
        z + 0.25,
        () => {
          repeat(12, (t) => {
            c.rotate(tau / 12);
            ring(0.68, 0, 0.43, 0.149, "#97eaff88", 0.007);
          });
        },
        s.spin,
      );
  }
  function cover(z) {
    drum(z, 0.79, 0.37, dark, steel);
    plane(z + 0.19, () => {
      ring(0, 0, 0.684, 0.684, grad(dark, -0.5, -0.5, 0.5, 0.5));
      repeat(24, (t) => {
        c.rotate(tau / 24);
        c.fillStyle = "#080913";
        c.fillRect(0.29, 0, 0.31, 0.04);
      });
    });
  }
  let parts = [
    (z) => grille(z, true),
    blades,
    (z) => grille(z, false),
    bearing,
    rotor,
    stator,
    cover,
    stand,
  ];
  let ids = selected
    ? [focus]
    : motor
      ? [5, 4, 3]
      : s.xray
        ? [6, 5, 4, 3, 1]
        : [6, 5, 4, 3, 2, 1, 0];
  if (C < 0) ids.reverse();
  if (!selected && !motor && !s.xray) ids.unshift(7);
  if (p > 0.15 && !selected && !motor) {
    c.setLineDash([0.08, 0.08]);
    line([pt(0, 0, Z[0]), pt(0, 0, Z[6])], "#c5aaff88", 0.012);
    c.setLineDash([]);
  }
  for (let i of ids) {
    c.globalAlpha = s.xray && [6, 1].includes(i) ? 0.22 : 1;
    parts[i](Z[i]);
  }
  c.globalAlpha = 1;
  if ((s.flow || focus === 1) && !motor && s.speed > 0.01) {
    repeat(105, (t, i) => {
      let z = ((((i * 0.719 + s.spin * 0.36) % 4) + 4) % 4) - 1,
        r = 0.48 + (i % 9) * 0.137,
        x = Math.cos(t) * r,
        y = Math.sin(t) * r;
      line([pt(x, y, z), pt(x * 1.03, y * 1.03, z + 0.18)], "#86ebffd0", 0.013);
    });
  }
  c.restore();
  s.hits = [];
  if (!selected && !motor && s.pins) {
    for (let i of p > 0.55
      ? [0, 1, 2, 3, 4, 5, 6]
      : s.xray
        ? [4, 5]
        : [0, 1, 7]) {
      let [x, y] = pt(
        ...[
          [0.65, -1.23, Z[0]],
          [1.03, 0.7, Z[1]],
          [-0.76, -1.16, Z[2]],
          [0, 0.24, Z[3]],
          [0, -0.23, Z[4]],
          [0, 0.51, Z[5]],
          [0, -0.52, Z[6]],
          [0, 2.18, -0.58],
        ][i],
      );
      x = cx + x * u;
      y = cy + y * u;
      s.hits.push({ x, y, i });
      ring(x, y, 13, 13, "#ab76ff42");
      ring(x, y, 9, 9, "#f4eeff", 1.2);
      ring(x, y, 5, 5, "#cfb6ff");
    }
  }
}
