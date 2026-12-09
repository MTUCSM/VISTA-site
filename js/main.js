// VISTA website – contact form
//
// 1. The address shown in the footer (and used as a fallback):
var CONTACT_EMAIL = 'hello@example.com';
//
// 2. Your Formspree form ID – the last part of the endpoint Formspree gives you.
//    e.g. for https://formspree.io/f/xabcdwxy put 'xabcdwxy'.
//    Leave it empty ('') and the form will open the visitor's email app instead.
var FORMSPREE_ID = '';

(function () {
  var link = document.getElementById('contact-link');
  if (link) {
    link.href = 'mailto:' + CONTACT_EMAIL;
    link.textContent = CONTACT_EMAIL;
  }

  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('contact-status');
  var button = form.querySelector('button[type="submit"]');

  function show(msg, ok) {
    if (!status) return;
    status.textContent = msg;
    status.style.color = ok ? '#17606E' : '#9A2A1A';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();

    if (!FORMSPREE_ID) {
      var subject = 'VISTA website enquiry' + (name ? ' from ' + name : '');
      var body = message + '\n\n' + name + (email ? ' (' + email + ')' : '');
      window.location.href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    button.disabled = true;
    show('Sending…', true);
    fetch('https://formspree.io/f/' + FORMSPREE_ID, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (res) {
      if (res.ok) {
        form.reset();
        show('Thanks – your message has been sent. We’ll be in touch soon.', true);
      } else {
        show('Sorry, something went wrong. Please email us at ' + CONTACT_EMAIL + '.', false);
      }
    }).catch(function () {
      show('Sorry, something went wrong. Please email us at ' + CONTACT_EMAIL + '.', false);
    }).then(function () {
      button.disabled = false;
    });
  });
})();
