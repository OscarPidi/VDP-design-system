/* VDP System — preview behaviours. A plain script (no React): VDP.enhance(root) wires
   [data-vdp] elements so previews respond to pointer and keyboard like the kit's components.
   Recreated from the Figma file's states; not the kit's source code. */
(function () {
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function on(el, ev, fn) { el.addEventListener(ev, fn); }
  function setChecked(el, v) { el.setAttribute('aria-checked', v ? 'true' : 'false'); el.dataset.state = v ? 'checked' : 'unchecked'; }

  var wire = {
    // role="switch" or role="checkbox" buttons
    check: function (el) {
      setChecked(el, el.getAttribute('aria-checked') === 'true');
      on(el, 'click', function () { if (el.disabled) return; setChecked(el, el.getAttribute('aria-checked') !== 'true'); });
    },
    // a label wrapping a check/switch/radio: clicking the text toggles the control
    choice: function (el) {
      on(el, 'click', function (e) {
        var c = el.querySelector('[role=checkbox],[role=switch],[role=radio]');
        if (!c || c.contains(e.target) || c.disabled) return;
        c.click(); c.focus();
      });
    },
    radiogroup: function (el) {
      var radios = all(el, '[role=radio]');
      function select(r) { radios.forEach(function (x) { setChecked(x, x === r); x.tabIndex = x === r ? 0 : -1; }); r.focus(); }
      radios.forEach(function (r, i) {
        r.tabIndex = r.getAttribute('aria-checked') === 'true' ? 0 : -1;
        on(r, 'click', function () { if (!r.disabled) select(r); });
        on(r, 'keydown', function (e) {
          var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
          if (!d) return; e.preventDefault(); select(radios[(i + d + radios.length) % radios.length]);
        });
      });
    },
    tabs: function (el) {
      var tabs = all(el, '[role=tab]');
      var scope = el.closest('[data-vdp-tabs-scope]') || el.parentNode;
      function select(t) {
        tabs.forEach(function (x) {
          var sel = x === t; x.setAttribute('aria-selected', sel); x.tabIndex = sel ? 0 : -1; x.classList.toggle('on', sel);
          var p = x.getAttribute('aria-controls') && scope.querySelector('#' + x.getAttribute('aria-controls'));
          if (p) p.hidden = !sel;
        });
      }
      tabs.forEach(function (t, i) {
        on(t, 'click', function () { if (!t.disabled) { select(t); } });
        on(t, 'keydown', function (e) {
          var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (document.dir === 'rtl' || el.closest('[dir=rtl]')) d = -d;
          if (!d) return; e.preventDefault();
          var n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus();
        });
      });
      select(tabs.filter(function (t) { return t.classList.contains('on'); })[0] || tabs[0]);
    },
    // aria-pressed toggles; inside [data-vdp=toggle-group type=single] only one stays on
    toggle: function (el) {
      on(el, 'click', function () {
        if (el.disabled) return;
        var g = el.closest('[data-vdp-group=single]');
        var next = el.getAttribute('aria-pressed') !== 'true';
        if (g) all(g, '[aria-pressed]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); x.classList.remove('on'); });
        el.setAttribute('aria-pressed', next); el.classList.toggle('on', next);
      });
    },
    tooltip: function (el) {
      var tip = el.querySelector('.tip-pop');
      function show(v) { if (tip) tip.hidden = !v; }
      show(false);
      on(el, 'mouseenter', function () { show(true); }); on(el, 'mouseleave', function () { show(false); });
      on(el, 'focusin', function () { show(true); }); on(el, 'focusout', function () { show(false); });
      on(el, 'keydown', function (e) { if (e.key === 'Escape') show(false); });
    },
    // [data-vdp=dialog-root] holds a [data-vdp-open] trigger and a .scrim layer
    'dialog-root': function (el) {
      var layer = el.querySelector('.scrim'), trigger = el.querySelector('[data-vdp-open]');
      function open(v, quiet) {
        layer.hidden = !v; trigger.hidden = v;
        if (quiet) return;
        if (v) { var f = layer.querySelector('input,button:not([data-vdp-close])') || layer.querySelector('button'); if (f) f.focus(); }
        else trigger.focus();
      }
      on(trigger, 'click', function () { open(true); });
      all(el, '[data-vdp-close]').forEach(function (b) { on(b, 'click', function () { open(false); }); });
      on(layer, 'click', function (e) { if (e.target === layer && !layer.hasAttribute('data-vdp-modal')) open(false); });
      on(el, 'keydown', function (e) {
        if (e.key === 'Escape' && !layer.hidden) open(false);
        if (e.key === 'Tab' && !layer.hidden) { // keep focus inside the dialog
          var f = all(layer, 'button,input,textarea,[tabindex="0"]').filter(function (x) { return !x.disabled; });
          if (!f.length) return;
          if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
          else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        }
      });
      open(el.hasAttribute('data-vdp-start-open'), true);
    },
    // button that shows a spinner for 1.5s
    loading: function (el) {
      on(el, 'click', function () {
        if (el.disabled) return; var label = el.innerHTML;
        el.disabled = true; el.innerHTML = el.getAttribute('data-vdp-loading-html');
        setTimeout(function () { el.disabled = false; el.innerHTML = label; }, 1500);
      });
    },
    // collapsible: a button[aria-expanded] that toggles the element named by aria-controls
    collapsible: function (el) {
      var scope = el.closest('[data-vdp-scope]') || document;
      var target = scope.querySelector('#' + el.getAttribute('aria-controls'));
      function set(v) { el.setAttribute('aria-expanded', v); if (target) target.classList.toggle('open', v); el.textContent = v ? (el.dataset.less || 'Show less') : (el.dataset.more || 'Show more'); }
      set(el.getAttribute('aria-expanded') === 'true');
      on(el, 'click', function () { set(el.getAttribute('aria-expanded') !== 'true'); });
    },
    // removes the closest [data-vdp-removable]
    remove: function (el) {
      on(el, 'click', function () { var r = el.closest('[data-vdp-removable]'); if (r) r.remove(); });
    },
    // ---- Popups: a [data-vdp=popup] host holds a trigger [data-vdp-trigger] and a panel .pop ----
    popup: function (el) {
      var trig = el.querySelector('[data-vdp-trigger]'), pop = el.querySelector('.pop');
      var hover = el.hasAttribute('data-vdp-hover'), t;
      function set(v, quiet) {
        pop.hidden = !v; if (trig) trig.setAttribute('aria-expanded', v);
        if (v && !quiet) { var f = pop.querySelector('[role=menuitem],[role=option],input,button'); if (f && !hover) f.focus(); }
      }
      set(el.hasAttribute('data-vdp-start-open'), true);
      if (hover) {
        on(el, 'mouseenter', function () { clearTimeout(t); t = setTimeout(function () { set(true); }, 300); });
        on(el, 'mouseleave', function () { clearTimeout(t); t = setTimeout(function () { set(false); }, 150); });
        on(el, 'focusin', function () { set(true); });
        on(el, 'focusout', function (e) { if (!el.contains(e.relatedTarget)) set(false); });
      } else if (trig) {
        on(trig, 'click', function (e) { if (trig.querySelector('input')) { set(true); var i = trig.querySelector('input'); if (e.target !== i) i.focus(); return; } set(pop.hidden); });
      }
      on(el, 'keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { set(false); if (trig) trig.focus(); } });
      on(document, 'mousedown', function (e) { if (!el.contains(e.target) && !hover) set(false); });
      el.__close = function () { set(false); if (trig) trig.focus(); };
      el.__open = function () { set(true); };
    },
    // a menu: arrow keys move between items; choosing an item closes its popup
    menu: function (el) {
      on(el, 'keydown', function (e) {
        var items = all(el, '[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]').filter(function (x) { return !x.disabled && x.offsetParent; });
        var i = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
        if (e.key === 'ArrowRight' && document.activeElement.hasAttribute('aria-haspopup')) { document.activeElement.click(); }
      });
      on(el, 'click', function (e) {
        var it = e.target.closest('[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]');
        if (!it || it.disabled) return;
        if (it.getAttribute('role') === 'menuitemcheckbox') { it.setAttribute('aria-checked', it.getAttribute('aria-checked') !== 'true'); return; }
        if (it.getAttribute('role') === 'menuitemradio') {
          all(it.parentNode, '[role=menuitemradio]').forEach(function (x) { x.setAttribute('aria-checked', x === it); }); return;
        }
        if (it.hasAttribute('aria-haspopup')) { var sub = it.parentNode.querySelector('.submenu'); if (sub) { sub.hidden = !sub.hidden; it.setAttribute('aria-expanded', !sub.hidden); } return; }
        var host = el.closest('[data-vdp~=popup],[data-vdp~=contextmenu]'); if (host && host.__close) host.__close();
        var out = document.querySelector('[data-vdp-out]'); if (out) out.textContent = 'Chose: ' + it.textContent.replace(/\s+/g, ' ').trim();
      });
      all(el, '.has-sub').forEach(function (h) {
        var sub = h.querySelector('.submenu'), b = h.querySelector('[aria-haspopup]');
        on(h, 'mouseenter', function () { sub.hidden = false; b.setAttribute('aria-expanded', true); });
        on(h, 'mouseleave', function () { sub.hidden = true; b.setAttribute('aria-expanded', false); });
      });
    },
    // right-click area that opens its .pop menu at the pointer
    contextmenu: function (el) {
      var pop = el.querySelector('.pop'); pop.hidden = true;
      on(el, 'contextmenu', function (e) {
        e.preventDefault(); var r = el.getBoundingClientRect();
        pop.style.left = (e.clientX - r.left) + 'px'; pop.style.top = (e.clientY - r.top) + 'px';
        pop.hidden = false; var f = pop.querySelector('[role=menuitem]'); if (f) f.focus();
      });
      on(el, 'keydown', function (e) { if (e.key === 'Escape') pop.hidden = true; });
      on(document, 'mousedown', function (e) { if (!pop.contains(e.target)) pop.hidden = true; });
      el.__close = function () { pop.hidden = true; };
    },
    // menubar: once one menu is open, hovering another trigger switches to it
    menubar: function (el) {
      var hosts = all(el, '[data-vdp~=popup]');
      hosts.forEach(function (h) {
        var trig = h.querySelector('[data-vdp-trigger]');
        on(trig, 'mouseenter', function () {
          var open = hosts.filter(function (x) { return !x.querySelector('.pop').hidden; });
          if (open.length && open[0] !== h) { open[0].__close(); h.__open(); }
        });
        on(trig, 'keydown', function (e) {
          var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
          var n = hosts[(hosts.indexOf(h) + d + hosts.length) % hosts.length]; n.querySelector('[data-vdp-trigger]').focus();
        });
      });
    },
    // listbox inside a popup (Select, Combobox): pick an option, mirror it into the trigger / input
    listbox: function (el) {
      var host = el.closest('[data-vdp~=popup]'), multi = el.getAttribute('aria-multiselectable') === 'true';
      var input = host && host.querySelector('input[data-vdp-filter]');
      var value = host && host.querySelector('[data-vdp-value]');
      var chips = host && host.querySelector('[data-vdp-chips]');
      function opts() { return all(el, '[role=option]').filter(function (o) { return !o.hidden && o.getAttribute('aria-disabled') !== 'true'; }); }
      function active(o) { all(el, '[role=option]').forEach(function (x) { x.classList.toggle('active', x === o); }); if (o) o.scrollIntoView({ block: 'nearest' }); }
      function choose(o) {
        if (!o || o.getAttribute('aria-disabled') === 'true') return;
        if (multi) {
          var sel = o.getAttribute('aria-selected') !== 'true'; o.setAttribute('aria-selected', sel); renderChips(); if (input) { input.value = ''; filter(''); input.focus(); } return;
        }
        all(el, '[role=option]').forEach(function (x) { x.setAttribute('aria-selected', x === o); });
        var label = o.getAttribute('data-label') || o.textContent.trim();
        if (value) { value.textContent = label; value.classList.remove('ph'); }
        if (input) input.value = label;
        if (host.__close) host.__close();
      }
      function renderChips() {
        if (!chips) return; chips.innerHTML = '';
        all(el, '[role=option][aria-selected=true]').forEach(function (o) {
          var c = document.createElement('span'); c.className = 'chip'; c.textContent = o.getAttribute('data-label') || o.textContent.trim();
          var x = document.createElement('button'); x.type = 'button'; x.className = 'chip-x'; x.setAttribute('aria-label', 'Remove'); x.textContent = '×';
          on(x, 'click', function (e) { e.stopPropagation(); o.setAttribute('aria-selected', 'false'); renderChips(); });
          c.appendChild(x); chips.appendChild(c);
        });
      }
      function filter(q) {
        q = q.toLowerCase(); var any = false;
        all(el, '[role=option]').forEach(function (o) { var m = o.textContent.toLowerCase().indexOf(q) >= 0; o.hidden = !m; if (m) any = true; });
        all(el, '[role=group]').forEach(function (g) { g.hidden = !all(g, '[role=option]').some(function (o) { return !o.hidden; }); });
        var empty = el.querySelector('.empty-row'); if (empty) empty.hidden = any;
        active(opts()[0]);
      }
      on(el, 'click', function (e) { choose(e.target.closest('[role=option]')); });
      on(el, 'mousemove', function (e) { var o = e.target.closest('[role=option]'); if (o) active(o); });
      var keyTarget = input || host;
      on(keyTarget, 'keydown', function (e) {
        var list = opts(), cur = el.querySelector('.active'), i = list.indexOf(cur);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); if (host.querySelector('.pop').hidden) host.__open();
          active(list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length]);
        }
        if (e.key === 'Enter' && cur && !host.querySelector('.pop').hidden) { e.preventDefault(); choose(cur); }
      });
      if (input) {
        on(input, 'input', function () { host.__open(); filter(input.value); });
        on(input, 'focus', function () { host.__open(); });
      }
      renderChips();
    },
    // command palette: filter + arrow keys, no popup
    command: function (el) {
      var input = el.querySelector('input'), list = el.querySelector('[role=listbox]');
      function opts() { return all(list, '[role=option]').filter(function (o) { return !o.hidden; }); }
      function active(o) { all(list, '[role=option]').forEach(function (x) { x.classList.toggle('active', x === o); }); }
      on(input, 'input', function () {
        var q = input.value.toLowerCase();
        all(list, '[role=option]').forEach(function (o) { o.hidden = o.textContent.toLowerCase().indexOf(q) < 0; });
        all(list, '[role=group]').forEach(function (g) { g.hidden = !all(g, '[role=option]').some(function (o) { return !o.hidden; }); });
        list.querySelector('.empty-row').hidden = opts().length > 0; active(opts()[0]);
      });
      on(input, 'keydown', function (e) {
        var o = opts(), i = o.indexOf(list.querySelector('.active'));
        if (e.key === 'ArrowDown') { e.preventDefault(); active(o[(i + 1) % o.length]); }
        if (e.key === 'ArrowUp') { e.preventDefault(); active(o[(i - 1 + o.length) % o.length]); }
        if (e.key === 'Enter') { var a = list.querySelector('.active'); if (a) el.querySelector('[data-vdp-out]').textContent = 'Ran: ' + a.querySelector('.nm').textContent; }
      });
      on(list, 'mousemove', function (e) { var o = e.target.closest('[role=option]'); if (o) active(o); });
      on(list, 'click', function (e) { var o = e.target.closest('[role=option]'); if (o) el.querySelector('[data-vdp-out]').textContent = 'Ran: ' + o.querySelector('.nm').textContent; });
      active(opts()[0]);
    },
    // calendar: data-mode="single|range", data-month="2026-02", optional data-booked="12,13"
    calendar: function (el) {
      var mode = el.getAttribute('data-mode') || 'single';
      var parts = (el.getAttribute('data-month') || '2026-02').split('-');
      var y = +parts[0], m = +parts[1] - 1, booked = (el.getAttribute('data-booked') || '').split(',').filter(Boolean).map(Number);
      var sel = (el.getAttribute('data-selected') || '').split(',').filter(Boolean).map(function (s) { return new Date(s + 'T00:00'); });
      var host = el.closest('[data-vdp~=popup]'), out = host && host.querySelector('[data-vdp-value]');
      var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      var focusDay = sel[0] ? sel[0].getDate() : 1;
      function same(a, b) { return a && b && a.getTime() === b.getTime(); }
      function fmt(d) { return MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + ', ' + d.getFullYear(); }
      function render() {
        var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = first.getDay();
        var h = '<div class="cal-head"><button type="button" class="btn ghost icon sm" data-nav="-1" aria-label="Previous month">‹</button><div class="cal-title" aria-live="polite">' + MONTHS[m] + ' ' + y + '</div><button type="button" class="btn ghost icon sm" data-nav="1" aria-label="Next month">›</button></div>';
        h += '<div class="cal-grid" role="grid"><div class="cal-row">' + ['Su','Mo','Tu','We','Th','Fr','Sa'].map(function (d) { return '<span class="cal-wd">' + d + '</span>'; }).join('') + '</div><div class="cal-row">';
        var prevDays = new Date(y, m, 0).getDate();
        for (var i = 0; i < lead; i++) h += '<span class="cal-day out">' + (prevDays - lead + i + 1) + '</span>';
        for (var d = 1; d <= days; d++) {
          var date = new Date(y, m, d), cls = 'cal-day', isB = booked.indexOf(d) >= 0;
          var a = sel[0], b = sel[1];
          if (same(date, a) || same(date, b)) cls += ' sel';
          if (mode === 'range' && a && b && date > a && date < b) cls += ' mid';
          if (mode === 'range' && a && b && same(date, a)) cls += ' start';
          if (mode === 'range' && a && b && same(date, b)) cls += ' end';
          if (isB) cls += ' booked';
          h += '<button type="button" class="' + cls + '" data-d="' + d + '"' + (isB ? ' aria-disabled="true"' : '') + ' tabindex="' + (d === focusDay ? 0 : -1) + '" aria-label="' + fmt(date) + '">' + d + '</button>';
          if ((lead + d) % 7 === 0 && d < days) h += '</div><div class="cal-row">';
        }
        var tail = (7 - (lead + days) % 7) % 7;
        for (var t = 1; t <= tail; t++) h += '<span class="cal-day out">' + t + '</span>';
        el.innerHTML = h + '</div></div>';
      }
      function pick(d) {
        var date = new Date(y, m, d);
        if (mode === 'range') { if (!sel[0] || sel[1] || date < sel[0]) sel = [date]; else sel = [sel[0], date]; }
        else sel = [date];
        focusDay = d; render(); el.querySelector('[data-d="' + d + '"]').focus();
        if (out) {
          out.classList.remove('ph');
          out.textContent = mode === 'range' ? (sel[1] ? fmt(sel[0]) + ' – ' + fmt(sel[1]) : fmt(sel[0]) + ' – …') : fmt(sel[0]);
          if (mode === 'single' && host.__close) host.__close();
        }
      }
      on(el, 'click', function (e) {
        var n = e.target.closest('[data-nav]');
        if (n) { m += +n.getAttribute('data-nav'); if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } booked = []; focusDay = 1; render(); return; }
        var b = e.target.closest('[data-d]'); if (b && b.getAttribute('aria-disabled') !== 'true') pick(+b.getAttribute('data-d'));
      });
      on(el, 'keydown', function (e) {
        var b = e.target.closest('[data-d]'); if (!b) return;
        var mv = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!mv) return;
        e.preventDefault(); var n = el.querySelector('[data-d="' + (+b.getAttribute('data-d') + mv) + '"]');
        if (n) { b.tabIndex = -1; n.tabIndex = 0; n.focus(); focusDay = +n.getAttribute('data-d'); }
      });
      render();
    },
    // slider: data-min, data-max, data-step; one or two .thumb children; optional [data-vdp-readout]
    slider: function (el) {
      var min = +(el.getAttribute('data-min') || 0), max = +(el.getAttribute('data-max') || 100), step = +(el.getAttribute('data-step') || 1);
      var vert = el.classList.contains('vertical'), thumbs = all(el, '.thumb'), range = el.querySelector('.range');
      var vals = (el.getAttribute('data-value') || '50').split(',').map(Number);
      var readout = el.parentNode.querySelector('[data-vdp-readout]');
      function pct(v) { return (v - min) / (max - min) * 100; }
      function paint() {
        thumbs.forEach(function (t, i) { t.style[vert ? 'bottom' : 'left'] = pct(vals[i]) + '%'; t.setAttribute('aria-valuenow', vals[i]); });
        var lo = vals.length > 1 ? pct(Math.min.apply(null, vals)) : 0, hi = pct(Math.max.apply(null, vals));
        if (vert) { range.style.bottom = lo + '%'; range.style.height = (hi - lo) + '%'; } else { range.style.left = lo + '%'; range.style.width = (hi - lo) + '%'; }
        if (readout) readout.textContent = vals.join(' – ');
      }
      function setVal(i, v) { v = Math.round(Math.min(max, Math.max(min, v)) / step) * step; vals[i] = v; paint(); }
      thumbs.forEach(function (t, i) {
        t.setAttribute('role', 'slider'); t.tabIndex = el.hasAttribute('data-disabled') ? -1 : 0; t.setAttribute('aria-valuemin', min); t.setAttribute('aria-valuemax', max);
        on(t, 'keydown', function (e) {
          var d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[e.key];
          if (e.key === 'Home') d = min - vals[i]; if (e.key === 'End') d = max - vals[i];
          if (d === undefined) return; e.preventDefault(); setVal(i, vals[i] + d);
        });
      });
      function fromEvent(e) { var r = el.getBoundingClientRect(); var p = vert ? (r.bottom - e.clientY) / r.height : (e.clientX - r.left) / r.width; return min + p * (max - min); }
      on(el, 'pointerdown', function (e) {
        if (el.hasAttribute('data-disabled')) return;
        var v = fromEvent(e), i = 0;
        if (vals.length > 1) i = Math.abs(vals[0] - v) <= Math.abs(vals[1] - v) ? 0 : 1;
        setVal(i, v); thumbs[i].focus(); el.setPointerCapture(e.pointerId);
        function move(ev) { setVal(i, fromEvent(ev)); }
        function up() { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); }
        el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
      });
      paint();
    },
    // accordion: data-type="single|multiple"; each .acc-item has a trigger button and a .acc-panel
    accordion: function (el) {
      var single = el.getAttribute('data-type') !== 'multiple';
      all(el, '.acc-item').forEach(function (it) {
        var b = it.querySelector('.acc-trigger'), p = it.querySelector('.acc-panel');
        function set(v) { b.setAttribute('aria-expanded', v); p.hidden = !v; it.classList.toggle('open', v); }
        set(it.classList.contains('open'));
        on(b, 'click', function () {
          if (b.disabled) return; var v = b.getAttribute('aria-expanded') !== 'true';
          if (single && v) all(el, '.acc-item.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.acc-trigger').setAttribute('aria-expanded', false); o.querySelector('.acc-panel').hidden = true; });
          set(v);
        });
      });
    },
    // reveal: a button[aria-expanded][aria-controls] that shows/hides a region, keeping its own label
    reveal: function (el) {
      var scope = el.closest('[data-vdp-scope]') || document, t = scope.querySelector('#' + el.getAttribute('aria-controls'));
      function set(v) { el.setAttribute('aria-expanded', v); if (t) t.hidden = !v; }
      set(el.getAttribute('aria-expanded') === 'true');
      on(el, 'click', function () { set(el.getAttribute('aria-expanded') !== 'true'); });
    },
    otp: function (el) {
      var cells = all(el, 'input'), pattern = new RegExp(el.getAttribute('data-pattern') || '^[0-9]$');
      cells.forEach(function (c, i) {
        on(c, 'input', function () {
          var v = c.value.slice(-1); c.value = pattern.test(v) ? v : '';
          if (c.value && cells[i + 1]) cells[i + 1].focus(); done();
        });
        on(c, 'keydown', function (e) {
          if (e.key === 'Backspace' && !c.value && cells[i - 1]) { cells[i - 1].focus(); cells[i - 1].value = ''; e.preventDefault(); }
          if (e.key === 'ArrowLeft' && cells[i - 1]) cells[i - 1].focus();
          if (e.key === 'ArrowRight' && cells[i + 1]) cells[i + 1].focus();
        });
        on(c, 'paste', function (e) {
          e.preventDefault(); var t = (e.clipboardData.getData('text') || '').split('').filter(function (ch) { return pattern.test(ch); });
          cells.forEach(function (x, j) { if (j >= i && t.length) x.value = t.shift(); }); done();
        });
      });
      function done() { var out = el.parentNode.querySelector('[data-vdp-readout]'); var v = cells.map(function (c) { return c.value; }).join(''); if (out) out.textContent = v.length === cells.length ? 'Entered: ' + v : 'Enter your one-time password.'; }
    },
    pagination: function (el) {
      var pages = all(el, '[data-page]'), cur = 0;
      function go(i) { cur = Math.max(0, Math.min(pages.length - 1, i)); pages.forEach(function (p, j) { p.classList.toggle('outline', j === cur); p.classList.toggle('ghost', j !== cur); if (j === cur) p.setAttribute('aria-current', 'page'); else p.removeAttribute('aria-current'); }); }
      pages.forEach(function (p, i) { on(p, 'click', function () { go(i); }); });
      on(el.querySelector('[data-prev]'), 'click', function () { go(cur - 1); });
      on(el.querySelector('[data-next]'), 'click', function () { go(cur + 1); });
      go(+(el.getAttribute('data-current') || 0));
    },
    carousel: function (el) {
      var track = el.querySelector('.car-track'), slides = all(track, '.car-slide'), i = 0;
      var prev = el.querySelector('[data-prev]'), next = el.querySelector('[data-next]'), per = +(el.getAttribute('data-per') || 1);
      function go(n) { i = Math.max(0, Math.min(slides.length - per, n)); var s = slides[i]; track.style.transform = 'translateX(' + (-(s.offsetLeft - slides[0].offsetLeft)) + 'px)'; prev.disabled = i === 0; next.disabled = i >= slides.length - per; }
      on(prev, 'click', function () { go(i - 1); }); on(next, 'click', function () { go(i + 1); });
      on(el, 'keydown', function (e) { if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); });
      go(0);
    },
    // data table: row checkboxes, select-all, sortable column, filter input
    datatable: function (el) {
      var tbody = el.querySelector('tbody'), all1 = el.querySelector('[data-select-all]'), out = el.querySelector('[data-vdp-out]');
      var filterIn = el.querySelector('[data-filter]'), sortB = el.querySelector('[data-sort]'), dir = 1;
      function rows() { return all(tbody, 'tr'); }
      function count() {
        var vis = rows().filter(function (r) { return !r.hidden; }), sel = vis.filter(function (r) { return r.querySelector('[role=checkbox]').getAttribute('aria-checked') === 'true'; });
        out.textContent = sel.length + ' of ' + vis.length + ' row(s) selected.';
        all1.setAttribute('aria-checked', sel.length && sel.length === vis.length ? 'true' : 'false');
        rows().forEach(function (r) { r.classList.toggle('selected', r.querySelector('[role=checkbox]').getAttribute('aria-checked') === 'true'); });
      }
      on(tbody, 'click', function (e) { if (e.target.closest('[role=checkbox]')) setTimeout(count); });
      on(all1, 'click', function () { setTimeout(function () { var v = all1.getAttribute('aria-checked') === 'true'; rows().filter(function (r) { return !r.hidden; }).forEach(function (r) { var c = r.querySelector('[role=checkbox]'); c.setAttribute('aria-checked', v); c.dataset.state = v ? 'checked' : 'unchecked'; }); count(); }); });
      on(filterIn, 'input', function () { var q = filterIn.value.toLowerCase(); rows().forEach(function (r) { r.hidden = r.querySelector('[data-email]').textContent.toLowerCase().indexOf(q) < 0; }); count(); });
      on(sortB, 'click', function () { var rs = rows().sort(function (a, b) { return dir * (+a.dataset.amount - +b.dataset.amount); }); dir = -dir; rs.forEach(function (r) { tbody.appendChild(r); }); sortB.setAttribute('aria-sort', dir < 0 ? 'ascending' : 'descending'); });
      count();
    },
    sidebar: function (el) {
      var b = el.querySelector('[data-vdp-collapse]');
      on(b, 'click', function () { el.classList.toggle('collapsed'); b.setAttribute('aria-expanded', !el.classList.contains('collapsed')); });
      on(el, 'click', function (e) { var mb = e.target.closest('.sb-btn[data-nav]'); if (!mb) return; all(el, '.sb-btn[data-nav]').forEach(function (x) { x.classList.toggle('active', x === mb); if (x === mb) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); }); });
    },
    copy: function (el) {
      on(el, 'click', function () {
        var src = el.closest('[data-vdp-scope]').querySelector('[data-copy-src]');
        try { navigator.clipboard.writeText(src.textContent); } catch (e) {}
        var old = el.innerHTML; el.textContent = '✓'; el.setAttribute('aria-label', 'Copied');
        setTimeout(function () { el.innerHTML = old; el.setAttribute('aria-label', 'Copy'); }, 1200);
      });
    },
    questionnaire: function (el) {
      var steps = all(el, '.q-step'), i = 0, bar = el.querySelector('.q-bar > span'), label = el.querySelector('[data-q-count]');
      function show() {
        steps.forEach(function (s, j) { s.hidden = j !== i; }); bar.style.width = ((i) / (steps.length - 1)) * 100 + '%';
        label.textContent = i < steps.length - 1 ? 'Question ' + (i + 1) + ' of ' + (steps.length - 1) : 'Done';
        el.querySelector('[data-q-back]').disabled = i === 0; el.querySelector('[data-q-next]').hidden = i === steps.length - 1;
      }
      on(el, 'click', function (e) {
        var c = e.target.closest('.q-choice'); if (c) {
          var step = c.closest('.q-step'), multi = step.hasAttribute('data-multi');
          if (!multi) all(step, '.q-choice').forEach(function (x) { x.setAttribute('aria-checked', x === c); });
          else c.setAttribute('aria-checked', c.getAttribute('aria-checked') !== 'true');
        }
        if (e.target.closest('[data-q-next]')) { i = Math.min(steps.length - 1, i + 1); show(); }
        if (e.target.closest('[data-q-back]')) { i = Math.max(0, i - 1); show(); }
      });
      on(el, 'keydown', function (e) {
        if (e.target.matches('textarea,input')) return;
        var step = steps[i], k = e.key.toUpperCase(), c = step && step.querySelector('.q-choice[data-key="' + k + '"]');
        if (c) { c.click(); c.focus(); }
        if (e.key === 'Enter' && !e.target.closest('button')) { i = Math.min(steps.length - 1, i + 1); show(); }
      });
      show();
    },
    // message scroller: send appends a turn, list follows the live edge; "jump" button when scrolled up
    scroller: function (el) {
      var list = el.querySelector('.ms-list'), form = el.querySelector('form'), input = form.querySelector('input'), jump = el.querySelector('.ms-jump');
      function atBottom() { return list.scrollHeight - list.scrollTop - list.clientHeight < 24; }
      function toBottom() { list.scrollTop = list.scrollHeight; }
      function add(cls, text, who) {
        var row = document.createElement('div'); row.className = 'msg' + (cls === 'primary' ? ' end' : '');
        row.innerHTML = '<span class="avatar sm">' + who + '</span><div class="stack"><span class="bubble ' + cls + '"></span></div>';
        row.querySelector('.bubble').textContent = text; var follow = atBottom(); list.appendChild(row); if (follow) toBottom(); else jump.hidden = false;
      }
      on(form, 'submit', function (e) {
        e.preventDefault(); var t = input.value.trim(); if (!t) return; input.value = '';
        add('primary', t, 'OP'); toBottom();
        setTimeout(function () { add('secondary', 'Got it: “' + t + '”. Streaming a reply into view…', 'AI'); }, 600);
      });
      on(list, 'scroll', function () { if (atBottom()) jump.hidden = true; });
      on(jump, 'click', function () { toBottom(); jump.hidden = true; });
      toBottom();
    },
    // chart bars: hover shows a tooltip; legend buttons switch series
    chart: function (el) {
      var tip = el.querySelector('.ch-tip');
      on(el, 'mousemove', function (e) {
        var b = e.target.closest('[data-v]'); if (!b) { tip.hidden = true; return; }
        var r = el.getBoundingClientRect(); tip.hidden = false; tip.style.left = (e.clientX - r.left + 12) + 'px'; tip.style.top = (e.clientY - r.top - 12) + 'px';
        tip.innerHTML = '<b>' + b.getAttribute('data-l') + '</b><span><i style="background:' + getComputedStyle(b).fill + '"></i>' + b.getAttribute('data-s') + ' <b>' + b.getAttribute('data-v') + '</b></span>';
      });
      on(el, 'mouseleave', function () { tip.hidden = true; });
      all(el, '[data-series]').forEach(function (btn) {
        on(btn, 'click', function () {
          all(el, '[data-series]').forEach(function (x) { x.setAttribute('aria-pressed', x === btn); });
          all(el, 'g[data-g]').forEach(function (g) { g.style.display = g.getAttribute('data-g') === btn.getAttribute('data-series') ? '' : 'none'; });
        });
      });
    },
    progress: function (el) {
      var bar = el.querySelector('.range'), out = el.parentNode.querySelector('[data-vdp-readout]'), v = 13;
      function tick() { v = v >= 100 ? 0 : Math.min(100, v + 9); bar.style.width = v + '%'; el.setAttribute('aria-valuenow', v); if (out) out.textContent = v + '%'; }
      tick(); setInterval(tick, 900);
    }
  };

  function enhance(root) {
    root = root || document;
    all(root, '[data-vdp]').forEach(function (el) {
      if (el.__vdp) return; el.__vdp = true;
      el.getAttribute('data-vdp').split(' ').forEach(function (k) { if (wire[k]) wire[k](el); });
    });
  }

  window.VDP = { enhance: enhance, version: '1.1.0' };
})();
