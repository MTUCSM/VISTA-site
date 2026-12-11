// VISTA website – links and overlay cards
//
// ---------------------------------------------------------------
// EDIT THESE TWO ADDRESSES
// ---------------------------------------------------------------
// The Sliabh Luachra web map. Paste its full address between the quotes,
// e.g. 'https://example.github.io/sliabh-luachra-map/'
var WEBMAP_URL = '';

// The Cobh experience on itch.io, e.g. 'https://yourname.itch.io/cobh'
var ITCH_URL = '';
// ---------------------------------------------------------------

(function () {
  // Fill in the web map embed and the itch.io button on the case study pages.
  // While an address is empty, the page shows a "coming soon" note instead.
  function setLinks(selector, url) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (!url) return;
      if (el.tagName === 'IFRAME') el.src = url;
      else el.href = url;
      var box = el.closest('[data-when-set]');
      if (box) box.hidden = false;
    });
    document.querySelectorAll(selector.replace(']', '-missing]')).forEach(function (el) {
      el.hidden = !!url;
    });
  }
  setLinks('[data-webmap]', WEBMAP_URL);
  setLinks('[data-itch]', ITCH_URL);

  // Hide any video player whose src has not been filled in yet.
  document.querySelectorAll('.video').forEach(function (box) {
    var v = box.querySelector('video, iframe');
    var src = v && (v.getAttribute('src') || (v.querySelector('source') && v.querySelector('source').getAttribute('src')));
    if (!src) box.hidden = true;
  });

  // Overlay cards: click (or press Enter/Space on) an update card to open it.
  function open(card) {
    var dlg = document.getElementById(card.getAttribute('data-modal'));
    if (!dlg) return;
    dlg.showModal();
    dlg._opener = card;
  }
  document.querySelectorAll('.upd[data-modal]').forEach(function (card) {
    card.addEventListener('click', function () { open(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); }
    });
  });

  document.querySelectorAll('dialog.modal').forEach(function (dlg) {
    dlg.querySelector('.modal-close').addEventListener('click', function () { dlg.close(); });
    // Close when clicking the dark area outside the card.
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      // Stop any video that is playing, and return focus to the card.
      dlg.querySelectorAll('video').forEach(function (v) { v.pause(); });
      dlg.querySelectorAll('iframe').forEach(function (f) { var s = f.src; f.src = s; });
      if (dlg._opener) dlg._opener.focus();
    });
  });
})();
