'use strict';

const input = document.querySelector('#csv');
const canvas = document.querySelector('#chart');
const statusLine = document.querySelector('#status');
const save = document.querySelector('#save');
const table = document.querySelector('tbody');

function render(rows) {
  const ctx = canvas.getContext('2d');
  const center = 500;
  const radius = 320;
  const angle = i => i * 2 * Math.PI / rows.length - Math.PI / 2;
  const point = (i,r) => [center+r*Math.cos(angle(i)), center+r*Math.sin(angle(i))];
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,1000,1000);
  ctx.strokeStyle = '#cddad5';
  ctx.lineWidth = 2;
  for (let level = 1; level <= 5; level++) {
    ctx.beginPath();
    ctx.arc(center,center,radius*level/5,0,2*Math.PI);
    ctx.stroke();
  }
  rows.forEach((row,i) => {
    ctx.beginPath();
    ctx.moveTo(center,center);
    ctx.lineTo(...point(i,radius));
    ctx.stroke();
  });
  ctx.beginPath();
  rows.forEach(({score},i) => {
    const coordinates = point(i,radius*score/5);
    if (i === 0) ctx.moveTo(...coordinates);
    else ctx.lineTo(...coordinates);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(40,142,116,.23)';
  ctx.fill();
  ctx.strokeStyle = '#18574c';
  ctx.lineWidth = 5;
  ctx.stroke();
  rows.forEach(({label,score},i) => {
    const [x,y] = point(i,radius+35);
    const direction = Math.cos(angle(i));
    ctx.textAlign = Math.abs(direction)<0.12 ? 'center' : direction>0 ? 'left' : 'right';
    ctx.font = '22px sans-serif';
    ctx.fillStyle = '#183d37';
    const maxWidth = ctx.textAlign === 'center' ? 240 : Math.min(240, direction>0 ? 990-x : x-10);
    ctx.fillText(label,x,y,maxWidth);
    ctx.font = '18px sans-serif';
    ctx.fillText(score+' / 5',x,y+21);
    ctx.beginPath();
    ctx.arc(...point(i,radius*score/5),5,0,2*Math.PI);
    ctx.fill();
  });
}

function invalidate(message) {
  save.disabled = true;
  canvas.hidden = true;
  table.replaceChildren();
  statusLine.textContent = message;
}

function update() {
  try {
    const rows = parseScores(input.value);
    render(rows);
    table.replaceChildren(...rows.map(({label,score}) => {
      const tr = document.createElement('tr');
      tr.insertCell().textContent = label;
      tr.insertCell().textContent = score;
      return tr;
    }));
    canvas.hidden = false;
    save.disabled = false;
    statusLine.textContent = rows.length + ' compétences représentées.';
  } catch (error) { invalidate(error.message); }
}

let revision = 0;
input.oninput = () => {
  revision++;
  invalidate('Cliquez sur « Tracer la rosace » pour appliquer les modifications.');
};
document.querySelector('#draw').onclick = update;
document.querySelector('#file').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  const current = ++revision;
  try {
    const text = await file.text();
    if (current !== revision) return;
    input.value = text;
    update();
  } catch { if (current === revision) invalidate('Lecture du fichier impossible.'); }
};
save.onclick = () => {
  const link = document.createElement('a');
  link.download = 'rosace.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
};
update();
