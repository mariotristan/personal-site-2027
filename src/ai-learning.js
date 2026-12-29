import './style.css';
import { esc, initCardGlow, initNetwork, initReveal, initTheme } from './common.js';
import { aiBooks, aiLearning } from './data.js';

const ext = 'target="_blank" rel="noopener noreferrer"';

initTheme();

document.getElementById('topics').innerHTML = [aiBooks, ...aiLearning]
  .map(
    (s) => `<div class="topic reveal">
      <h2>${esc(s.title)}</h2>
      <p class="sub">${esc(s.blurb)}</p>
      <div class="grid resources">
        ${s.items
          .map(
            (i) => `<article class="card">
              <span class="tag">${esc(i.level)}${i.start ? ' · ★ Start here' : ''}</span>
              <h3><a href="${esc(i.href)}" ${ext}>${esc(i.name)}<span aria-hidden="true"> ↗</span></a></h3>
              <p class="source">${esc(i.source)}</p>
              <p>${esc(i.summary)}</p>
            </article>`,
          )
          .join('')}
      </div>
    </div>`,
  )
  .join('');

document.getElementById('year').textContent = new Date().getFullYear();

initReveal();
initCardGlow();
initNetwork();
