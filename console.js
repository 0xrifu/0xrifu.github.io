// Hunt console — the only interactive surface on the page.
// Click-driven tabs, full keyboard support, reduced-motion respected.
(function () {
  var lanes = {
    method: [
      "eligibility + anti-duplicate check, in writing, before hunting",
      "threat model before surface mapping",
      "deep over wide: one target to the root",
      "unknowns named, never dressed up as clean"
    ],
    lanes: [
      "smart contracts: oracle, liquidation, value-flow edges",
      "web/API: auth, session, injection, one-account abuse",
      "wallets: blind signing, permits, ownership proofs",
      "code-only: SDKs, clients, signing surfaces"
    ],
    proof: [
      "runnable proof, twice, from a clean state",
      "negative controls included",
      "severity argued from the program's own table",
      "if it can't be reproduced, it doesn't get filed"
    ]
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var panel = document.getElementById('panel-console');
  var out = document.getElementById('console-out');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(key) {
    out.innerHTML = '';
    lanes[key].forEach(function (line, i) {
      var li = document.createElement('li');
      li.textContent = line;
      if (!reduceMotion) {
        li.className = 'enter';
        li.style.animationDelay = (i * 45) + 'ms';
      }
      out.appendChild(li);
    });
  }

  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    show(tab.dataset.lane);
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });

  show('method');
})();
