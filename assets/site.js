(() => {
  'use strict';
  const data = window.DDL;
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const panel = $('#panel');
  const body = $('#panel-body');
  const menu = $('.menu-button');
  const bar = $('.bar');
  let returnTo = null;

  function element(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const obj = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    obj.setAttribute('aria-hidden', 'true');
    obj.append(use);
    return obj;
  }

  // Only a recognised model page can reveal a record.
  function destination(raw, service) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      const url = new URL(raw.trim());
      const host = url.hostname.replace(/^www\./, '');
      if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
      if (service === 'printables') {
        return host === 'printables.com' && /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?model\/[1-9]\d*(?:-[^/]+)?(?:\/|$)/i.test(url.pathname) ? url.href : null;
      }
      return host === 'huggingface.co' && url.pathname.split('/').filter(Boolean).length >= 2 ? url.href : null;
    } catch { return null; }
  }

  const releases = data.software.filter(s => s.name && destination(s.huggingFace, 'software'));
  const published = data.experiments.filter(item => destination(item.printables, 'printables'));

  function sourceLink(text, href, label) {
    const a = element('a', 'row-link', text);
    a.href = href;
    a.setAttribute('aria-label', text + ' — ' + label);
    a.append(icon('out'));
    return a;
  }

  function recordButton(el, item) {
    el.type = 'button';
    el.setAttribute('aria-haspopup', 'dialog');
    el.setAttribute('aria-label', 'View experiment — ' + item.name);
    el.addEventListener('click', () => openRecord(item));
  }

  function setDrawing(img, part) {
    img.src = './assets/' + part.file;
    img.alt = part.label + ' in top and profile views, length ' + part.length;
  }

  function makeClassifiedCard(item) {
    const card = $('#classified-experiment').content.firstElementChild.cloneNode(true);
    card.id = item.id.toLowerCase();
    card.setAttribute('aria-label', item.id + ', unreleased experiment');
    $('.reference', card).textContent = item.id.replace('-', '–');
    $('h3', card).textContent = item.pending?.title || 'Xxxxxxxx Xxxxxxxx';
    $('.card-copy p', card).textContent = item.pending?.line || 'The duck declined to comment.';
    $('.card-tail span', card).textContent = data.releasePending;
    return card;
  }

  function makeCard(item) {
    const link = destination(item.printables, 'printables');
    if (!link) return makeClassifiedCard(item);
    const card = $('#experiment').content.firstElementChild.cloneNode(true);
    card.id = item.id.toLowerCase();
    $('.reference', card).textContent = item.id.replace('-', '–');
    $('.part-label', card).textContent = item.label;
    setDrawing($('.drawing', card), item.drawings[0]);
    const art = $('.open-sheet', card);
    $('h3', card).textContent = item.name;
    $('.card-copy p', card).textContent = item.line;
    recordButton(art, item);
    art.setAttribute('aria-label', [item.id, item.label, 'View component drawings'].join(' · '));
    $('.card-tail', card).append(sourceLink('View on Printables', link, item.name));
    return card;
  }

  function details(rows) {
    const list = element('dl', 'data');
    for (const [label, value] of rows) {
      if (!value) continue;
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', value));
      list.append(row);
    }
    return list;
  }

  function prepare(ref, title) {
    if (!panel.open) returnTo = document.activeElement;
    $('#panel-ref').textContent = ref;
    $('#panel-title').textContent = title;
    body.replaceChildren();
    panel.scrollTop = 0;
  }
  function show(focus) {
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    (focus || $('#dismiss')).focus({preventScroll:true});
  }
  function openRecord(item, selected = 0) {
    const link = destination(item.printables, 'printables');
    if (!link) return;
    prepare(item.id + '   /   Technical data sheet', item.name);
    const controls = element('div', 'record-views');
    const drawing = element('img', 'record-image');
    const status = element('div', 'sr-only');
    status.setAttribute('aria-live', 'polite');
    drawing.width = 420;
    drawing.height = 234;
    const parts = item.drawings;
    function selectPart(i) {
      setDrawing(drawing, parts[i]);
      all('button', controls).forEach((btn, j) => btn.setAttribute('aria-pressed', String(j === i)));
      status.textContent = drawing.alt;
    }
    if (parts.length > 1) {
      controls.setAttribute('role','group');
      controls.setAttribute('aria-label','Component drawings');
      parts.forEach((part, i) => {
        const btn = element('button', '', part.label);
        btn.type = 'button';
        btn.addEventListener('click', () => selectPart(i));
        controls.append(btn);
      });
    } else {
      controls.append(element('span', 'single-view', item.label));
    }
    selectPart(selected);
    body.append(controls, drawing, status, element('p','record-text',item.abstract));
    body.append(details([['Components',item.includes],['Division',item.division]]));
    const a = sourceLink('View on Printables', link, item.name);
    a.classList.add('detail-link');
    body.append(a);
    show();
  }

  function openAbout() {
    prepare('Doom Duck Labs', 'About the lab');
    const text = element('div', 'prose');
    data.about.forEach(p => text.append(element('p','',p)));
    for (const item of published) {
      if (item.about) text.append(element('p', '', item.about));
    }
    body.append(text);
    show();
  }
  function openObservations() {
    prepare('Doom Duck Labs', 'Field observations');
    const list = element('div', 'field-list');
    const counter = new Map();
    for (const record of data.observations) {
      const item = published.find(r => r.id === record.experiment);
      if (!item || !record.note) continue;
      const next = (counter.get(item.id) || 0) + 1;
      counter.set(item.id,next);
      const n = 'OBS–' + item.id.split('-')[1] + '–' + String(next).padStart(3,'0');
      const entry = element('article', 'field-entry');
      entry.append(element('span','meta',n), element('h3','',item.name),element('p','',record.note));
      entry.append(details([['Researcher', record.researcher],['Location',record.location],['Material',record.material]]));
      list.append(entry);
    }
    if (!list.children.length) list.append(element('p','',data.observationsEmpty));
    body.append(list);
    show();
  }

  const normal = text => String(text).toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  function openSearch() {
    prepare('Doom Duck Labs', 'Search the catalogue');
    const input = element('input', 'search-input');
    input.type = 'search';
    input.setAttribute('aria-label', 'Search by part, experiment or code');
    input.placeholder = 'Part, experiment or code';
    input.autocomplete = 'off';
    const results = element('ul', 'result-list');
    const report = element('p','sr-only');
    report.setAttribute('role','status');
    body.append(input,report,results);
    function result(subtitle, control) {
      const row = element('li');
      control.prepend(element('span','meta',subtitle));
      row.append(control);
      results.append(row);
    }
    function render() {
      results.replaceChildren();
      const query = normal(input.value);
      function matches(fields) { return !query || fields.some(v => normal(v).includes(query)); }
      const exactPart = query && published.some(item =>
        item.drawings.some(d => normal(d.label) === query));
      for (const item of published) {
        const part = query ? item.drawings.findIndex(d => normal(d.label) === query) : 0;
        if (exactPart && part < 0) continue;
        if (!matches([item.name,item.label,item.id,item.includes,item.division,item.line,item.abstract,
          ...item.drawings.map(d => d.label), '3D print files', 'Printables'])) continue;
        const btn = element('button','row-link');
        btn.append(element('span','',item.name),icon('plus'));
        btn.addEventListener('click',()=>openRecord(item,Math.max(0,part)));
        result(item.id+' / '+item.label, btn);
      }
      for (const release of releases) {
        if (matches([release.name,release.description,'software','Hugging Face'])) {
          const a = sourceLink(release.name,destination(release.huggingFace, 'software'),'Hugging Face');
          result('Software / Hugging Face',a);
        }
      }
      const count = results.childElementCount;
      report.textContent = count + (count === 1 ? ' result' : ' results');
      if (!count) {
        const message = (!releases.length && query && matches(['software','Hugging Face']))
          ? data.softwareEmpty : 'No matching records. Try another part or experiment number.';
        results.append(element('li','empty-notice',message));
      }
    }
    input.addEventListener('input',render);
    input.addEventListener('keydown',e => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        $('.row-link',results)?.click();
      }
    });
    render();
    show(input);
  }

  function setMenu(open) {
    bar.classList.toggle('expanded',open);
    menu.setAttribute('aria-expanded',String(open));
    $('use',menu).setAttribute('href',open?'#close':'#menu');
  }
  menu.addEventListener('click',()=>{
    const opening = !bar.classList.contains('expanded');
    setMenu(opening);
    if (opening) $('#navigation a').focus({preventScroll:true});
  });
  document.addEventListener('click',e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('focusin',e => {
    if (!bar.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown',e => {
    if (panel.open) return;
    if (e.key === 'Escape' && bar.classList.contains('expanded')) {
      setMenu(false); menu.focus();
    }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openSearch();
    }
  });
  matchMedia('(max-width:56rem)').addEventListener('change',()=>setMenu(false));
  const panels = { about:openAbout, observations:openObservations, search:openSearch };
  all('[data-panel]').forEach(button => button.addEventListener('click', () => {
    const mobile = bar.classList.contains('expanded');
    if (mobile) {setMenu(false); menu.focus();}
    panels[button.dataset.panel]();
  }));
  $('#dismiss').addEventListener('click',()=>panel.close());
  panel.addEventListener('click',e => {
    if (e.target !== panel) return;
    const b = panel.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    if (returnTo?.isConnected && returnTo !== document.body) returnTo.focus({preventScroll:true});
    body.replaceChildren();
  });
  function markActive() {
    const key = location.hash === '#software' ? '#software' : '#print-files';
    all('#navigation a').forEach(link => {
      if (link.hash === key) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange',markActive);
  markActive();
  all('[data-copy]').forEach(el => {
    const value = data[el.dataset.copy];
    if (typeof value === 'string') el.textContent = value;
  });
  for (const item of data.experiments) $('#cards').append(makeCard(item));
  if (releases.length) {
    $('.software-status').textContent = 'Available on Hugging Face';
    for (const release of releases) {
      const entry = element('article','software-item');
      const copy = element('div');
      copy.append(element('h3','',release.name), element('p','',release.description));
      entry.append(copy,sourceLink('Open on Hugging Face', destination(release.huggingFace, 'software'),release.name));
      $('#programmes').append(entry);
    }
  }
})();

