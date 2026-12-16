(function () {
  "use strict";

  var COLORS = {
    accent: "#38bdf8",
    accentSoft: "#22d3ee",
    ink: "#dff6ff",
    green: "#34d399",
    muted: "#8fb7d4",
    grid: "rgba(125, 211, 252, 0.18)",
    surface: "#081827",
    cream: "#040914"
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clampPercent(value) {
    var n = Number(value);
    if (!isFinite(n)) return 0;
    return Math.max(0, Math.min(100, n));
  }

  /**
   * Main progression chart: accuracy per completed round or practice test.
   * points: [{ value: 0-100, label: "Dec 15", meta: "AP Biology · Practice test · 6/10" }]
   * With no points, an empty chart is shown with a sample curve and a clear message.
   */
  function progression(points, options) {
    options = options || {};
    var compact = !!options.compact;
    var W = compact ? 420 : 720;
    var H = compact ? 250 : 280;
    var padL = compact ? 34 : 46;
    var padR = compact ? 12 : 22;
    var padT = compact ? 18 : 22;
    var padB = compact ? 34 : 42;
    var axisFont = compact ? 10.5 : 11.5;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var list = Array.isArray(points) ? points.filter(function (p) { return p && isFinite(Number(p.value)); }).slice(-10) : [];
    var empty = list.length === 0;
    var yFor = function (v) { return padT + (1 - clampPercent(v) / 100) * plotH; };
    var parts = [];

    parts.push('<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(options.ariaLabel || "Progression chart of accuracy over time") + '" preserveAspectRatio="xMidYMid meet">');
    parts.push('<defs>');
    parts.push('<linearGradient id="apAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02"/></linearGradient>');
    parts.push('</defs>');

    // Horizontal grid and y-axis labels.
    [0, 25, 50, 75, 100].forEach(function (v) {
      var y = yFor(v);
      parts.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + COLORS.grid + '" stroke-width="1"' + (v === 0 ? '' : ' stroke-dasharray="3 6"') + '/>');
      parts.push('<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="' + axisFont + '" font-weight="600" fill="' + COLORS.muted + '">' + v + '%</text>');
    });

    // 75% goal line.
    var goalY = yFor(75);
    var goalW = compact ? 64 : 82;
    var goalH = compact ? 17 : 19;
    var goalX = W - padR - goalW;
    var goalTop = goalY - (compact ? 18 : 21);
    parts.push('<line x1="' + padL + '" y1="' + goalY.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + goalY.toFixed(1) + '" stroke="' + COLORS.green + '" stroke-width="1.8" stroke-dasharray="7 6" opacity="0.85"/>');
    parts.push('<rect x="' + goalX + '" y="' + goalTop.toFixed(1) + '" width="' + goalW + '" height="' + goalH + '" rx="' + (goalH / 2) + '" fill="' + COLORS.surface + '" stroke="' + COLORS.green + '" stroke-width="1" opacity="0.96"/>');
    parts.push('<text x="' + (goalX + goalW / 2) + '" y="' + (goalY - (compact ? 6 : 8)).toFixed(1) + '" text-anchor="middle" font-size="' + (compact ? 9.5 : 10.5) + '" font-weight="700" fill="' + COLORS.green + '">Goal 75%</text>');

    if (empty) {
      // Sample curve, shown only as a visual hint.
      var ghostValues = [38, 47, 55, 63, 79];
      var ghost = ghostValues.map(function (v, i) {
        return {
          x: padL + 18 + i * ((plotW - 36) / (ghostValues.length - 1)),
          y: yFor(v)
        };
      });
      var ghostLine = ghost.map(function (p, i) { return (i === 0 ? "M" : "L") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
      var ghostArea = ghostLine + " L" + ghost[ghost.length - 1].x.toFixed(1) + " " + yFor(0).toFixed(1) + " L" + ghost[0].x.toFixed(1) + " " + yFor(0).toFixed(1) + " Z";
      parts.push('<path d="' + ghostArea + '" fill="' + COLORS.accentSoft + '" opacity="0.07"/>');
      parts.push('<path d="' + ghostLine + '" fill="none" stroke="' + COLORS.accentSoft + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 8" opacity="0.34"/>');
      ghost.forEach(function (p) {
        parts.push('<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + COLORS.surface + '" stroke="' + COLORS.accentSoft + '" stroke-width="2.5" opacity="0.38"/>');
      });
      var emptyW = compact ? 300 : 324;
      var emptyH = compact ? 64 : 70;
      parts.push('<rect x="' + (W / 2 - emptyW / 2) + '" y="' + (H / 2 - emptyH / 2) + '" width="' + emptyW + '" height="' + emptyH + '" rx="18" fill="' + COLORS.surface + '" stroke="' + COLORS.grid + '" stroke-width="1" opacity="0.96"/>');
      parts.push('<text x="' + (W / 2) + '" y="' + (H / 2 - 7) + '" text-anchor="middle" font-size="' + (compact ? 12 : 14) + '" font-weight="700" fill="' + COLORS.ink + '">Your progression chart starts here</text>');
      parts.push('<text x="' + (W / 2) + '" y="' + (H / 2 + 12) + '" text-anchor="middle" font-size="' + (compact ? 10.5 : 12) + '" fill="' + COLORS.muted + '">Finish a practice round or test to add your first point.</text>');
      parts.push('<text x="' + padL + '" y="' + (H - 12) + '" font-size="' + (compact ? 10 : 11) + '" fill="' + COLORS.muted + '">Sample curve · your data will replace it</text>');
      parts.push('</svg>');
      return parts.join("");
    }

    var n = list.length;
    var xFor = function (i) {
      if (n === 1) return padL + plotW / 2;
      return padL + i * (plotW / (n - 1));
    };
    var coords = list.map(function (p, i) {
      return { x: xFor(i), y: yFor(p.value), value: Math.round(clampPercent(p.value)), point: p };
    });
    var line = coords.map(function (p, i) { return (i === 0 ? "M" : "L") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
    var area = line + " L" + coords[n - 1].x.toFixed(1) + " " + yFor(0).toFixed(1) + " L" + coords[0].x.toFixed(1) + " " + yFor(0).toFixed(1) + " Z";
    parts.push('<path d="' + area + '" fill="url(#apAreaGrad)"/>');
    parts.push('<path d="' + line + '" fill="none" stroke="' + COLORS.accent + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>');

    // X-axis labels: show all when few points, otherwise keep it readable.
    var labelEvery = n <= 6 ? 1 : (n <= 8 ? 2 : 3);
    coords.forEach(function (p, i) {
      var showLabel = i === 0 || i === n - 1 || i % labelEvery === 0;
      if (!showLabel) return;
      var anchor = n === 1 ? "middle" : (i === 0 ? "start" : (i === n - 1 ? "end" : "middle"));
      var label = p.point.label || ("Round " + (i + 1));
      parts.push('<text x="' + p.x.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="' + anchor + '" font-size="' + axisFont + '" font-weight="600" fill="' + COLORS.muted + '">' + esc(label) + '</text>');
    });

    // Points, drawn after the line so they sit on top.
    coords.forEach(function (p) {
      var tip = (p.point.meta ? p.point.meta + " — " : "") + p.value + "%";
      parts.push('<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5.5" fill="' + COLORS.surface + '" stroke="' + COLORS.accent + '" stroke-width="3"><title>' + esc(tip) + '</title></circle>');
    });

    // Value label on the latest point only. Move it above the goal badge if they would collide.
    var last = coords[n - 1];
    var labelW = compact ? 38 : 46;
    var labelH = compact ? 18 : 20;
    var labelX = Math.min(W - padR - labelW, Math.max(padL, last.x - labelW / 2));
    var labelY = Math.max(padT - 2, last.y - (compact ? 26 : 30));
    var goalBox = { x: goalX, y: goalTop, w: goalW, h: goalH };
    if (labelX < goalBox.x + goalBox.w && labelX + labelW > goalBox.x && labelY < goalBox.y + goalBox.h && labelY + labelH > goalBox.y) {
      labelY = Math.max(padT - 2, goalY - (compact ? 44 : 50));
    }
    parts.push('<rect x="' + labelX.toFixed(1) + '" y="' + labelY.toFixed(1) + '" width="' + labelW + '" height="' + labelH + '" rx="' + (labelH / 2) + '" fill="' + COLORS.accent + '"/>');
    parts.push('<text x="' + (labelX + labelW / 2).toFixed(1) + '" y="' + (labelY + (compact ? 13 : 14)).toFixed(1) + '" text-anchor="middle" font-size="' + (compact ? 10 : 11) + '" font-weight="700" fill="#03111f">' + last.value + '%</text>');

    parts.push('</svg>');
    return parts.join("");
  }

  /**
   * Small sparkline used in the home snapshot.
   * values: array of numbers (0-100).
   */
  function sparkline(values, options) {
    options = options || {};
    var W = 300;
    var H = 86;
    var padX = 8;
    var padY = 12;
    var list = Array.isArray(values) && values.length ? values.map(clampPercent) : [42, 50, 47, 61, 68, 79];
    // Keep the mini chart readable even when all values are close together.
    var min = Math.min.apply(null, list);
    var max = Math.max.apply(null, list);
    var lo = Math.max(0, Math.min(min - 10, 62));
    var hi = Math.min(100, Math.max(max + 10, 88));
    if (hi - lo < 20) { hi = Math.min(100, lo + 20); }
    var xFor = function (i) { return list.length === 1 ? W / 2 : padX + i * ((W - padX * 2) / (list.length - 1)); };
    var yFor = function (v) { return padY + (1 - (v - lo) / (hi - lo)) * (H - padY * 2); };
    var points = list.map(function (v, i) { return { x: xFor(i), y: yFor(v), v: v }; });
    var line = points.map(function (p, i) { return (i === 0 ? "M" : "L") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
    var area = line + " L" + points[points.length - 1].x.toFixed(1) + " " + (H - 2) + " L" + points[0].x.toFixed(1) + " " + (H - 2) + " Z";
    var last = points[points.length - 1];
    var gid = "sparkGrad" + Math.random().toString(36).slice(2, 8);
    var out = [];
    out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(options.ariaLabel || "Recent accuracy trend") + '" preserveAspectRatio="xMidYMid meet">');
    out.push('<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02"/></linearGradient></defs>');
    out.push('<line x1="0" y1="' + (H - 2) + '" x2="' + W + '" y2="' + (H - 2) + '" stroke="' + COLORS.grid + '" stroke-width="1"/>');
    out.push('<path d="' + area + '" fill="url(#' + gid + ')"/>');
    out.push('<path d="' + line + '" fill="none" stroke="' + COLORS.accent + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
    out.push('<circle cx="' + last.x.toFixed(1) + '" cy="' + last.y.toFixed(1) + '" r="5" fill="' + COLORS.surface + '" stroke="' + COLORS.accent + '" stroke-width="3"/>');
    out.push('</svg>');
    return out.join("");
  }

  /**
   * Circular score display for results and progress cards.
   */
  function ring(percent, options) {
    options = options || {};
    var pct = Math.round(clampPercent(percent));
    var size = options.size || 148;
    var stroke = options.stroke || 11;
    var radius = (size - stroke) / 2;
    var circumference = 2 * Math.PI * radius;
    var dash = (pct / 100) * circumference;
    var color = options.color || (pct >= 75 ? COLORS.green : (pct >= 50 ? COLORS.accent : "#fb7185"));
    return [
      '<svg class="ring-svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(options.ariaLabel || (pct + " percent")) + '">',
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + radius + '" fill="none" stroke="' + COLORS.grid + '" stroke-width="' + stroke + '"/>',
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + radius + '" fill="none" stroke="' + color + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + dash.toFixed(2) + ' ' + circumference.toFixed(2) + '" transform="rotate(-90 ' + (size / 2) + ' ' + (size / 2) + ')"/>',
      '<text x="50%" y="' + (size / 2 + (options.small ? 9 : 11)) + '" text-anchor="middle" font-family="Space Grotesk, DM Sans, sans-serif" font-weight="600" font-size="' + (options.small ? 24 : 34) + '" fill="' + COLORS.ink + '">' + pct + '%</text>',
      '</svg>'
    ].join("");
  }

  window.APCharts = {
    progression: progression,
    sparkline: sparkline,
    ring: ring
  };
})();
