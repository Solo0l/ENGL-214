/* ═══════════════════════════════════════════════════════════════
   dashboard.js — Dashboard & quick overview
   ═══════════════════════════════════════════════════════════════ */
'use strict';

window.dashboard = (() => {
  let timerHandle = null;

  /* ── Compute overall progress ── */
  function computeProgress() {
    const s = App.getState();
    const graded = COURSE.assignments.filter(a => a.graded);
    const totalWeight = graded.reduce((sum, a) => sum + a.weight, 0); // should be 100
    const doneWeight  = graded
      .filter(a => s.assignments[a.id]?.done)
      .reduce((sum, a) => sum + a.weight, 0);
    return { done: doneWeight, total: totalWeight, pct: Math.round((doneWeight / totalWeight) * 100) };
  }

  /* ── Upcoming deadlines (next 5 not done) ── */
  function getUpcoming() {
    const s = App.getState();
    const today = new Date(); today.setHours(0,0,0,0);
    return COURSE.assignments
      .filter(a => {
        const due = new Date(a.date); due.setHours(0,0,0,0);
        return !s.assignments[a.id]?.done && due >= today;
      })
      .slice(0, 6);
  }

  /* ── Quick action buttons ── */
  function renderQuickActions() {
    const actions = [
      { label: 'Write Report',    icon: '📝', section: 'report',    color: '#2563eb' },
      { label: 'Exam Prep',       icon: '📚', section: 'exam',      color: '#7c3aed' },
      { label: 'Job Skills',      icon: '💼', section: 'jobs',      color: '#0891b2' },
      { label: 'All Deadlines',   icon: '📅', section: 'deadlines', color: '#16a34a' },
    ];
    return actions.map(a => `
      <button class="quick-action-btn" onclick="App.navigate('${a.section}')" style="--qa-color:${a.color}">
        <span class="qa-icon">${a.icon}</span>
        <span class="qa-label">${a.label}</span>
      </button>`).join('');
  }

  /* ── Stat cards row ── */
  function renderStats() {
    const s    = App.getState();
    const prog = computeProgress();
    const done = COURSE.assignments.filter(a => s.assignments[a.id]?.done).length;
    const total= COURSE.assignments.length;
    const absences = (s.absences || 0) + Math.floor((s.lates || 0) / 3);
    const upcoming = getUpcoming();
    const nextDue  = upcoming[0];
    const daysLeft = nextDue ? App.daysUntil(nextDue.date) : null;

    const absColor = absences >= 4 ? '#dc2626' : absences >= 2 ? '#d97706' : '#16a34a';
    const progColor= prog.pct >= 70 ? '#16a34a' : prog.pct >= 40 ? '#d97706' : '#2563eb';

    return `
    <div class="card-grid-4" style="margin-bottom:24px">
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#eff6ff">📊</div>
        <div class="stat-card-value" style="color:${progColor}">${prog.pct}%</div>
        <div class="stat-card-label">Grade weight complete</div>
        <div class="progress-bar-wrap" style="margin-top:8px">
          <div class="progress-bar-fill" style="width:${prog.pct}%;background:${progColor}"></div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#f0fdf4">✅</div>
        <div class="stat-card-value" style="color:#16a34a">${done}<span style="font-size:16px;font-weight:500;color:#64748b"> / ${total}</span></div>
        <div class="stat-card-label">Assignments completed</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#fffbeb">🎓</div>
        <div class="stat-card-value" style="color:${absColor}">${absences}</div>
        <div class="stat-card-label">Effective absences${absences >= 4 ? ' ⚠️' : ''}</div>
        ${absences >= 4 ? '<div style="font-size:11px;color:#dc2626;margin-top:2px">Upgrade ineligible!</div>' : ''}
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#fef3f2">⏰</div>
        <div class="stat-card-value" style="color:${daysLeft <= 3 ? '#d97706' : '#1e293b'}">${daysLeft !== null ? daysLeft : '—'}</div>
        <div class="stat-card-label">${nextDue ? 'Days to: ' + nextDue.label.split(' ').slice(0,3).join(' ') : 'No upcoming deadlines'}</div>
      </div>
    </div>`;
  }

  /* ── Countdown cards ── */
  function renderCountdowns() {
    const upcoming = getUpcoming();
    if (!upcoming.length) return '<p class="text-muted text-center" style="padding:20px">All upcoming assignments are complete! 🎉</p>';

    return upcoming.map(a => {
      const d = App.daysUntil(a.date);
      const cls = d <= 3 ? 'warn' : d <= 0 ? 'past' : '';
      const daysClass = d <= 3 ? 'warn' : d > 0 ? '' : 'past';
      const dateStr = new Date(a.date).toLocaleDateString('en-GB', { weekday:'short', day:'numeric', month:'short' });

      return `
      <div class="countdown-card ${cls}" id="cd-${a.id}">
        <div>
          <div class="countdown-name">
            ${a.label}
            ${!a.graded ? '<span class="badge-ng">NG</span>' : `<span class="tag" style="margin-left:6px;font-size:10px">${a.weight}%</span>`}
          </div>
          <div class="countdown-date">${dateStr}</div>
        </div>
        <div class="countdown-timer">
          ${d > 0
            ? `<div class="countdown-days ${daysClass}" id="cd-days-${a.id}">${d}</div>
               <div class="countdown-unit">day${d !== 1 ? 's' : ''} left</div>`
            : d === 0
            ? `<div class="countdown-days" style="color:#dc2626">TODAY</div>`
            : `<div class="countdown-days past">Past</div>`
          }
        </div>
      </div>`;
    }).join('');
  }

  /* ── Report progress mini-view ── */
  function renderReportProgress() {
    const s = App.getState();
    const r = s.report;
    const steps = [
      { label: 'Topic',    done: !!r.topic    },
      { label: 'Outline',  done: !!r.outline  },
      { label: 'Abstract', done: !!r.abstract },
      { label: 'Draft 1',  done: !!r.draft1   },
      { label: 'Draft 2',  done: !!r.draft2   },
      { label: 'Draft 3',  done: !!r.draft3   },
    ];
    const stepsComplete = steps.filter(x => x.done).length;

    return `
    <div class="card" style="margin-top:24px">
      <div class="card-head">
        Report Writing Progress
        <button class="btn btn-sm btn-outline" onclick="App.navigate('report')">Open →</button>
      </div>
      <div style="padding:16px 20px">
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
          ${steps.map((st, i) => `
            <div style="display:flex;align-items:center;gap:4px">
              <div style="width:28px;height:28px;border-radius:50%;background:${st.done ? '#16a34a' : i === stepsComplete ? '#2563eb' : '#e2e8f0'};color:${st.done || i === stepsComplete ? '#fff' : '#94a3b8'};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${st.done ? '✓' : i + 1}</div>
              <span style="font-size:12px;color:${st.done ? '#16a34a' : i === stepsComplete ? '#2563eb' : '#94a3b8'}">${st.label}</span>
              ${i < steps.length - 1 ? '<span style="color:#e2e8f0;margin:0 2px">›</span>' : ''}
            </div>`).join('')}
        </div>
        ${r.title ? `<div style="margin-top:12px;font-size:13px;color:#64748b">Title: <strong style="color:#1e293b">${escHtml(r.title)}</strong></div>` : ''}
        ${r.draft3 ? `<div style="margin-top:4px;font-size:12px;color:#16a34a">Draft 3 word count: <strong>${App.wordCount(r.draft3)}</strong> / 1,600–1,900</div>` : ''}
      </div>
    </div>`;
  }

  /* ── Continuity status banner ── */
  function renderContinuityStatus() {
    const s = App.getState();
    const r = s.report;
    if (!r.draft1 && !r.draft3) return '';

    const sourceIds = r.sources.map(src => src.id);
    const d1Used  = (r.draft1Sources || []);
    const d3Used  = (r.draft3Sources || []);
    const overlap = d1Used.filter(id => d3Used.includes(id));

    if (r.draft3 && d1Used.length > 0 && overlap.length < 2) {
      return `<div class="alert alert-warn" style="margin-bottom:0;margin-top:16px">
        ⚠️ <strong>Continuity Warning:</strong> Draft 3 must cite at least 2 of the same sources as Draft 1.
        Currently only <strong>${overlap.length}</strong> shared source(s) detected.
      </div>`;
    }
    if (r.draft3 && overlap.length >= 2) {
      return `<div class="alert alert-success" style="margin-bottom:0;margin-top:16px">
        ✓ Continuity OK — ${overlap.length} shared sources across drafts.
      </div>`;
    }
    return '';
  }

  /* ── Main render ── */
  function render() {
    const el = document.getElementById('section-dashboard');
    if (!el) return;

    el.innerHTML = `
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>ENGL 214 · Academic and Professional Communication · KFUPM · T252</p>
    </div>

    ${renderStats()}

    <div class="card-grid-2" style="margin-bottom:24px">
      <div class="card">
        <div class="card-head">Quick Actions</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:16px">
          ${renderQuickActions()}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          Upgrade Eligibility (+2%)
          <button class="btn btn-sm btn-secondary" onclick="App.navigate('deadlines')">Details</button>
        </div>
        <div id="upgrade-checklist-dash" style="padding:4px 0"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        Upcoming Deadlines
        <button class="btn btn-sm btn-outline" onclick="App.navigate('deadlines')">Full schedule →</button>
      </div>
      <div style="padding:16px;display:flex;flex-direction:column;gap:10px" id="countdown-list">
        ${renderCountdowns()}
      </div>
    </div>

    ${renderReportProgress()}
    ${renderContinuityStatus()}

    <div class="card" style="margin-top:24px">
      <div class="card-head">Grade Boundaries</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;padding:16px">
        ${COURSE.gradeBoundaries.map(g => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--gray-50);border:1px solid var(--gray-200);border-radius:8px;padding:8px 14px;min-width:56px">
            <span style="font-size:15px;font-weight:800;color:var(--blue)">${g.letter}</span>
            <span style="font-size:11px;color:var(--text-muted)">${g.min}%+</span>
          </div>`).join('')}
      </div>
    </div>`;

    // Inject upgrade checklist into dashboard panel
    renderDashUpgrade();

    // Restart live timer
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = setInterval(tickCountdowns, 60000);
  }

  /* ── Render upgrade summary into dashboard card ── */
  function renderDashUpgrade() {
    const el = document.getElementById('upgrade-checklist-dash');
    if (!el) return;
    const s = App.getState();
    const effAbs = (s.absences || 0) + Math.floor((s.lates || 0) / 3);
    const checks = [
      [effAbs < 4,               `< 4 absences (${effAbs} now)`],
      [s.upgrade.min_grade,      'Grade ≥ D (60%)'],
      [COURSE.assignments.filter(a=>a.graded).every(a=>s.assignments[a.id]?.done), 'All assignments done'],
      [COURSE.assignments.filter(a=>a.graded).every(a=>!s.assignments[a.id]?.late), 'All submitted on time'],
      [s.upgrade.no_plagiarism,  'No plagiarism penalty'],
      [s.upgrade.video,          'Video recording submitted'],
      [s.upgrade.no_asking,      "Didn't ask about upgrade"],
    ];
    const allOk = checks.every(([v]) => v);
    el.innerHTML = checks.map(([ok, lbl]) =>
      `<div style="display:flex;align-items:center;gap:8px;padding:7px 20px;font-size:13px;border-bottom:1px solid var(--gray-100)">
        <span style="color:${ok ? '#16a34a' : '#ef4444'};font-weight:700">${ok ? '✓' : '✗'}</span>
        <span style="color:${ok ? '#1e293b' : '#64748b'}">${lbl}</span>
      </div>`).join('') +
    `<div style="padding:10px 20px">
      <div class="upgrade-result ${allOk ? 'eligible' : 'ineligible'}">${allOk ? '★ Eligible for +2% upgrade' : 'Not yet eligible'}</div>
    </div>`;
  }

  /* ── Tick: update day counters ── */
  function tickCountdowns() {
    const upcoming = getUpcoming();
    upcoming.forEach(a => {
      const el = document.getElementById(`cd-days-${a.id}`);
      if (el) el.textContent = App.daysUntil(a.date);
    });
  }

  return { render };
})();

/* ── Quick action button styles (injected once) ── */
(function injectQaStyles() {
  const style = document.createElement('style');
  style.textContent = `
  .quick-action-btn {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    padding: 16px 8px;
    border-radius: var(--radius-lg);
    background: color-mix(in srgb, var(--qa-color) 8%, white);
    border: 1.5px solid color-mix(in srgb, var(--qa-color) 20%, transparent);
    transition: all 150ms ease;
    cursor: pointer;
  }
  .quick-action-btn:hover { background: color-mix(in srgb, var(--qa-color) 14%, white); transform: translateY(-1px); box-shadow: 0 4px 8px rgba(0,0,0,.08); }
  .qa-icon  { font-size: 24px; }
  .qa-label { font-size: 12.5px; font-weight: 600; color: var(--qa-color); }
  `;
  document.head.appendChild(style);
})();

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
