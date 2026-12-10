/* Biblia de Auditoría de Sistemas — ISO/IEC 27001 e ISO/IEC 27002
   App estática (sin dependencias). Datos en /data/*.json. */
(() => {
  'use strict';

  const S = { controles: [], clausulas: [], meta: null, idx: [], ck: {} };
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const view = () => $('#view');

  const CIA = { C: 'Confidencialidad', I: 'Integridad', D: 'Disponibilidad' };
  const ESTADOS = [
    { id: 'pendiente', label: 'Sin evaluar' },
    { id: 'conforme', label: 'Conforme' },
    { id: 'observacion', label: 'Observación / oportunidad de mejora' },
    { id: 'nc_menor', label: 'No conformidad menor' },
    { id: 'nc_mayor', label: 'No conformidad mayor' },
    { id: 'na', label: 'No aplica (excluido en SoA)' }
  ];
  const STOP = new Set(['de', 'la', 'el', 'los', 'las', 'y', 'en', 'a', 'del', 'para', 'por', 'con', 'un', 'una', 'que', 'o', 'al', 'se', 'su', 'sus', 'como', 'iso', 'iec']);
  const ISO27002 = 'https://www.iso.org/standard/75652.html';
  const ISO27001 = 'https://www.iso.org/standard/27001';

  /* ---------------- utilidades ---------------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normChar = c => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const tokenize = q => norm(q).replace(/[^\w.\-\s]/g, ' ').split(/\s+/).map(t => t.replace(/^a\.(?=\d)/, '')).filter(t => t && !STOP.has(t));
  const temaOf = id => S.meta.temas.find(t => t.id === id);
  const ctl = id => S.controles.find(c => c.id === id);
  const cla = id => S.clausulas.find(c => c.id === id);
  const tec = id => S.meta.tecnicas.find(t => t.id === id);
  const cmpId = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? -1) - (y[i] ?? -1); if (d) return d; } return 0; };

  /** Resalta tokens en un texto respetando tildes (busca sin acentos, marca el original). */
  function hl(text, tokens) {
    text = String(text ?? '');
    if (!tokens || !tokens.length) return esc(text);
    let n = '', map = [];
    for (let i = 0; i < text.length; i++) { const c = normChar(text[i]); for (let j = 0; j < c.length; j++) { n += c[j]; map.push(i); } }
    const marks = new Array(text.length).fill(false);
    tokens.forEach(t => { let p = n.indexOf(t); while (p !== -1) { for (let k = p; k < p + t.length; k++) marks[map[k]] = true; p = n.indexOf(t, p + t.length); } });
    let out = '', open = false;
    for (let i = 0; i < text.length; i++) {
      if (marks[i] && !open) { out += '<mark>'; open = true; }
      if (!marks[i] && open) { out += '</mark>'; open = false; }
      out += esc(text[i]);
    }
    return out + (open ? '</mark>' : '');
  }
  function snippet(text, tokens, len = 170) {
    const n = norm(text); let p = -1;
    for (const t of tokens) { const i = n.indexOf(t); if (i !== -1 && (p === -1 || i < p)) p = i; }
    if (p === -1 || text.length <= len) return hl(text.slice(0, len) + (text.length > len ? '…' : ''), tokens);
    const start = Math.max(0, p - 60);
    return (start ? '…' : '') + hl(text.slice(start, start + len), tokens) + (start + len < text.length ? '…' : '');
  }

  /* ---------------- checklist (localStorage) ---------------- */
  const CK_KEY = 'bas-checklist-v1';
  const loadCk = () => { try { S.ck = JSON.parse(localStorage.getItem(CK_KEY)) || {}; } catch { S.ck = {}; } };
  const saveCk = () => { localStorage.setItem(CK_KEY, JSON.stringify(S.ck)); updateCkCount(); };
  const ckGet = key => S.ck[key] || { s: 'pendiente', n: '' };
  function ckSet(key, patch) {
    const v = { ...ckGet(key), ...patch };
    if (v.s === 'pendiente' && !v.n) delete S.ck[key]; else S.ck[key] = v;
    saveCk();
  }
  const updateCkCount = () => { $('#ckCount').textContent = Object.values(S.ck).filter(v => v.s !== 'pendiente').length; };
  const estadoLabel = id => (ESTADOS.find(e => e.id === id) || ESTADOS[0]).label;
  const estadoSelect = (key, cls = '') => `<select class="${cls}" data-ck="${esc(key)}" aria-label="Estado de evaluación">${ESTADOS.map(e => `<option value="${e.id}" ${ckGet(key).s === e.id ? 'selected' : ''}>${e.label}</option>`).join('')}</select>`;

  /* ---------------- índice de búsqueda ---------------- */
  function buildIndex() {
    const idx = [];
    S.controles.forEach(c => {
      const t = temaOf(c.tema);
      idx.push({
        type: 'control', id: c.id, title: c.nombre, url: `#/control/${c.id}`, tema: c.tema,
        sub: `ISO/IEC 27002 · ${t.corto}`,
        fields: [
          { l: 'Número', t: `${c.id} A.${c.id}`, w: 12 },
          { l: 'Nombre', t: `${c.nombre} ${c.en}`, w: 10 },
          { l: 'Palabras clave', t: c.palabras_clave.join(', '), w: 8 },
          { l: 'Objetivo', t: c.objetivo, w: 4 },
          { l: 'Cómo auditar', t: c.procedimientos.join(' · '), w: 3 },
          { l: 'Evidencias', t: c.evidencias.join(' · '), w: 3 },
          { l: 'Riesgos', t: c.riesgos.join(' · '), w: 3 },
          { l: 'Atributos', t: [...c.tipo, ...c.cia.map(x => CIA[x]), ...c.ciber, t.nombre, c.nuevo ? 'nuevo 2022' : ''].join(' '), w: 1 },
          { l: 'Técnicas', t: c.tecnicas.map(x => tec(x)?.nombre).join(' · '), w: 1 }
        ]
      });
    });
    S.clausulas.forEach(c => idx.push({
      type: 'clausula', id: c.id, title: c.titulo, url: `#/clausula/${c.id}`, sub: `ISO/IEC 27001 · ${c.grupo}`,
      fields: [
        { l: 'Número', t: `${c.id} cláusula ${c.id}`, w: 12 },
        { l: 'Título', t: c.titulo, w: 10 },
        { l: 'Palabras clave', t: c.palabras_clave.join(', '), w: 8 },
        { l: 'Requisito', t: c.requisito, w: 4 },
        { l: 'Preguntas del auditor', t: c.preguntas.join(' · '), w: 3 },
        { l: 'Evidencias', t: c.evidencias.join(' · '), w: 3 },
        { l: 'Riesgos', t: c.riesgos.join(' · '), w: 3 },
        { l: 'Grupo', t: `${c.grupo} ${c.phva}`, w: 1 }
      ]
    }));
    S.meta.tecnicas.forEach(t => idx.push({
      type: 'tecnica', id: t.id, title: t.nombre, url: `#/tecnica/${t.id}`, sub: 'Técnica de auditoría',
      fields: [{ l: 'Técnica', t: `${t.nombre} ${t.id}`, w: 10 }, { l: 'Descripción', t: t.descripcion, w: 4 }, { l: 'Cuándo usarla', t: t.cuando, w: 2 }, { l: 'Limitación', t: t.limitacion, w: 2 }]
    }));
    S.meta.fuentes.forEach((f, i) => idx.push({
      type: 'fuente', id: String(i), title: f.titulo, url: f.url, ext: true, sub: f.tipo,
      fields: [{ l: 'Fuente', t: f.titulo, w: 8 }, { l: 'Descripción', t: f.descripcion, w: 3 }, { l: 'Tipo', t: f.tipo, w: 1 }]
    }));
    S.meta.relacion.comparacion.forEach((r, i) => idx.push({
      type: 'relacion', id: 'cmp' + i, title: `27001 vs 27002: ${r.aspecto}`, url: '#/relacion', sub: 'Cómo se complementan',
      fields: [{ l: 'Aspecto', t: r.aspecto, w: 6 }, { l: 'ISO/IEC 27001', t: r.iso27001, w: 3 }, { l: 'ISO/IEC 27002', t: r.iso27002, w: 3 }]
    }));
    S.meta.relacion.flujo.forEach(r => idx.push({
      type: 'relacion', id: 'f' + r.paso, title: `Paso ${r.paso}: ${r.titulo}`, url: '#/relacion', sub: `Cómo se complementan · ${r.norma}`,
      fields: [{ l: 'Paso', t: r.titulo, w: 6 }, { l: 'Descripción', t: `${r.texto} ${r.norma}`, w: 3 }]
    }));
    idx.forEach(d => { d.fields.forEach(f => f.n = norm(f.t)); d.all = d.fields.map(f => f.n).join(' | '); });
    S.idx = idx;
  }

  function search(q, limit = Infinity) {
    const tokens = tokenize(q);
    if (!tokens.length) return { tokens, results: [] };
    const qn = norm(q).trim().replace(/^a\.(?=\d)/, '');
    const results = [];
    for (const d of S.idx) {
      if (!tokens.every(t => d.all.includes(t))) continue;
      let score = 0;
      if (d.id === qn) score += 1000;
      else if (/^\d/.test(qn) && d.id.startsWith(qn)) score += 150;
      let best = null;
      for (const t of tokens) {
        for (const f of d.fields) {
          const i = f.n.indexOf(t);
          if (i === -1) continue;
          const wordStart = i === 0 || /[\s,.;:(\-/·|]/.test(f.n[i - 1]);
          score += f.w * (wordStart ? 1.5 : 1);
          if (!best && f.w < 10) best = f;
        }
      }
      if (d.type === 'control' || d.type === 'clausula') score += 2;
      results.push({ d, score, best: best || d.fields[2] || d.fields[0] });
    }
    results.sort((a, b) => b.score - a.score || cmpId(a.d.id.replace(/\D+/g, '.') || '0', b.d.id.replace(/\D+/g, '.') || '0'));
    return { tokens, results: results.slice(0, limit) };
  }

  /* ---------------- componentes ---------------- */
  const temaBadge = id => { const t = temaOf(id); return `<span class="badge t${id}">${esc(t.corto)}</span>`; };
  const newBadge = c => c.nuevo ? '<span class="badge new">Nuevo 2022</span>' : '';
  const ciaBadges = c => c.cia.map(x => `<span class="badge plain" title="${CIA[x]}">${x}</span>`).join('');
  const typeIcon = { control: '27002', clausula: '27001', tecnica: 'TÉC', fuente: 'URL', relacion: '⇄' };

  function controlCard(c, tokens) {
    const st = ckGet('c:' + c.id).s;
    return `<a class="card ctl t${c.tema}" href="#/control/${c.id}">
      <div class="ctl-row"><span class="ctl-id">${c.id}</span><span>${st !== 'pendiente' ? `<span class="sbadge sb-${st}">${esc(estadoLabel(st))}</span>` : ''}</span></div>
      <h3>${hl(c.nombre, tokens)}</h3>
      <p>${hl(c.objetivo, tokens)}</p>
      <div class="meta">${temaBadge(c.tema)}${newBadge(c)}${ciaBadges(c)}</div>
    </a>`;
  }
  function clauseCard(c) {
    return `<a class="card ctl tk" href="#/clausula/${c.id}">
      <div class="ctl-row"><span class="ctl-id">${c.id}</span><span class="badge plain">${esc(c.phva)}</span></div>
      <h3>${esc(c.titulo)}</h3>
      <p>${esc(c.requisito)}</p>
      <div class="meta">${c.documentada ? '<span class="badge doc">Información documentada</span>' : ''}${c.id === '6.3' ? '<span class="badge new">Nuevo 2022</span>' : ''}</div>
    </a>`;
  }
  const listItems = (arr, tokens) => arr.map(x => `<li>${hl(x, tokens)}</li>`).join('');

  /* ---------------- vistas ---------------- */
  function renderInicio() {
    const nuevos = S.controles.filter(c => c.nuevo);
    const docs = S.clausulas.filter(c => c.documentada).length;
    const quick = ['contraseñas', 'backup', 'SoA', 'proveedores', 'nube', 'phishing', 'logs', 'cambios', 'datos personales', 'vulnerabilidades', 'auditoría interna', 'cifrado'];
    view().innerHTML = `
      <section class="hero">
        <span class="eyebrow">Consulta rápida para auditores de sistemas</span>
        <h1>Biblia de Auditoría de Sistemas</h1>
        <p class="lead">Encuentra en segundos los requisitos de <b>ISO/IEC 27001</b>, los controles de <b>ISO/IEC 27002</b>, cómo auditarlos, qué evidencias pedir y qué riesgos cubren.</p>
        <form class="hero-search" id="heroSearch">
          <input id="heroQ" type="search" placeholder="Escribe una palabra clave, un numeral (5.15) o un tema…" aria-label="Buscar">
          <button class="btn primary" type="submit">Buscar</button>
        </form>
        <div class="quick">${quick.map(q => `<a class="chip" href="#/buscar?q=${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>
      </section>

      <div class="grid g4">
        <div class="card stat"><b>${S.controles.length}</b><span>Controles ISO/IEC 27002 (Anexo A)</span></div>
        <div class="card stat"><b>${S.clausulas.length}</b><span>Requisitos ISO/IEC 27001 (cláusulas 4–10)</span></div>
        <div class="card stat"><b>${nuevos.length}</b><span>Controles nuevos en la versión 2022</span></div>
        <div class="card stat"><b>${docs}</b><span>Requisitos con información documentada</span></div>
      </div>

      <div class="section-head"><h2>Los 4 temas de controles</h2><a href="#/controles">Ver los 93 controles →</a></div>
      <div class="grid g4">
        ${S.meta.temas.map(t => `<a class="card tema-card t${t.id}" href="#/controles?tema=${t.id}">
          <div class="num">${t.cantidad}</div><h3>${t.id}. ${esc(t.nombre)}</h3><p class="muted small" style="margin:0">${esc(t.descripcion)}</p></a>`).join('')}
      </div>

      <div class="section-head"><h2>¿Cómo trabajan juntas?</h2><a href="#/relacion">Ver la relación completa →</a></div>
      <div class="versus">
        <div class="card"><span class="badge tk">ISO/IEC 27001</span><h3 style="margin-top:10px">El QUÉ — requisitos certificables</h3><p class="muted" style="margin:0">Cláusulas 4 a 10 para construir el SGSI y Anexo A con la lista de 93 controles. Es el criterio contra el que se audita y certifica.</p></div>
        <div class="vs">+</div>
        <div class="card"><span class="badge t8">ISO/IEC 27002</span><h3 style="margin-top:10px">El CÓMO — guía de implementación</h3><p class="muted" style="margin:0">Explica el propósito y cómo implementar cada control. El auditor la usa para juzgar si el control es eficaz.</p></div>
      </div>

      <h2>Novedades de la versión 2022</h2>
      <div class="grid g3">${nuevos.map(c => controlCard(c)).join('')}</div>
    `;
    $('#heroSearch').addEventListener('submit', e => { e.preventDefault(); const q = $('#heroQ').value.trim(); if (q) location.hash = '#/buscar?q=' + encodeURIComponent(q); });
  }

  function renderControles(params) {
    const f = {
      tema: params.get('tema') || '', tipo: params.get('tipo') || '', cia: params.get('cia') || '',
      ciber: params.get('ciber') || '', nuevo: params.get('nuevo') || '', tec: params.get('tec') || '', q: params.get('q') || ''
    };
    const chipRow = (label, key, opts) => `<div class="frow"><label>${label}</label>
      <button class="chip ${!f[key] ? 'on' : ''}" data-f="${key}" data-v="">Todos</button>
      ${opts.map(o => `<button class="chip ${f[key] === o.v ? 'on' : ''}" data-f="${key}" data-v="${esc(o.v)}">${esc(o.l)}</button>`).join('')}</div>`;
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Controles</div>
      <h1>Controles ISO/IEC 27002:2022 · Anexo A de ISO/IEC 27001</h1>
      <p class="lead">Filtra por tema y por atributos de control. Cada ficha incluye cómo auditarlo, evidencias esperadas y riesgos asociados.</p>
      <div class="filters">
        <div class="frow"><label for="lq">Filtrar</label><input class="local-search" id="lq" type="search" placeholder="Texto dentro de los controles…" value="${esc(f.q)}"></div>
        ${chipRow('Tema', 'tema', S.meta.temas.map(t => ({ v: t.id, l: `${t.id}. ${t.corto}` })))}
        ${chipRow('Tipo de control', 'tipo', ['Preventivo', 'Detectivo', 'Correctivo'].map(v => ({ v, l: v })))}
        ${chipRow('Propiedad', 'cia', Object.entries(CIA).map(([v, l]) => ({ v, l })))}
        ${chipRow('Concepto ciber', 'ciber', S.meta.ciber.map(v => ({ v, l: v })))}
        ${chipRow('Versión', 'nuevo', [{ v: '1', l: 'Solo nuevos 2022' }])}
        ${f.tec ? chipRow('Técnica', 'tec', [{ v: f.tec, l: tec(f.tec)?.nombre || f.tec }]) : ''}
      </div>
      <p class="count" id="count"></p>
      <div class="grid g3" id="list"></div>`;

    const apply = () => {
      const tokens = tokenize(f.q);
      const list = S.controles.filter(c =>
        (!f.tema || c.tema === f.tema) && (!f.tipo || c.tipo.includes(f.tipo)) && (!f.cia || c.cia.includes(f.cia)) &&
        (!f.ciber || c.ciber.includes(f.ciber)) && (!f.nuevo || c.nuevo) && (!f.tec || c.tecnicas.includes(f.tec)) &&
        (!tokens.length || tokens.every(t => S.idx.find(d => d.type === 'control' && d.id === c.id).all.includes(t))));
      $('#count').textContent = `${list.length} de ${S.controles.length} controles`;
      $('#list').innerHTML = list.length ? list.map(c => controlCard(c, tokens)).join('') : `<div class="empty card">Sin resultados con estos filtros.</div>`;
      const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
      history.replaceState(null, '', '#/controles' + (qs ? '?' + qs : ''));
    };
    $$('.filters .chip').forEach(b => b.addEventListener('click', () => {
      f[b.dataset.f] = b.dataset.v;
      $$(`.chip[data-f="${b.dataset.f}"]`).forEach(x => x.classList.toggle('on', x.dataset.v === b.dataset.v));
      apply();
    }));
    $('#lq').addEventListener('input', e => { f.q = e.target.value; apply(); });
    apply();
  }

  function relatedControls(c) {
    const words = s => new Set(tokenize(s).filter(w => w.length > 3));
    const mine = words(c.palabras_clave.join(' ') + ' ' + c.nombre);
    return S.controles.filter(o => o.id !== c.id).map(o => {
      const w = words(o.palabras_clave.join(' ') + ' ' + o.nombre); let n = 0; mine.forEach(x => { if (w.has(x)) n++; });
      return { o, n };
    }).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 4).map(x => x.o);
  }

  function renderControl(id) {
    const c = ctl(id);
    if (!c) return renderNotFound();
    const t = temaOf(c.tema);
    const i = S.controles.indexOf(c), prev = S.controles[i - 1], next = S.controles[i + 1];
    const key = 'c:' + c.id, st = ckGet(key);
    const backlinks = S.clausulas.filter(k => k.controles.includes(c.id)).map(k => k.id);
    const clauses = [...new Set([...c.clausulas, ...backlinks])].sort(cmpId);
    const rel = relatedControls(c);
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / <a href="#/controles">Controles</a> / <a href="#/controles?tema=${t.id}">${esc(t.nombre)}</a> / ${c.id}</div>
      <div class="detail">
        <article>
          <header class="detail-head t${c.tema}">
            <span class="ctl-id">ISO/IEC 27002 · ${c.id} &nbsp;|&nbsp; ISO/IEC 27001 Anexo A.${c.id}</span>
            <h1>${esc(c.nombre)}</h1>
            <p class="en">${esc(c.en)}</p>
            <div class="quick" style="margin:0">${temaBadge(c.tema)}${newBadge(c)}</div>
          </header>

          <section class="card block"><h3><span class="ico b">◎</span>Propósito del control (resumen)</h3><p style="margin:0">${esc(c.objetivo)}</p></section>

          <section class="card block"><h3><span class="ico v">✓</span>Cómo auditarlo — procedimientos sugeridos</h3>
            <ol class="steps">${c.procedimientos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
            <p class="small muted" style="margin:14px 0 6px">Técnicas recomendadas:</p>
            <div class="quick" style="margin:0">${c.tecnicas.map(x => `<a class="chip" href="#/tecnica/${x}" title="${esc(tec(x)?.descripcion)}">${esc(tec(x)?.nombre || x)}</a>`).join('')}</div>
          </section>

          <div class="grid g2">
            <section class="card block"><h3><span class="ico g">▤</span>Evidencias esperadas</h3><ul class="list ev">${listItems(c.evidencias)}</ul></section>
            <section class="card block"><h3><span class="ico r">!</span>Riesgos asociados si falla</h3><ul class="list rk">${listItems(c.riesgos)}</ul></section>
          </div>

          <section class="card block"><h3><span class="ico y">⇄</span>Relación con ISO/IEC 27001</h3>
            <p style="margin:0 0 10px">Este control aparece en el <b>Anexo A.${c.id}</b> de ISO/IEC 27001:2022. Su inclusión o exclusión debe justificarse en la <a href="#/clausula/6.1.3">Declaración de Aplicabilidad (cláusula 6.1.3 d)</a> a partir de la <a href="#/clausula/6.1.2">evaluación de riesgos</a>.</p>
            ${clauses.length ? `<p class="small muted" style="margin:0 0 6px">Cláusulas relacionadas:</p><div class="quick" style="margin:0">${clauses.map(k => `<a class="chip" href="#/clausula/${k}">${k} · ${esc(cla(k)?.titulo || '')}</a>`).join('')}</div>` : ''}
          </section>

          ${rel.length ? `<h2>Controles relacionados</h2><div class="grid g2">${rel.map(o => controlCard(o)).join('')}</div>` : ''}

          <div class="pager">
            ${prev ? `<a class="btn" href="#/control/${prev.id}">← ${prev.id} ${esc(prev.nombre)}</a>` : '<span></span>'}
            ${next ? `<a class="btn" href="#/control/${next.id}">${next.id} ${esc(next.nombre)} →</a>` : ''}
          </div>
        </article>

        <aside class="side">
          <div class="card no-print">
            <h3>Mi evaluación</h3>
            ${estadoSelect(key)}
            <textarea data-note="${key}" placeholder="Notas, hallazgos, referencia de evidencia…" style="margin-top:8px">${esc(st.n)}</textarea>
            <p class="small muted" style="margin:6px 0 0">Se guarda en este navegador. <a href="#/checklist">Ver checklist</a></p>
          </div>
          <div class="card">
            <h3>Atributos (27002)</h3>
            <dl class="attr">
              <dt>Tipo de control</dt><dd>${c.tipo.map(x => `<a class="chip" href="#/controles?tipo=${x}">${x}</a>`).join('')}</dd>
              <dt>Propiedades de seguridad</dt><dd>${c.cia.map(x => `<a class="chip" href="#/controles?cia=${x}">${CIA[x]}</a>`).join('')}</dd>
              <dt>Conceptos de ciberseguridad</dt><dd>${c.ciber.map(x => `<a class="chip" href="#/controles?ciber=${x}">${x}</a>`).join('')}</dd>
              <dt>Palabras clave</dt><dd>${c.palabras_clave.map(x => `<a class="chip" href="#/buscar?q=${encodeURIComponent(x)}">${esc(x)}</a>`).join('')}</dd>
            </dl>
          </div>
          <div class="card no-print">
            <h3>Fuentes oficiales</h3>
            <div class="grid" style="gap:8px">
              <a class="btn" href="${ISO27002}" target="_blank" rel="noopener">ISO/IEC 27002:2022 ↗</a>
              <a class="btn" href="${ISO27001}" target="_blank" rel="noopener">ISO/IEC 27001:2022 ↗</a>
              <button class="btn" id="copyLink" type="button">Copiar enlace de la ficha</button>
              <button class="btn" type="button" onclick="window.print()">Imprimir ficha</button>
            </div>
          </div>
        </aside>
      </div>`;
    bindCkInputs();
    $('#copyLink').addEventListener('click', e => { navigator.clipboard?.writeText(location.href); e.target.textContent = '¡Enlace copiado!'; });
  }

  function renderClausulas() {
    const groups = [...new Set(S.clausulas.map(c => c.grupo))];
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Cláusulas 27001</div>
      <h1>Requisitos ISO/IEC 27001:2022 (cláusulas 4 a 10)</h1>
      <p class="lead">Lo que el SGSI <b>debe</b> cumplir. Son requisitos obligatorios: no pueden excluirse para obtener la certificación (a diferencia de los controles del Anexo A).</p>
      ${groups.map(g => `<h2>${esc(g)}</h2><div class="grid g3">${S.clausulas.filter(c => c.grupo === g).map(clauseCard).join('')}</div>`).join('')}`;
  }

  function renderClausula(id) {
    const c = cla(id);
    if (!c) return renderNotFound();
    const i = S.clausulas.indexOf(c), prev = S.clausulas[i - 1], next = S.clausulas[i + 1];
    const key = 'k:' + c.id, st = ckGet(key);
    const ctrls = [...new Set([...c.controles, ...S.controles.filter(x => x.clausulas.includes(c.id)).map(x => x.id)])].sort(cmpId);
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / <a href="#/clausulas">Cláusulas 27001</a> / ${c.id}</div>
      <div class="detail">
        <article>
          <header class="detail-head tk">
            <span class="ctl-id">ISO/IEC 27001:2022 · Cláusula ${c.id}</span>
            <h1>${esc(c.titulo)}</h1>
            <p class="en">${esc(c.grupo)} · Ciclo PHVA: ${esc(c.phva)}</p>
            <div class="quick" style="margin:0">${c.documentada ? '<span class="badge doc">Exige información documentada</span>' : ''}${c.id === '6.3' ? '<span class="badge new">Nuevo 2022</span>' : ''}</div>
          </header>
          <section class="card block"><h3><span class="ico b">◎</span>Qué exige (resumen)</h3><p style="margin:0">${esc(c.requisito)}</p></section>
          <section class="card block"><h3><span class="ico v">?</span>Preguntas del auditor</h3><ul class="list q">${listItems(c.preguntas)}</ul></section>
          <div class="grid g2">
            <section class="card block"><h3><span class="ico g">▤</span>Evidencias esperadas</h3><ul class="list ev">${listItems(c.evidencias)}</ul></section>
            <section class="card block"><h3><span class="ico r">!</span>Riesgos si no se cumple</h3><ul class="list rk">${listItems(c.riesgos)}</ul></section>
          </div>
          ${ctrls.length ? `<h2>Controles 27002 que lo apoyan</h2><div class="grid g2">${ctrls.map(x => controlCard(ctl(x))).join('')}</div>` : ''}
          <div class="pager">
            ${prev ? `<a class="btn" href="#/clausula/${prev.id}">← ${prev.id} ${esc(prev.titulo)}</a>` : '<span></span>'}
            ${next ? `<a class="btn" href="#/clausula/${next.id}">${next.id} ${esc(next.titulo)} →</a>` : ''}
          </div>
        </article>
        <aside class="side">
          <div class="card no-print">
            <h3>Mi evaluación</h3>
            ${estadoSelect(key)}
            <textarea data-note="${key}" placeholder="Notas, hallazgos, referencia de evidencia…" style="margin-top:8px">${esc(st.n)}</textarea>
          </div>
          <div class="card"><h3>Palabras clave</h3><div class="quick" style="margin:0">${c.palabras_clave.map(x => `<a class="chip" href="#/buscar?q=${encodeURIComponent(x)}">${esc(x)}</a>`).join('')}</div></div>
          <div class="card no-print"><h3>Fuente oficial</h3><a class="btn" href="${ISO27001}" target="_blank" rel="noopener">ISO/IEC 27001:2022 ↗</a></div>
        </aside>
      </div>`;
    bindCkInputs();
  }

  function renderRelacion() {
    const R = S.meta.relacion;
    const phva = ['Planificar', 'Hacer', 'Verificar', 'Actuar'];
    // Mapa: cada grupo de cláusulas -> controles relacionados
    const groups = [...new Set(S.clausulas.map(c => c.grupo))];
    const mapRows = groups.map(g => {
      const ids = new Set();
      S.clausulas.filter(c => c.grupo === g).forEach(k => { k.controles.forEach(x => ids.add(x)); S.controles.filter(x => x.clausulas.includes(k.id)).forEach(x => ids.add(x.id)); });
      return { g, ids: [...ids].sort(cmpId) };
    });
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Cómo se complementan</div>
      <h1>Cómo se complementan ISO/IEC 27001 e ISO/IEC 27002</h1>
      <p class="lead">${esc(R.resumen)}</p>

      <div class="versus">
        <div class="card"><span class="badge tk">ISO/IEC 27001:2022</span><h3 style="margin-top:10px">Marco de requisitos y certificación</h3>
          <ul class="list"><li>Cláusulas 4–10: sistema de gestión (obligatorias)</li><li>Anexo A: 93 controles de referencia</li><li>Declaración de Aplicabilidad (SoA)</li><li>Base de la auditoría de certificación</li></ul></div>
        <div class="vs">⇄</div>
        <div class="card"><span class="badge t8">ISO/IEC 27002:2022</span><h3 style="margin-top:10px">Guía técnica de implementación</h3>
          <ul class="list"><li>Mismos 93 controles, con propósito y guía</li><li>4 temas: organizacional, personas, físico, tecnológico</li><li>Atributos para filtrar (tipo, CID, conceptos ciber…)</li><li>Referencia para evaluar eficacia</li></ul></div>
      </div>

      <h2>Comparación punto a punto</h2>
      <div class="table-wrap"><table><thead><tr><th>Aspecto</th><th>ISO/IEC 27001</th><th>ISO/IEC 27002</th></tr></thead>
        <tbody>${R.comparacion.map(r => `<tr><td><b>${esc(r.aspecto)}</b></td><td>${esc(r.iso27001)}</td><td>${esc(r.iso27002)}</td></tr>`).join('')}</tbody></table></div>

      <h2>Flujo de trabajo conjunto</h2>
      <div class="flow">${R.flujo.map(p => `<div class="card"><div class="n">${p.paso}</div><h3>${esc(p.titulo)}</h3><span class="badge plain">${esc(p.norma)}</span><p class="small muted" style="margin:8px 0 0">${esc(p.texto)}</p></div>`).join('')}</div>

      <h2>Cláusulas en el ciclo PHVA</h2>
      <div class="phva">${phva.map(p => { const cs = S.clausulas.filter(c => c.phva === p); return `<div class="card"><b>${p}</b><div class="quick" style="justify-content:center">${cs.map(c => `<a class="chip" href="#/clausula/${c.id}" title="${esc(c.titulo)}">${c.id}</a>`).join('')}</div></div>`; }).join('')}</div>

      <h2>Mapa: requisitos 27001 → controles 27002</h2>
      <div class="table-wrap"><table><thead><tr><th>Grupo de cláusulas</th><th>Controles relacionados</th></tr></thead>
        <tbody>${mapRows.map(r => `<tr><td><b>${esc(r.g)}</b></td><td><div class="quick" style="margin:0">${r.ids.length ? r.ids.map(x => `<a class="chip t${ctl(x).tema}" href="#/control/${x}" title="${esc(ctl(x).nombre)}"><span class="ctl-id" style="font-size:12px">${x}</span></a>`).join('') : '<span class="muted">—</span>'}</div></td></tr>`).join('')}</tbody></table></div>
      <p class="small muted">El mapa es orientativo y se construye a partir de las relaciones registradas en <code>data/clausulas.json</code> y <code>data/controles.json</code>.</p>`;
  }

  function renderTecnicas(focus) {
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Técnicas</div>
      <h1>Técnicas de auditoría</h1>
      <p class="lead">Técnicas para obtener evidencia suficiente y apropiada (alineadas con ISO 19011 e ISO/IEC 27007). Combine técnicas: la evidencia testimonial siempre debe corroborarse.</p>
      <div class="grid g2">${S.meta.tecnicas.map(t => {
        const n = S.controles.filter(c => c.tecnicas.includes(t.id)).length;
        return `<div class="card tech" id="tec-${t.id}" ${focus === t.id ? 'style="border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)"' : ''}>
          <div class="code">${t.id}</div>
          <div><h3>${esc(t.nombre)}</h3><p style="margin:0 0 6px">${esc(t.descripcion)}</p>
          <p class="small" style="margin:0"><b>Cuándo:</b> ${esc(t.cuando)}</p>
          <p class="small muted" style="margin:2px 0 8px"><b>Limitación:</b> ${esc(t.limitacion)}</p>
          <a class="small" href="#/controles?tec=${t.id}">Usada en ${n} controles →</a></div></div>`;
      }).join('')}</div>`;
    if (focus) $('#tec-' + focus)?.scrollIntoView({ block: 'center' });
  }

  function renderFuentes() {
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Fuentes</div>
      <h1>Fuentes oficiales y de referencia</h1>
      <p class="lead">Las normas ISO/IEC son documentos con derechos de autor: esta app solo resume. Para el texto completo consulte la fuente oficial.</p>
      <div class="grid g2">${S.meta.fuentes.map(f => `<a class="card" href="${esc(f.url)}" target="_blank" rel="noopener">
        <span class="badge ${f.tipo.startsWith('Oficial') ? 'tk' : 'plain'}">${esc(f.tipo)}</span>
        <h3 style="margin-top:10px">${esc(f.titulo)} ↗</h3><p class="muted small" style="margin:0 0 6px">${esc(f.descripcion)}</p>
        <span class="small" style="word-break:break-all">${esc(f.url)}</span></a>`).join('')}</div>`;
  }

  function renderBuscar(params) {
    const q = params.get('q') || '';
    $('#q').value = q;
    const { tokens, results } = search(q);
    const labels = { control: 'Controles ISO/IEC 27002 / Anexo A', clausula: 'Requisitos ISO/IEC 27001', tecnica: 'Técnicas de auditoría', relacion: 'Cómo se complementan', fuente: 'Fuentes oficiales' };
    const byType = Object.keys(labels).map(k => ({ k, items: results.filter(r => r.d.type === k) })).filter(g => g.items.length);
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Búsqueda</div>
      <h1>Resultados para “${esc(q)}”</h1>
      <p class="count">${results.length} coincidencias en todo el contenido${byType.length ? ': ' + byType.map(g => `<a href="#g-${g.k}">${g.items.length} ${labels[g.k].split(' ')[0].toLowerCase()}</a>`).join(' · ') : ''}</p>
      ${!results.length ? `<div class="empty card"><p>No se encontró nada para “${esc(q)}”.</p><p class="small">Pruebe con sinónimos (p. ej. <a href="#/buscar?q=respaldo">respaldo</a> en vez de copia) o un numeral como <a href="#/buscar?q=8.13">8.13</a>.</p></div>` : ''}
      ${byType.map(g => `<h3 class="group-title" id="g-${g.k}">${labels[g.k]} <span class="pill">${g.items.length}</span></h3>
        <div class="card" style="padding:0">${g.items.map(r => `<a class="result" href="${esc(r.d.url)}" ${r.d.ext ? 'target="_blank" rel="noopener"' : ''}>
          <div class="top">${r.d.tema ? `<span class="ctl-id t${r.d.tema}">${r.d.id}</span>` : (r.d.type === 'clausula' ? `<span class="ctl-id tk">${r.d.id}</span>` : '')}<b>${hl(r.d.title, tokens)}</b>${r.d.tema && ctl(r.d.id).nuevo ? '<span class="badge new">Nuevo 2022</span>' : ''}</div>
          <div class="where">${esc(r.d.sub)} · coincide en: ${esc(r.best.l)}</div>
          <div class="snip">${snippet(r.best.t, tokens)}</div></a>`).join('')}</div>`).join('')}`;
  }

  function renderChecklist(params) {
    const which = params.get('ver') || 'controles';
    const items = which === 'clausulas'
      ? S.clausulas.map(c => ({ key: 'k:' + c.id, id: c.id, nombre: c.titulo, grupo: c.grupo, url: `#/clausula/${c.id}`, t: 'k' }))
      : S.controles.map(c => ({ key: 'c:' + c.id, id: c.id, nombre: c.nombre, grupo: temaOf(c.tema).corto, url: `#/control/${c.id}`, t: c.tema }));
    const counts = {}; ESTADOS.forEach(e => counts[e.id] = 0);
    items.forEach(it => counts[ckGet(it.key).s]++);
    const total = items.length, done = total - counts.pendiente;
    view().innerHTML = `
      <div class="crumbs"><a href="#/inicio">Inicio</a> / Mi checklist</div>
      <div class="section-head"><div><h1>Mi checklist de auditoría</h1><p class="lead" style="margin:0">Registre el estado de cada requisito o control. Se guarda localmente en este navegador.</p></div>
        <div class="quick"><button class="btn primary" id="csv">Exportar CSV (Excel)</button><button class="btn" id="json">Respaldar JSON</button><label class="btn" for="imp">Importar JSON<input id="imp" type="file" accept="application/json" hidden></label><button class="btn" id="reset">Reiniciar</button></div></div>
      <div class="card" style="margin:18px 0">
        <div class="section-head" style="margin-bottom:8px"><b>${done} de ${total} evaluados (${Math.round(done / total * 100)}%)</b>
          <div class="quick" style="margin:0"><a class="chip ${which === 'controles' ? 'on' : ''}" href="#/checklist?ver=controles">Controles (93)</a><a class="chip ${which === 'clausulas' ? 'on' : ''}" href="#/checklist?ver=clausulas">Cláusulas (${S.clausulas.length})</a></div></div>
        <div class="progress">${ESTADOS.filter(e => e.id !== 'pendiente').map(e => `<span class="st-${e.id}" style="width:${counts[e.id] / total * 100}%" title="${e.label}: ${counts[e.id]}"></span>`).join('')}</div>
        <div class="legend">${ESTADOS.filter(e => e.id !== 'pendiente').map(e => `<span><i class="st-${e.id}"></i>${e.label}: <b>${counts[e.id]}</b></span>`).join('')}</div>
      </div>
      <div class="table-wrap"><table class="ck-table"><thead><tr><th>N.º</th><th>${which === 'clausulas' ? 'Requisito' : 'Control'}</th><th>${which === 'clausulas' ? 'Grupo' : 'Tema'}</th><th>Estado</th><th>Notas / evidencia</th></tr></thead>
      <tbody>${items.map(it => `<tr><td><a class="ctl-id t${it.t}" href="${it.url}">${it.id}</a></td><td>${esc(it.nombre)}</td><td class="small muted">${esc(it.grupo)}</td><td>${estadoSelect(it.key)}</td><td><input data-note="${it.key}" value="${esc(ckGet(it.key).n)}" placeholder="—"></td></tr>`).join('')}</tbody></table></div>`;
    bindCkInputs(() => renderChecklist(params));

    const download = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); URL.revokeObjectURL(a.href); };
    $('#csv').addEventListener('click', () => {
      const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const rows = [['Norma', 'Numeral', 'Nombre', 'Grupo/Tema', 'Estado', 'Notas']];
      S.clausulas.forEach(c => rows.push(['ISO/IEC 27001', c.id, c.titulo, c.grupo, estadoLabel(ckGet('k:' + c.id).s), ckGet('k:' + c.id).n]));
      S.controles.forEach(c => rows.push(['ISO/IEC 27002 / Anexo A', c.id, c.nombre, temaOf(c.tema).nombre, estadoLabel(ckGet('c:' + c.id).s), ckGet('c:' + c.id).n]));
      download('checklist-auditoria-27001-27002.csv', '﻿' + rows.map(r => r.map(q).join(';')).join('\r\n'), 'text/csv;charset=utf-8');
    });
    $('#json').addEventListener('click', () => download('checklist-auditoria.json', JSON.stringify(S.ck, null, 2), 'application/json'));
    $('#imp').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try { const data = JSON.parse(await file.text()); if (typeof data !== 'object' || Array.isArray(data)) throw 0; S.ck = data; saveCk(); renderChecklist(params); }
      catch { alert('El archivo no es un respaldo válido.'); }
    });
    $('#reset').addEventListener('click', () => { if (confirm('¿Borrar todas las evaluaciones y notas guardadas en este navegador?')) { S.ck = {}; saveCk(); renderChecklist(params); } });
  }

  function renderNotFound() {
    view().innerHTML = `<div class="empty card"><h2>No encontrado</h2><p>El elemento solicitado no existe. <a href="#/inicio">Volver al inicio</a></p></div>`;
  }

  function bindCkInputs(onChange) {
    $$('[data-ck]').forEach(s => s.addEventListener('change', () => { ckSet(s.dataset.ck, { s: s.value }); onChange && onChange(); }));
    $$('[data-note]').forEach(t => t.addEventListener('input', () => ckSet(t.dataset.note, { n: t.value })));
  }

  /* ---------------- router ---------------- */
  function route() {
    const raw = location.hash.replace(/^#\/?/, '') || 'inicio';
    const [path, qs] = raw.split('?');
    const [name, arg] = [path.split('/')[0], decodeURIComponent(path.split('/').slice(1).join('/'))];
    const params = new URLSearchParams(qs || '');
    const active = { control: 'controles', clausula: 'clausulas', tecnica: 'tecnicas', buscar: '' }[name] ?? name;
    $$('#tabs a').forEach(a => a.classList.toggle('active', a.dataset.route === active));
    hideSuggest();
    if (name !== 'buscar') $('#q').value = '';
    const R = {
      inicio: renderInicio, controles: () => renderControles(params), control: () => renderControl(arg),
      clausulas: renderClausulas, clausula: () => renderClausula(arg), relacion: renderRelacion,
      tecnicas: () => renderTecnicas(), tecnica: () => renderTecnicas(arg), fuentes: renderFuentes,
      buscar: () => renderBuscar(params), checklist: () => renderChecklist(params)
    };
    (R[name] || renderNotFound)();
    if (name !== 'tecnica') window.scrollTo(0, 0);
    const h1 = $('h1', view()); document.title = (h1 ? h1.textContent + ' · ' : '') + 'Biblia de Auditoría ISO/IEC 27001 · 27002';
  }

  /* ---------------- buscador global con sugerencias ---------------- */
  let sel = -1;
  const hideSuggest = () => { const s = $('#suggest'); if (s) { s.hidden = true; s.innerHTML = ''; } sel = -1; };
  function showSuggest(q) {
    const box = $('#suggest');
    if (!q.trim()) return hideSuggest();
    const { tokens, results } = search(q, 8);
    box.innerHTML = results.map(r => `<a href="${esc(r.d.url)}" ${r.d.ext ? 'target="_blank" rel="noopener"' : ''} role="option">
        <span class="badge ${r.d.tema ? 't' + r.d.tema : 'plain'}" style="min-width:48px;justify-content:center">${r.d.type === 'control' || r.d.type === 'clausula' ? r.d.id : typeIcon[r.d.type]}</span>
        <span><b>${hl(r.d.title, tokens)}</b><br><span class="small muted">${esc(r.d.sub)}</span></span></a>`).join('')
      + `<a class="more" href="#/buscar?q=${encodeURIComponent(q)}">Ver todos los resultados para “${esc(q)}” →</a>`;
    box.hidden = false; sel = -1;
  }
  function initSearch() {
    const input = $('#q'), box = $('#suggest');
    let timer;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => showSuggest(input.value), 90); });
    input.addEventListener('focus', () => input.value && showSuggest(input.value));
    input.addEventListener('keydown', e => {
      const links = $$('a', box);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!links.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
        links.forEach((a, i) => a.classList.toggle('active', i === sel));
      } else if (e.key === 'Escape') { hideSuggest(); input.blur(); }
    });
    $('#searchForm').addEventListener('submit', e => {
      e.preventDefault();
      const links = $$('a', box);
      if (sel >= 0 && links[sel]) { links[sel].click(); return; }
      if (input.value.trim()) location.hash = '#/buscar?q=' + encodeURIComponent(input.value.trim());
      input.blur();
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) hideSuggest(); });
    box.addEventListener('click', e => { if (e.target.closest('a')) setTimeout(hideSuggest, 0); });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); input.select(); }
    });
  }

  /* ---------------- arranque ---------------- */
  async function init() {
    $('#themeBtn').addEventListener('click', () => {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = t; localStorage.setItem('bas-theme', t);
    });
    const B = window.BAS || {};
    const missing = ['meta', 'clausulas', 'controles'].filter(k => !B[k]);
    if (missing.length) {
      view().innerHTML = `<div class="empty card"><h2>No se pudo cargar la base de datos</h2><p>Faltan o tienen errores: ${missing.map(m => `<code>data/${m}.js</code>`).join(', ')}</p><p class="small">Revise la consola del navegador (F12) para ver el error de formato.</p></div>`;
      return;
    }
    [S.controles, S.clausulas, S.meta] = [B.controles, B.clausulas, B.meta];
    S.controles.sort((a, b) => cmpId(a.id, b.id));
    $('#legal').textContent = S.meta.nota_legal;
    loadCk(); updateCkCount(); buildIndex(); initSearch();
    window.addEventListener('hashchange', route);
    route();
  }
  init();
})();
