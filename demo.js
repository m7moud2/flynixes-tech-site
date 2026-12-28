(() => {
  'use strict';

  const estimator = document.getElementById('scope-estimator');
  if (!estimator) return;

  const trackEl = document.getElementById('est-track');
  const paceEl = document.getElementById('est-pace');
  const addonEls = [...estimator.querySelectorAll('input[type="checkbox"][data-addon]')];
  const outTitle = document.getElementById('est-title');
  const outDuration = document.getElementById('est-duration');
  const outList = document.getElementById('est-list');
  const attachBtn = document.getElementById('est-attach');
  const briefField = document.getElementById('fx-brief');

  const tracks = {
    devops: {
      title: 'DevOps & Docker Deployment Sprint',
      weeks: [1, 2],
      radioId: 'fx-devops',
      base: [
        'Multi-stage non-root Dockerfile & docker-compose.yml',
        'Environment configuration & health check endpoints',
        'Deployment guide & full repository handover',
      ],
    },
    mvp: {
      title: 'MVP Build Sprint',
      weeks: [3, 6],
      radioId: 'fx-mvp',
      base: [
        'Architecture blueprint & core user flow scope',
        'Web or Flutter mobile UI + backend API + database',
        'Live containerized staging/production deployment',
      ],
    },
    k8s: {
      title: 'Kubernetes & Observability Package',
      weeks: [1, 3],
      radioId: 'fx-partner',
      base: [
        'Declarative K8s manifests (Secrets, ConfigMap, PVC, Probes)',
        'Resource limits & automated YAML validation',
        'Operational runbook & handover walkthrough',
      ],
    },
  };

  const render = () => {
    const t = tracks[trackEl.value] || tracks.devops;
    const fast = paceEl.value === 'fast';
    const extras = addonEls.filter((el) => el.checked);

    let minW = t.weeks[0];
    let maxW = t.weeks[1];
    if (extras.length >= 3) maxW += 1;
    if (fast) {
      minW = Math.max(1, minW);
      maxW = Math.max(minW, maxW - 1);
    }

    outTitle.textContent = t.title;
    outDuration.textContent = minW === maxW ? `Estimated: ~${minW} week${minW > 1 ? 's' : ''}` : `Estimated: ${minW}–${maxW} weeks`;

    outList.textContent = '';
    [...t.base, ...extras.map((el) => el.dataset.addon)].forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      outList.append(li);
    });
  };

  [trackEl, paceEl, ...addonEls].forEach((el) => el?.addEventListener('change', render));

  attachBtn?.addEventListener('click', () => {
    const t = tracks[trackEl.value] || tracks.devops;
    const radio = document.getElementById(t.radioId);
    if (radio) radio.checked = true;
    const extras = addonEls.filter((el) => el.checked).map((el) => el.dataset.addon);
    const paceLabel = paceEl.value === 'fast' ? 'Fast-track' : 'Standard';
    if (briefField) {
      const lines = [
        `Track: ${t.title} (${paceLabel})`,
        `Timeline: ${outDuration.textContent.replace('Estimated: ', '')}`,
      ];
      if (extras.length) lines.push(`Add-ons: ${extras.join('; ')}`);
      lines.push('Goal / context: ');
      briefField.value = lines.join('\n');
      briefField.focus();
    }
  });

  render();
})();
