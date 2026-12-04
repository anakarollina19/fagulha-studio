/* dc-lite: runtime leve para os componentes da Fagulha (estado, templates e eventos). */
(function () {
  'use strict';
  var SVGNS = 'http://www.w3.org/2000/svg';
  var REG = {};
  var HREFS = { 'Main.dc.html': 'index.html', 'Clinica.dc.html': 'clinica.html', 'Restaurante.dc.html': 'restaurante.html', 'Advocacia.dc.html': 'advocacia.html', 'Loja.dc.html': 'loja.html', 'Celular.dc.html': 'celular.html' };
  var injected = {};
  var rootEl = null, rootInst = null, pending = false;

  function schedule() {
    if (pending || !rootEl) return;
    pending = true;
    (window.requestAnimationFrame || setTimeout)(function () { pending = false; renderRoot(); });
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; this.__kids = {}; }
  DCLogic.prototype.setState = function (o) {
    if (typeof o === 'function') o = o(this.state, this.props);
    Object.assign(this.state, o || {});
    schedule();
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  function lookup(expr, scope) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    if (/^'.*'$|^".*"$/.test(expr)) return expr.slice(1, -1);
    var parts = expr.split('.');
    var v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function interp(str, scope) {
    return str.replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, e) { var v = lookup(e, scope); return v == null ? '' : String(v); });
  }
  function disp(e) { var f = this.__h && this.__h[e.type]; if (f) f(e); }
  function listen(el, type) { el.__lt = el.__lt || {}; if (!el.__lt[type]) { el.addEventListener(type, disp); el.__lt[type] = 1; } }

  function kids(node, scope, ctx, out) { for (var c = node.firstChild; c; c = c.nextSibling) build(c, scope, ctx, out); }

  function build(node, scope, ctx, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-if') { var c = lookup((node.getAttribute('value') || '').replace(/^\{\{|\}\}$/g, ''), scope); if (c) kids(node, scope, ctx, out); return; }
    if (tag === 'sc-for') {
      var list = lookup((node.getAttribute('list') || '').replace(/^\{\{|\}\}$/g, ''), scope) || [];
      var as = node.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) { var sc = Object.create(scope); sc[as] = list[i]; sc.$index = i; kids(node, sc, ctx, out); }
      return;
    }
    if (tag === 'dc-import') {
      var name = node.getAttribute('name');
      ctx.counts[name] = (ctx.counts[name] || 0) + 1;
      var key = name + '#' + ctx.counts[name];
      var inst = ctx.owner.__kids[key];
      if (!inst) { inst = make(name); ctx.owner.__kids[key] = inst; }
      renderComp(inst, out);
      return;
    }
    var el = node.namespaceURI === SVGNS ? document.createElementNS(SVGNS, tag) : document.createElement(tag);
    var attrs = node.attributes;
    for (var a = 0; a < attrs.length; a++) {
      var n = attrs[a].name, v = attrs[a].value;
      if (n.indexOf('hint-') === 0) continue;
      var whole = v.match(/^\{\{\s*([^}]+?)\s*\}\}$/);
      if (n.indexOf('on') === 0 && n.length > 2) {
        if (whole) { var fn = lookup(whole[1], scope); if (typeof fn === 'function') { var type = n.slice(2); (el.__h || (el.__h = {}))[type] = fn; listen(el, type); } }
        continue;
      }
      var val = whole ? lookup(whole[1], scope) : interp(v, scope);
      if (n === 'value' && (tag === 'input' || tag === 'textarea' || tag === 'select')) { el.__val = val == null ? '' : String(val); continue; }
      if (n === 'checked' || n === 'disabled') { var on = !!val && val !== 'false'; if (on) el.setAttribute(n, ''); el[n] = on; continue; }
      if (whole && (val === false || val == null)) continue;
      if (n === 'href' && typeof val === 'string' && HREFS[val]) val = HREFS[val];
      el.setAttribute(n, String(val));
    }
    var ch = [];
    kids(node, scope, ctx, ch);
    for (var k = 0; k < ch.length; k++) el.appendChild(ch[k]);
    if (el.__val !== undefined) el.value = el.__val;
    out.push(el);
  }

  function injectHelmet(name) {
    if (injected[name]) return;
    injected[name] = true;
    var t = document.createElement('template');
    t.innerHTML = REG[name].helmet;
    Array.prototype.slice.call(t.content.childNodes).forEach(function (n) {
      if (n.nodeType !== 1) return;
      if (n.localName === 'link' && document.head.querySelector('link[href="' + n.getAttribute('href') + '"]')) return;
      document.head.appendChild(n);
    });
  }

  function make(name) {
    var def = REG[name];
    if (!def) throw new Error('Componente não encontrado: ' + name);
    var inst = new def.cls({});
    inst.__kids = inst.__kids || {};
    inst.__name = name;
    return inst;
  }

  function renderComp(inst, out) {
    var def = REG[inst.__name];
    injectHelmet(inst.__name);
    if (!def.tplNode) { var t = document.createElement('template'); t.innerHTML = def.tpl; def.tplNode = t.content; }
    var vals = inst.renderVals() || {};
    kids(def.tplNode, vals, { owner: inst, counts: {} }, out);
  }

  function renderRoot() {
    var tmp = document.createElement('div');
    var out = [];
    renderComp(rootInst, out);
    out.forEach(function (n) { tmp.appendChild(n); });
    window.morphdom(rootEl, tmp, {
      childrenOnly: true,
      onBeforeElUpdated: function (from, to) {
        from.__h = to.__h;
        if (to.__h) for (var t in to.__h) listen(from, t);
        if (to.__val !== undefined && document.activeElement === from && from.value === to.__val) { to.value = from.value; }
        return true;
      }
    });
  }

  window.DCLite = {
    register: function (name, def) { REG[name] = def; },
    mount: function (name, el) {
      rootEl = el || document.getElementById('app');
      rootInst = make(name);
      renderRoot();
    }
  };
})();
