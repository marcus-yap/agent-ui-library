(function () {
  var MAX_OUTPUT = 20000;
  var presetEl = document.getElementById('sandbox-preset');
  var formEl = document.getElementById('sandbox-form');
  var pathEl = document.getElementById('sandbox-path');
  var acceptEl = document.getElementById('sandbox-accept');
  var runBtn = document.getElementById('sandbox-run');
  var statusEl = document.getElementById('sandbox-status');
  var ctEl = document.getElementById('sandbox-ct');
  var timeEl = document.getElementById('sandbox-time');
  var outEl = document.getElementById('sandbox-output');
  if (!presetEl || !formEl || !pathEl || !acceptEl || !runBtn || !statusEl || !ctEl || !timeEl || !outEl) return;

  presetEl.addEventListener('change', function () {
    pathEl.value = presetEl.value;
    acceptEl.value = presetEl.value.indexOf('format=md') !== -1 ? 'text/markdown' : 'application/json';
  });

  function show(state, status, type, time, output) {
    statusEl.className = 'status-pill' + (state ? ' ' + state : '');
    statusEl.textContent = status;
    ctEl.textContent = type;
    timeEl.textContent = time;
    if (output !== undefined) outEl.textContent = output;
  }

  // The browser decides what the address means, so that spellings such as "/\\host" cannot leave this site.
  function localUrl(raw) {
    try {
      var url = new URL(raw, location.origin);
      return url.origin === location.origin ? url : null;
    } catch (e) {
      return null;
    }
  }

  async function runRequest() {
    if (runBtn.disabled) return;
    var url = localUrl(pathEl.value.trim() || '/api/v1/health');
    if (!url) {
      show('err', 'Not sent', '', '', 'The sandbox only calls this site. Use a path such as /api/v1/health.');
      return;
    }
    runBtn.disabled = true;
    runBtn.textContent = 'Running…';
    show('', '…', '', '');
    var t0 = performance.now();
    try {
      var res = await fetch(url, { headers: { Accept: acceptEl.value } });
      var ms = Math.round(performance.now() - t0);
      var type = res.headers.get('content-type') || 'unknown';
      var apiVersion = res.headers.get('x-api-version') || res.headers.get('api-version');
      var rateLimit = res.headers.get('ratelimit') || res.headers.get('ratelimit-policy');
      var meta = [ms + ' ms'];
      if (apiVersion) meta.push('v=' + apiVersion);
      if (rateLimit) meta.push('RateLimit: ' + rateLimit);
      var text = await res.text();
      if (type.indexOf('json') !== -1) {
        try {
          text = JSON.stringify(JSON.parse(text), null, 2);
        } catch (e) {
          // Show the text as it came.
        }
      }
      if (text.length > MAX_OUTPUT) {
        text = text.slice(0, MAX_OUTPUT) + '\n\n[Shortened. The full response has ' + text.length + ' characters.]';
      }
      show(res.ok ? 'ok' : 'err', (res.status + ' ' + res.statusText).trim(), type, meta.join(' · '), text);
    } catch (err) {
      show('err', 'Network Error', '', '', String(err));
    } finally {
      runBtn.disabled = false;
      runBtn.textContent = 'Run Request';
    }
  }

  // A form, so that Enter in the path field also runs the request.
  formEl.addEventListener('submit', function (event) {
    event.preventDefault();
    runRequest();
  });
})();
