/* MOUNTAINBIKE LUZERN – Interaktionen (ohne Bibliotheken) */
(function () {
  'use strict';

  /* ---------- Handy-Menü: nach Klick auf einen Link schliessen ---------- */
  document.querySelectorAll('details.mnav').forEach(function (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) menu.removeAttribute('open');
    });
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.removeAttribute('open');
    });
  });

  /* ---------- Filter (Events und News) ---------- */
  function setPressed(buttons, active) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === active ? 'true' : 'false'); });
  }

  // Events: Karten mit data-cat; "Alle" zeigt alles ausser der Leer-Karte
  document.querySelectorAll('section').forEach(function (section) {
    var chips = Array.prototype.slice.call(section.querySelectorAll('.chip[data-filter]'));
    var cards = Array.prototype.slice.call(section.querySelectorAll('article[data-cat]'));
    if (!chips.length || !cards.length || section.querySelector('.news-year')) return;
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        setPressed(chips, chip);
        var anyReal = false;
        cards.forEach(function (c) {
          if (c.hasAttribute('data-empty')) return;
          var show = f === 'Alle' || c.getAttribute('data-cat') === f;
          c.hidden = !show;
          if (show && c.getAttribute('data-cat') === f) anyReal = true;
        });
        cards.forEach(function (c) {
          if (c.hasAttribute('data-empty')) c.hidden = !(f !== 'Alle' && c.getAttribute('data-cat') === f && !anyReal);
        });
      });
    });
  });

  // News: Beiträge nach Kategorie, leere Jahrgänge ausblenden
  var years = Array.prototype.slice.call(document.querySelectorAll('.news-year'));
  if (years.length) {
    var newsChips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
    newsChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        setPressed(newsChips, chip);
        years.forEach(function (y) {
          var visible = 0;
          y.querySelectorAll('article[data-cat]').forEach(function (a) {
            var show = f === 'Alle' || a.getAttribute('data-cat') === f;
            a.hidden = !show;
            if (show) visible++;
          });
          y.hidden = visible === 0;
        });
      });
    });
  }

  /* ---------- Shop: Warenkorb und Bestellformular ---------- */
  var form = document.getElementById('order-form');
  if (!form) return;

  var cart = [];
  var STORE = 'mbl-warenkorb';
  try { cart = JSON.parse(sessionStorage.getItem(STORE) || '[]') || []; } catch (e) { cart = []; }

  function chf(n) { return 'CHF ' + n + '.–'; }
  function save() { try { sessionStorage.setItem(STORE, JSON.stringify(cart)); } catch (e) { /* egal */ } }
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }

  function render() {
    var count = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    var total = cart.reduce(function (a, l) { return a + l.qty * l.price; }, 0);
    document.querySelectorAll('.cart-count').forEach(function (n) { n.textContent = count; });
    document.querySelectorAll('.cart-total').forEach(function (n) { n.textContent = chf(total); });
    document.getElementById('cart-empty').hidden = cart.length > 0;
    document.getElementById('cart-filled').hidden = cart.length === 0;
    var box = document.getElementById('cart-lines');
    box.textContent = '';
    cart.forEach(function (l, i) {
      var row = el('div', { style: 'display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid #454349' });
      var info = el('div', { style: 'flex: 1; min-width: 0' });
      info.appendChild(el('div', { style: 'font-weight: 600; line-height: 1.25' }, l.qty + ' × ' + l.name));
      info.appendChild(el('div', { style: 'color: #B9B4A9; font-size: 14px' }, l.size ? 'Grösse ' + l.size : 'Einheitsgrösse'));
      row.appendChild(info);
      row.appendChild(el('div', { style: 'font-weight: 700; white-space: nowrap' }, chf(l.qty * l.price)));
      var rm = el('button', { type: 'button', 'class': 'cart-remove', 'aria-label': l.name + ' entfernen' }, '×');
      rm.addEventListener('click', function () { cart.splice(i, 1); save(); render(); });
      row.appendChild(rm);
      box.appendChild(row);
    });
    if (cart.length) document.getElementById('order-error').hidden = true;
  }

  document.querySelectorAll('.product').forEach(function (p) {
    var sized = p.getAttribute('data-sized') === '1';
    var size = '';
    var qty = 1;
    var qtyEl = p.querySelector('.qty');
    var add = p.querySelector('.add-btn');
    var chips = Array.prototype.slice.call(p.querySelectorAll('.size-chip'));
    function ready() { return !sized || !!size; }
    function sync() {
      qtyEl.textContent = qty;
      add.classList.toggle('is-disabled', !ready());
      add.textContent = ready() ? 'In den Warenkorb' : 'Zuerst Grösse wählen';
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        size = c.getAttribute('data-size');
        setPressed(chips, c);
        sync();
      });
    });
    p.querySelectorAll('.qty-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        qty = Math.max(1, Math.min(20, qty + Number(b.getAttribute('data-step'))));
        sync();
      });
    });
    add.addEventListener('click', function () {
      if (!ready()) return;
      var key = p.getAttribute('data-id') + '|' + size;
      var line = cart.filter(function (l) { return l.key === key; })[0];
      if (line) line.qty += qty;
      else cart.push({ key: key, name: p.getAttribute('data-name'), size: size, qty: qty, price: Number(p.getAttribute('data-price')) });
      qty = 1;
      sync();
      save();
      render();
    });
    sync();
  });

  // Lieferart: Abholstelle nur bei Abholung zeigen und mitsenden
  var pickup = document.getElementById('pickup-field');
  var pickupSelect = pickup.querySelector('select');
  function syncDelivery() {
    var isPickup = form.querySelector('input[name="lieferung"]:checked').value === 'Abholung';
    pickup.hidden = !isPickup;
    pickupSelect.disabled = !isPickup;
  }
  form.querySelectorAll('input[name="lieferung"]').forEach(function (r) { r.addEventListener('change', syncDelivery); });
  syncDelivery();

  function cartMissing(e) {
    if (cart.length) return false;
    e.preventDefault();
    document.getElementById('order-error').hidden = false;
    document.getElementById('cart-empty').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return true;
  }
  // zuerst den Warenkorb prüfen, noch vor den Pflichtfeldern
  form.querySelector('button[type="submit"]').addEventListener('click', cartMissing);

  form.addEventListener('submit', function (e) {
    if (cartMissing(e)) return;
    var total = cart.reduce(function (a, l) { return a + l.qty * l.price; }, 0);
    document.getElementById('order-summary').value = cart.map(function (l) {
      return l.qty + ' × ' + l.name + (l.size ? ' (Grösse ' + l.size + ')' : '') + ' = ' + chf(l.qty * l.price);
    }).join('\n') + '\nTotal Artikel: ' + chf(total);
    document.getElementById('order-total').value = chf(total);
    try { sessionStorage.removeItem(STORE); } catch (err2) { /* egal */ }
  });

  render();
})();
