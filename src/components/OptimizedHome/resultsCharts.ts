import figures from './results-figure-data.json';

const methods = ['Fixed', 'GEPA', 'Meta-Harness', 'AFlow', 'SkillOpt', 'TextGrad'];
const escape = (value: string) => value.replace(/[&<>"']/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]!));
const text = (x: number, y: number, value: string, size = 15, anchor = 'start', fill = '#526174', weight = 400) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}">${escape(value)}</text>`;
const line = (x1: number, y1: number, x2: number, y2: number, stroke = '#e0e5e5', extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" ${extra}/>`;

function render(figure: typeof figures.pi, name: string) {
  let svg = `<svg class="results-chart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 538" width="1800" height="538" role="img" aria-label="${escape(figure.title)}" style="font-family:Inter,Arial,sans-serif"><title>${escape(figure.title)}</title><desc>Three panels in the original order, with the original method order, mean labels, colors and truncated axes. Whiskers show sample standard deviation, as in the original figure.</desc><rect width="1800" height="538" fill="white"/>`;
  const labels = methods.map((method, index) => index ? method : `Fixed ${name}`);
  let legendX = name === 'Pi' ? 549 : 534;
  const widths = [name === 'Pi' ? 130 : 161, 114, 175, 120, 132, 135];
  labels.forEach((label, index) => {
    svg += `<rect x="${legendX}" y="16" width="29" height="10" fill="${figure.panels[0].bars[index].color}"/>` + text(legendX + 41, 26, label, 15, 'start', '#111111');
    legendX += widths[index];
  });
  figure.panels.forEach(panel => {
    const {left: x, top, bottom, width} = panel.axis;
    svg += `<g data-result-panel="${panel.key}">` + text(x, 78, panel.title, 19, 'start', '#111111', 700);
    panel.ticks.forEach(tick => {
      svg += line(x, tick.y, x + width, tick.y);
      svg += line(x - 5, tick.y, x, tick.y, '#526174');
      svg += text(x - 10, tick.y + 5, tick.value.toFixed(panel.tickDecimals), 15, 'end');
    });
    svg += line(x, top, x, bottom, '#a2adb7') + line(x, bottom, x + width, bottom, '#a2adb7');
    svg += line(x, panel.bars[0].centerY, x + width, panel.bars[0].centerY, '#d4d7d5');
    svg += `<text transform="translate(${x - 50} ${(top + bottom) / 2}) rotate(-90)" text-anchor="middle" font-size="14" fill="#526174">${escape(panel.axisLabel)}</text>`;
    panel.bars.forEach((bar, method) => {
      const {mean, x: center} = bar;
      const [upper, lower] = bar.whiskerY;
      // Whiskers retain source-image coordinates; they are not claimed as recovered numeric SDs.
      svg += `<g data-method="${escape(labels[method])}" data-mean="${mean}" data-whisker-upper="${upper}" data-whisker-lower="${lower}"><title>${escape(labels[method])}: ${mean.toFixed(4)} (mean; sample SD shown by whisker)</title>`;
      svg += `<rect x="${bar.rect.left}" y="${bar.rect.top}" width="${bar.rect.width}" height="${bar.rect.bottom - bar.rect.top}" fill="${bar.color}"/>`;
      svg += line(center, upper, center, lower, '#37413b', 'stroke-width="1.881"');
      svg += line(center - 5.5, upper, center + 5.5, upper, '#37413b', 'stroke-width="1.881"');
      svg += line(center - 5.5, lower, center + 5.5, lower, '#37413b', 'stroke-width="1.881"');
      svg += text(center, upper - 11, mean.toFixed(4), 15, 'middle', '#273244', method === panel.best ? 700 : 400) + '</g>';
      svg += line(center, bottom, center, bottom + 5, '#526174');
      svg += `<text transform="translate(${center + 6} ${bottom + 19}) rotate(-35)" text-anchor="end" font-size="15" fill="#526174">${escape(labels[method])}</text>`;
    });
    svg += line(x - 6, bottom - 1, x + 5, bottom - 9, '#526174', 'stroke-width="1.5"');
    svg += line(x - 6, bottom + 8, x + 5, bottom, '#526174', 'stroke-width="1.5"') + '</g>';
  });
  return svg + '</svg>';
}

export const piResultsChart = render(figures.pi, 'Pi');
export const apolloResultsChart = render(figures.apollo, 'Apollo');
