(function () {
    'use strict';

    var preloader = document.getElementById('preloader');
    var fill      = document.getElementById('loaderLineFill');
    var percentEl = document.getElementById('loaderPercent');
    var statusEl  = document.getElementById('loaderStatus');
    var counterEl = document.getElementById('loaderCounter');

    if (!preloader || !fill || !percentEl || !statusEl || !counterEl) return;

    var statuses = [
        { until: 25,  text: 'INITIALIZING...' },
        { until: 50,  text: 'LOADING DATA...' },
        { until: 80,  text: 'PREPARING SYSTEM...' },
        { until: 100, text: 'ALMOST READY...' }
    ];

    var progress    = 0;
    var finished    = false;
    var startTime   = Date.now();
    var MIN_DURATION = 1800;

    function updateStatus(value) {
        for (var i = 0; i < statuses.length; i++) {
            if (value <= statuses[i].until) {
                statusEl.textContent = statuses[i].text;
                return;
            }
        }
        statusEl.textContent = statuses[statuses.length - 1].text;
    }

    function tick() {
        if (finished) return;

        progress += Math.random() * 3 + 2;
        if (progress > 95) progress = 95;

        var rounded = Math.floor(progress);

        if (window.innerWidth <= 768) {
            fill.style.width = rounded + '%';
        } else {
            fill.style.height = rounded + '%';
        }

        percentEl.textContent = rounded;

        var topPos = rounded > 85 ? 85 : rounded;
        counterEl.style.top = topPos + '%';

        updateStatus(rounded);

        if (progress < 95) {
            setTimeout(tick, 170);
        }
    }

    function finish() {
        if (finished) return;
        finished = true;

        fill.style.height = '100%';
        fill.style.width = '100%';
        percentEl.textContent = '100';

        counterEl.style.top = '85%';

        statusEl.textContent = 'COMPLETE';

        setTimeout(function () {
            preloader.classList.add('preloader--done');
            document.body.classList.add('is-loaded');

            setTimeout(function () {
                preloader.style.display = 'none';
            }, 1100);
        }, 400);
    }

    function tryFinish() {
        var elapsed   = Date.now() - startTime;
        var remaining = Math.max(0, MIN_DURATION - elapsed);
        setTimeout(finish, remaining);
    }

    setTimeout(tick, 200);

    if (document.readyState === 'complete') {
        tryFinish();
    } else {
        window.addEventListener('load', tryFinish);
    }

    setTimeout(finish, 6000);
})();
