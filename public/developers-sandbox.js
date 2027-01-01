(function () {
  var presetEl = document.getElementById('sandbox-preset');
  var pathEl = document.getElementById('sandbox-path');
  var acceptEl = document.getElementById('sandbox-accept');
  var runBtn = document.getElementById('sandbox-run');
  var statusEl = document.getElementById('sandbox-status');
  var ctEl = document.getElementById('sandbox-ct');
  var timeEl = document.getElementById('sandbox-time');
  var outEl = document.getElementById('sandbox-output');
  if (!presetEl || !pathEl || !acceptEl || !runBtn || !outEl) return;

  presetEl.addEventListener('change', function () {
    var val = presetEl.value;
    pathEl.value = val;
    if (val.indexOf('format=md') !== -1) {
      acceptEl.value = 'text/markdown';
    } else {
      acceptEl.value = 'application/json';
    }
  });

  async function runRequest() {
    var rawPath = (pathEl.value || '/api/v1/health').trim();
    if (rawPath.charAt(0) !== '/') rawPath = '/' + rawPath;
    if (rawPath.indexOf('//') === 0) rawPath = '/api/v1/health';
    runBtn.disabled = true;
    runBtn.textContent = 'Running...';
    statusEl.className = 'status-pill';
    statusEl.textContent = '...';
    ctEl.textContent = '';
    timeEl.textContent = '';
    var t0 = performance.now();
    try {
      var res = await fetch(rawPath, {
        method: 'GET',
        headers: { Accept: acceptEl.value },
      });
      var ms = Math.round(performance.now() - t0);
      var ct = res.headers.get('content-type') || 'unknown';
      var apiVer = res.headers.get('x-api-version') || res.headers.get('api-version');
      var rl = res.headers.get('ratelimit') || res.headers.get('ratelimit-policy');
      var metaParts = [ms + ' ms'];
      if (apiVer) metaParts.push('v=' + apiVer);
      if (rl) metaParts.push('RateLimit: ' + rl);
      var text = await res.text();
      statusEl.textContent = res.status + ' ' + res.statusText;
      statusEl.className = 'status-pill ' + (res.ok ? 'ok' : 'err');
      ctEl.textContent = ct;
      timeEl.textContent = metaParts.join(' · ');
      if (ct.indexOf('json') !== -1) {
        try {
          outEl.textContent = JSON.stringify(JSON.parse(text), null, 2);
        } catch (e) {
          outEl.textContent = text;
        }
      } else {
        outEl.textContent = text.slice(0, 8000);
      }
    } catch (err) {
      statusEl.textContent = 'Network Error';
      statusEl.className = 'status-pill err';
      outEl.textContent = String(err);
    } finally {
      runBtn.disabled = false;
      runBtn.textContent = 'Run Request';
    }
  }

  runBtn.addEventListener('click', runRequest);
  runRequest();
})();
