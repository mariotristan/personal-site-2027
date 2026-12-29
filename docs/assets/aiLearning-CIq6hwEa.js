import{i as r,a as s,b as n,e,c as i,d as l,f as o}from"./data-BGsBP3a8.js";const c='target="_blank" rel="noopener noreferrer"';r();document.getElementById("topics").innerHTML=[s,...n].map(t=>`<div class="topic reveal">
      <h2>${e(t.title)}</h2>
      <p class="sub">${e(t.blurb)}</p>
      <div class="grid resources">
        ${t.items.map(a=>`<article class="card">
              <span class="tag">${e(a.level)}${a.start?" · ★ Start here":""}</span>
              <h3><a href="${e(a.href)}" ${c}>${e(a.name)}<span aria-hidden="true"> ↗</span></a></h3>
              <p class="source">${e(a.source)}</p>
              <p>${e(a.summary)}</p>
            </article>`).join("")}
      </div>
    </div>`).join("");document.getElementById("year").textContent=new Date().getFullYear();i();l();o();
