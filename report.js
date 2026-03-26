/* ═══════════════════════════════════════════════════════════════
   report.js — Report Writing Assistant
   ═══════════════════════════════════════════════════════════════ */
'use strict';

window.report = (() => {

  const STEPS = [
    { id: 'topic',    label: 'Topic'    },
    { id: 'outline',  label: 'Outline'  },
    { id: 'abstract', label: 'Abstract' },
    { id: 'draft1',   label: 'Draft 1'  },
    { id: 'draft2',   label: 'Draft 2'  },
    { id: 'draft3',   label: 'Draft 3'  },
  ];

  /* ── Stepper HTML ── */
  function renderStepper(currentStep) {
    return `<div class="stepper">` +
      STEPS.map((st, i) => {
        const done   = i < currentStep;
        const active = i === currentStep;
        return `
        <div class="step-item">
          ${i > 0 ? `<div class="step-connector ${i <= currentStep ? 'done' : ''}"></div>` : ''}
          <div class="step-dot ${done ? 'done' : active ? 'active' : ''}">${done ? '✓' : i + 1}</div>
        </div>
        <span class="step-label ${active ? 'active' : ''}">${st.label}</span>`;
      }).join('') +
    `</div>`;
  }

  /* ── Source list HTML ── */
  function renderSourceList(sources, selectable, selectedIds) {
    if (!sources.length) return `<p class="text-sm text-muted">No sources added yet. Add sources in the Topic step.</p>`;
    return sources.map(src => `
      <div class="source-card">
        <div class="source-card-head">
          ${selectable ? `<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer">
            <input type="checkbox" style="margin-top:3px" data-src-id="${src.id}"
              ${selectedIds && selectedIds.includes(src.id) ? 'checked' : ''}
              onchange="report._toggleSourceSel('${src.id}',this.checked)">
            <div>
              <div class="source-apa">${escHtml(src.apa)}</div>
              ${src.notes ? `<div class="text-sm text-muted mt-4">${escHtml(src.notes)}</div>` : ''}
            </div>
          </label>` : `<div>
            <div class="source-apa">${escHtml(src.apa)}</div>
            ${src.notes ? `<div class="text-sm text-muted mt-4">${escHtml(src.notes)}</div>` : ''}
          </div>`}
          <button class="btn btn-sm" style="color:#dc2626;padding:4px 8px;flex-shrink:0" onclick="report._removeSource('${src.id}')">✕</button>
        </div>
      </div>`).join('');
  }

  /* ── Word count bar ── */
  function renderWordCountBar(text, min, max) {
    const wc = App.wordCount(text);
    const cls = wc < min ? 'word-count-short' : wc > max ? 'word-count-over' : 'word-count-ok';
    const pct = Math.min(100, Math.round((wc / max) * 100));
    const msg = wc < min ? `${min - wc} words short` : wc > max ? `${wc - max} words over limit` : 'Within range ✓';
    return `
    <div class="word-count-bar">
      <span class="${cls} font-bold">${wc} words</span>
      <span class="text-muted"> / ${min}–${max} target — ${msg}</span>
    </div>
    <div class="progress-bar-wrap mt-4">
      <div class="progress-bar-fill ${wc > max ? 'red' : wc >= min ? 'green' : 'amber'}" style="width:${pct}%"></div>
    </div>`;
  }

  /* ── Continuity check ── */
  function checkContinuity(r) {
    if (!r.draft1Sources || !r.draft3Sources || !r.draft3) return null;
    if (!r.draft1Sources.length) return null;
    const overlap = r.draft1Sources.filter(id => r.draft3Sources.includes(id));
    return { overlap: overlap.length, total: r.draft1Sources.length };
  }

  /* ══════════════════════════════ STEP RENDERERS ══════════════════════════════ */

  function renderTopicStep(r) {
    return `
    <div class="card-grid-2" style="gap:20px">
      <div class="card">
        <div class="card-head">Report Title & Topic</div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">Report Title <span class="text-muted">(must be approved)</span></label>
            <input class="input-field" id="inp-title" placeholder="e.g., Mitigating Cybersecurity Threats in Saudi Healthcare Systems…"
              value="${escHtml(r.title)}" oninput="report._saveField('title',this.value)">
            <div class="form-hint">Use Title Case. Must describe both the problem and solution focus.</div>
          </div>
          <div class="form-group">
            <label class="form-label">Topic Focus</label>
            <textarea class="editor-textarea" id="inp-topic" rows="4"
              placeholder="Describe your narrowed topic in 2–3 sentences. What specific problem will you address? In what context?"
              oninput="report._saveField('topic',this.value)">${escHtml(r.topic)}</textarea>
          </div>
          <button class="btn btn-primary" onclick="report._aiTopicHelp()">✦ AI: Suggest CS/IT Topics &amp; Titles</button>
          <div id="ai-topic-out" class="ai-response" style="display:none"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">CS/IT Topic Ideas</div>
        <div style="padding:12px">
          ${COURSE.csTopics.map(t => `
            <button class="btn btn-secondary btn-sm" style="margin:4px;text-align:left"
              onclick="document.getElementById('inp-topic').value='${escHtml(t)}';report._saveField('topic','${escHtml(t)}')">
              ${t}
            </button>`).join('')}
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:20px">
      <div class="card-head">
        Sources
        <button class="btn btn-sm btn-outline" onclick="report._showApaModal()">+ Add Source</button>
      </div>
      <div style="padding:16px" id="source-list-container">
        ${renderSourceList(r.sources, false, null)}
      </div>
    </div>

    <div class="alert alert-info" style="margin-top:16px">
      <strong>Continuity rule:</strong> The sources you add here must be cited in your In-Class Drafts, Draft 1, and at least 2 must appear in Draft 3.
    </div>`;
  }

  function renderOutlineStep(r) {
    const template = `1. Introduction
   1.1 Problem Background
   1.2 Purpose Statement
   1.3 Parameter Statement
   1.4 Audience Statement

2. [Problem Section Heading]
   2.1 [Sub-Problem 1]
   2.2 [Sub-Problem 2]
   2.3 [Sub-Problem 3]

3. [Solution Section Heading]
   3.1 [Solution 1]
   3.2 [Solution 2]

4. Evaluation of Solutions

5. Conclusion

6. Recommendations

References`;

    return `
    <div class="card-grid-2" style="gap:20px">
      <div class="card">
        <div class="card-head">Report Outline</div>
        <div class="card-body">
          <div class="alert alert-info">
            Use decimal numbering (1, 1.1, 1.1.1). At least 8 topic sentences in body sections.
            Apply parallelism, coordination, subordination, and division.
          </div>
          <textarea class="editor-textarea" id="inp-outline" rows="20"
            placeholder="${template}"
            oninput="report._saveField('outline',this.value)">${escHtml(r.outline)}</textarea>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="report._aiOutlineHelp()">✦ AI: Improve Outline</button>
            <button class="btn btn-secondary btn-sm" onclick="report._insertOutlineTemplate()">Insert Template</button>
          </div>
          <div id="ai-outline-out" class="ai-response" style="display:none"></div>
        </div>
      </div>
      <div class="card">
        <div class="card-head">Outline Rules</div>
        <div class="card-body">
          <ul class="rules-list" style="padding-left:20px">
            <li><strong>Parallelism:</strong> Use the same grammatical structure for each heading at the same level</li>
            <li><strong>Coordination:</strong> Headings at the same level should have roughly equal significance</li>
            <li><strong>Subordination:</strong> Level-2 headings are more specific than Level-1</li>
            <li><strong>Division:</strong> Each heading divided into at least 2 sub-headings</li>
            <li>All headings in <strong>Title Case</strong> and <strong>bold</strong></li>
            <li>At least <strong>8 topic sentences</strong> in the body</li>
          </ul>
          <hr class="divider">
          <div class="card-head" style="padding:0 0 10px;border:none;font-size:13px">Your Sources</div>
          ${renderSourceList(r.sources, false, null)}
        </div>
      </div>
    </div>`;
  }

  function renderAbstractStep(r) {
    return `
    <div class="card">
      <div class="card-head">Descriptive Abstract</div>
      <div class="card-body">
        <div class="alert alert-info">
          A <strong>descriptive abstract</strong> summarises what the report covers (not what it concludes).
          Approximately 4–6 sentences. Does not include numerical results or conclusions.
        </div>
        <textarea class="editor-textarea" id="inp-abstract" rows="6"
          placeholder="This report examines… The report identifies… Solutions evaluated include… The report concludes by recommending…"
          oninput="report._saveField('abstract',this.value)">${escHtml(r.abstract)}</textarea>
        <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" onclick="report._aiAbstractHelp()">✦ AI: Draft Abstract</button>
          <button class="btn btn-secondary btn-sm" onclick="report._aiImprove('abstract')">✦ AI: Improve Mine</button>
        </div>
        <div id="ai-abstract-out" class="ai-response" style="display:none"></div>
      </div>
    </div>`;
  }

  function renderDraftStep(r, draftKey, draftNum) {
    const text  = r[draftKey] || '';
    const isD1  = draftKey === 'draft1';
    const isD3  = draftKey === 'draft3';
    const cont  = draftKey === 'draft3' ? checkContinuity(r) : null;

    const d1Hint = `Draft 1: Introduction and Problems section (700–900 words).
Must include your typed-up In-Class Drafts 1 & 2 with only spelling/punctuation corrections.`;
    const d2Hint = `Draft 2: Solutions, Evaluation, Conclusion, and Recommendations (700–900 words).
Not graded but mandatory. Must include your typed-up In-Class Drafts 3 & 4.`;
    const d3Hint = `Draft 3: Complete report (1,600–1,900 words) with cover page, abstract, table of contents, body, references, and appendix.
At least 2 of the 4 Source Notes sources must be cited here.`;

    return `
    <div class="card-grid-2" style="gap:20px;align-items:start">
      <div class="card" style="grid-column:1/-1">
        <div class="card-head">
          Report Draft ${draftNum}
          ${isD3 ? '' : `<span class="text-sm text-muted">${isD1 ? '700–900 words' : '700–900 words'}</span>`}
          ${isD3 ? `<span class="text-sm text-muted">1,600–1,900 words</span>` : ''}
        </div>
        <div class="card-body">
          <div class="alert alert-info">${isD1 ? d1Hint : draftKey === 'draft2' ? d2Hint : d3Hint}</div>

          ${cont ? (cont.overlap >= 2
            ? `<div class="continuity-ok">✓ Continuity OK — ${cont.overlap} sources shared with Draft 1.</div>`
            : `<div class="continuity-warn">⚠ Continuity Warning: Only ${cont.overlap} source(s) shared with Draft 1. Need at least 2.</div>`)
          : ''}

          ${isD3 || isD1 ? `
          <div class="form-group">
            <label class="form-label">Sources cited in this draft</label>
            ${renderSourceList(r.sources, true, r[draftKey + 'Sources'] || [])}
          </div>` : ''}

          <textarea class="editor-textarea" id="inp-${draftKey}" rows="22"
            oninput="report._saveDraftField('${draftKey}',this.value)">${escHtml(text)}</textarea>

          ${isD3 ? renderWordCountBar(text, 1600, 1900) : renderWordCountBar(text, 700, 900)}

          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="report._aiDraftHelp('${draftKey}',${draftNum})">✦ AI: Writing Feedback</button>
            <button class="btn btn-secondary btn-sm" onclick="report._aiImprove('${draftKey}')">✦ AI: Suggest Improvements</button>
            ${isD3 ? `<button class="btn btn-secondary btn-sm" onclick="report._aiCheckAPA('${draftKey}')">✦ AI: APA Check</button>` : ''}
          </div>
          <div id="ai-${draftKey}-out" class="ai-response" style="display:none"></div>
        </div>
      </div>
    </div>`;
  }

  /* ── APA Citation Modal ── */
  function showApaModal() {
    const existing = document.getElementById('apa-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'apa-modal';
    modal.innerHTML = `
    <div class="modal-box">
      <div class="modal-head">
        <h3>APA 7th Edition Citation Builder</h3>
        <button class="modal-close" onclick="document.getElementById('apa-modal').remove()">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label">Source Type</label>
          <select class="input-field" id="apa-type" onchange="report._updateApaForm()">
            <option value="journal">Journal Article</option>
            <option value="book">Book</option>
            <option value="website">Website / Online Article</option>
            <option value="news">News Article</option>
            <option value="chapter">Book Chapter</option>
            <option value="report">Government / NGO Report</option>
          </select>
        </div>
        <div id="apa-fields"></div>
        <button class="btn btn-primary w-full mt-12" onclick="report._generateAPA()">Generate APA Reference</button>
        <div id="apa-out" style="display:none">
          <div class="apa-result" id="apa-result-text"></div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="btn btn-success btn-sm" onclick="report._saveApaSource()">+ Add to My Sources</button>
            <button class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText(document.getElementById('apa-result-text').textContent)">Copy</button>
          </div>
        </div>
      </div>
    </div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
    updateApaForm();
  }

  function getApaFields() {
    return {
      journal: [
        { id:'authors',   label:'Author(s)',      ph:'Last, F. I., & Last, F. I.' },
        { id:'year',      label:'Year',           ph:'2023' },
        { id:'title',     label:'Article Title',  ph:'Title in sentence case' },
        { id:'journal',   label:'Journal Name',   ph:'Journal of Computer Science' },
        { id:'volume',    label:'Volume',         ph:'12' },
        { id:'issue',     label:'Issue',          ph:'3' },
        { id:'pages',     label:'Pages',          ph:'45–67' },
        { id:'doi',       label:'DOI / URL',      ph:'https://doi.org/10.xxxx/xxxxx' },
      ],
      book: [
        { id:'authors',   label:'Author(s)',      ph:'Last, F. I.' },
        { id:'year',      label:'Year',           ph:'2020' },
        { id:'title',     label:'Book Title',     ph:'Title in Italics (Title Case)' },
        { id:'edition',   label:'Edition',        ph:'3rd ed. (leave blank if 1st)' },
        { id:'publisher', label:'Publisher',      ph:'Pearson' },
      ],
      website: [
        { id:'authors',   label:'Author(s)',      ph:'Last, F. I. (or Organisation name)' },
        { id:'year',      label:'Year (& date)',  ph:'2024, March 15' },
        { id:'title',     label:'Page/Article Title', ph:'Sentence case' },
        { id:'site',      label:'Website / Source Name', ph:'Name of Website' },
        { id:'url',       label:'URL',            ph:'https://www.example.com/page' },
      ],
      news: [
        { id:'authors',   label:'Author(s)',      ph:'Last, F. I.' },
        { id:'year',      label:'Year, Month Day', ph:'2024, April 5' },
        { id:'title',     label:'Article Title',  ph:'Sentence case' },
        { id:'source',    label:'Publication',    ph:'Arab News' },
        { id:'url',       label:'URL',            ph:'https://arabnews.com/...' },
      ],
      chapter: [
        { id:'authors',   label:'Chapter Author(s)', ph:'Last, F. I.' },
        { id:'year',      label:'Year',           ph:'2022' },
        { id:'chTitle',   label:'Chapter Title',  ph:'Sentence case' },
        { id:'editors',   label:'Book Editor(s)', ph:'Last, F. I. (Ed.)' },
        { id:'bookTitle', label:'Book Title',     ph:'Title in Italics' },
        { id:'pages',     label:'Pages',          ph:'pp. 45–67' },
        { id:'publisher', label:'Publisher',      ph:'Springer' },
      ],
      report: [
        { id:'authors',   label:'Author / Organisation', ph:'Ministry of Communications and IT' },
        { id:'year',      label:'Year',           ph:'2023' },
        { id:'title',     label:'Report Title',   ph:'Full title in italics' },
        { id:'publisher', label:'Publisher / Organisation', ph:'MCIT' },
        { id:'url',       label:'URL',            ph:'https://...' },
      ],
    };
  }

  function updateApaForm() {
    const type = document.getElementById('apa-type')?.value;
    const fields = getApaFields()[type] || [];
    const el = document.getElementById('apa-fields');
    if (!el) return;
    el.innerHTML = fields.map(f => `
      <div class="form-group">
        <label class="form-label">${f.label}</label>
        <input class="input-field" id="apa-${f.id}" placeholder="${f.ph}">
      </div>`).join('');
    const out = document.getElementById('apa-out');
    if (out) out.style.display = 'none';
  }

  function val(id) { return (document.getElementById(id)?.value || '').trim(); }

  function generateAPA() {
    const type = val('apa-type');
    let ref = '';

    if (type === 'journal') {
      const au  = val('apa-authors');
      const yr  = val('apa-year');
      const tit = val('apa-title');
      const jnl = val('apa-journal');
      const vol = val('apa-volume');
      const iss = val('apa-issue');
      const pg  = val('apa-pages');
      const doi = val('apa-doi');
      ref = `${au} (${yr}). ${tit}. ${jnl}, ${vol}${iss ? `(${iss})` : ''}, ${pg}.${doi ? ` ${doi}` : ''}`;
    } else if (type === 'book') {
      const au  = val('apa-authors');
      const yr  = val('apa-year');
      const tit = val('apa-title');
      const ed  = val('apa-edition');
      const pub = val('apa-publisher');
      ref = `${au} (${yr}). ${tit}${ed ? ` (${ed})` : ''}. ${pub}.`;
    } else if (type === 'website') {
      const au  = val('apa-authors');
      const yr  = val('apa-year');
      const tit = val('apa-title');
      const sit = val('apa-site');
      const url = val('apa-url');
      ref = `${au} (${yr}). ${tit}. ${sit}. ${url}`;
    } else if (type === 'news') {
      const au  = val('apa-authors');
      const yr  = val('apa-year');
      const tit = val('apa-title');
      const src = val('apa-source');
      const url = val('apa-url');
      ref = `${au} (${yr}). ${tit}. ${src}. ${url}`;
    } else if (type === 'chapter') {
      const au  = val('apa-authors');
      const yr  = val('apa-year');
      const ch  = val('apa-chTitle');
      const ed  = val('apa-editors');
      const bk  = val('apa-bookTitle');
      const pg  = val('apa-pages');
      const pub = val('apa-publisher');
      ref = `${au} (${yr}). ${ch}. In ${ed}, ${bk} (${pg}). ${pub}.`;
    } else if (type === 'report') {
      const au  = val('apa-authors');
      const yr  = val('apa-year');
      const tit = val('apa-title');
      const pub = val('apa-publisher');
      const url = val('apa-url');
      ref = `${au} (${yr}). ${tit}. ${pub}.${url ? ` ${url}` : ''}`;
    }

    const outEl = document.getElementById('apa-out');
    const txtEl = document.getElementById('apa-result-text');
    if (outEl && txtEl) {
      txtEl.textContent = ref;
      outEl.style.display = 'block';
    }
    window._lastApaRef = ref;
  }

  function saveApaSource() {
    const ref = window._lastApaRef;
    if (!ref) return;
    const s = App.getState();
    const id = 'src_' + Date.now();
    s.report.sources.push({ id, apa: ref, notes: '' });
    App.save();
    const modal = document.getElementById('apa-modal');
    if (modal) modal.remove();
    render();
  }

  /* ══════════════════════════ AI HELPERS ══════════════════════════ */

  async function aiCall(outId, messages) {
    const el = document.getElementById(outId);
    if (!el) return;
    el.style.display = 'block';
    el.className = 'ai-response loading';
    el.textContent = '';
    try {
      await App.callAI(messages, text => {
        el.className = 'ai-response';
        el.textContent = text;
      });
    } catch (e) {
      el.className = 'ai-response';
      el.innerHTML = `<span style="color:#dc2626">Error: ${escHtml(e.message)}</span>`;
    }
  }

  function aiTopicHelp() {
    const s = App.getState().report;
    aiCall('ai-topic-out', [{
      role: 'user',
      content: `I'm a Computer Science / IT student at KFUPM taking ENGL 214.
My current topic focus: "${s.topic || '(not set yet)'}"

Please:
1. Suggest 3 specific, well-focused problem-solution report topics suitable for a CS/IT student.
2. For each, provide a report title in the format: "[Specific Problem] in [Context]: [Solution Approach]".
3. Briefly explain why each topic works well.

Keep titles concise and in Title Case.`
    }]);
  }

  function aiOutlineHelp() {
    const s = App.getState().report;
    aiCall('ai-outline-out', [{
      role: 'user',
      content: `Report title: "${s.title || '(not set)'}"
Topic: "${s.topic || '(not set)'}"
My current outline:
${s.outline || '(empty)'}

Please:
1. Check my outline for parallelism, coordination, subordination, and division.
2. Suggest specific improvements.
3. Provide a revised version if needed.

ENGL 214 requires: decimal numbering (1, 1.1, etc.), at least 8 topic sentences in the body, Title Case headings.`
    }]);
  }

  function aiAbstractHelp() {
    const s = App.getState().report;
    aiCall('ai-abstract-out', [{
      role: 'user',
      content: `Write a descriptive abstract (4–6 sentences) for this ENGL 214 report:
Title: "${s.title || '(not set)'}"
Topic/Focus: "${s.topic || '(not set)'}"
Outline:
${s.outline || '(not set)'}

A descriptive abstract covers WHAT the report examines, NOT the findings. Do not state conclusions.`
    }]);
  }

  function aiDraftHelp(draftKey, draftNum) {
    const s = App.getState().report;
    const text = s[draftKey] || '';
    aiCall(`ai-${draftKey}-out`, [{
      role: 'user',
      content: `Please review my ENGL 214 Draft ${draftNum}:

Title: "${s.title}"
${text ? `Draft text:\n${text.slice(0, 3000)}` : '(draft is empty)'}

Provide:
1. Specific feedback on content, organisation, and language (3–5 points each)
2. Identify any APA citation issues
3. Flag any sentences that should be paraphrased better
4. Note the word count and whether it meets the target ${draftNum === 3 ? '(1,600–1,900 words)' : '(700–900 words)'}`
    }]);
  }

  function aiImprove(field) {
    const s = App.getState().report;
    const text = s[field] || '';
    const label = { abstract:'Abstract', draft1:'Draft 1', draft2:'Draft 2', draft3:'Draft 3' }[field] || field;
    aiCall(`ai-${field}-out`, [{
      role: 'user',
      content: `Improve the following ${label} from an ENGL 214 report (CS/IT student, KFUPM).
Focus on: academic vocabulary, sentence variety, clarity, and APA citation style.
Keep the same content and structure.

${text.slice(0, 3000)}`
    }]);
  }

  function aiCheckAPA(draftKey) {
    const s = App.getState().report;
    const text = s[draftKey] || '';
    aiCall(`ai-${draftKey}-out`, [{
      role: 'user',
      content: `Check the APA 7th edition citations in this text.
List all in-text citations found and flag any that are incorrectly formatted.
Then check the References section (if present) for formatting errors.

Report text:
${text.slice(0, 3000)}`
    }]);
  }

  /* ══════════════════════════ STATE MUTATIONS ══════════════════════════ */

  function saveField(key, value) {
    const s = App.getState();
    s.report[key] = value;
    App.save();
    if (key === 'title') {
      const el = document.getElementById('inp-title');
      if (el && el.value !== value) el.value = value;
    }
  }

  function saveDraftField(draftKey, value) {
    const s = App.getState();
    s.report[draftKey] = value;
    App.save();
    // Update word count bar inline
    const wc = App.wordCount(value);
    const bar = document.getElementById(`wc-bar-${draftKey}`);
    if (bar) bar.innerHTML = renderWordCountBar(value,
      draftKey === 'draft3' ? 1600 : 700,
      draftKey === 'draft3' ? 1900 : 900);
  }

  function removeSource(id) {
    const s = App.getState();
    s.report.sources = s.report.sources.filter(src => src.id !== id);
    // Also remove from draft source tracking
    s.report.draft1Sources = (s.report.draft1Sources || []).filter(x => x !== id);
    s.report.draft3Sources = (s.report.draft3Sources || []).filter(x => x !== id);
    App.save();
    render();
  }

  function toggleSourceSel(id, checked) {
    const s = App.getState();
    const step = s.report.step;
    const field = step === 3 ? 'draft1Sources' : 'draft3Sources';
    if (!s.report[field]) s.report[field] = [];
    if (checked) {
      if (!s.report[field].includes(id)) s.report[field].push(id);
    } else {
      s.report[field] = s.report[field].filter(x => x !== id);
    }
    App.save();
  }

  function insertOutlineTemplate() {
    const tmpl = `1. Introduction
   1.1 Background
   1.2 Purpose Statement
   1.3 Parameters
   1.4 Audience

2. Problems
   2.1 [Problem 1]
   2.2 [Problem 2]
   2.3 [Problem 3]

3. Solutions
   3.1 [Solution 1]
   3.2 [Solution 2]

4. Evaluation of Solutions
   4.1 Advantages
   4.2 Limitations

5. Conclusion

6. Recommendations

References`;
    const el = document.getElementById('inp-outline');
    if (el) { el.value = tmpl; saveField('outline', tmpl); }
  }

  function goStep(n) {
    const s = App.getState();
    s.report.step = Math.max(0, Math.min(STEPS.length - 1, n));
    App.save();
    render();
  }

  /* ══════════════════════════ MAIN RENDER ══════════════════════════ */
  function render() {
    const el = document.getElementById('section-report');
    if (!el) return;
    const r = App.getState().report;
    const step = r.step || 0;

    let stepContent = '';
    if (step === 0) stepContent = renderTopicStep(r);
    else if (step === 1) stepContent = renderOutlineStep(r);
    else if (step === 2) stepContent = renderAbstractStep(r);
    else if (step === 3) stepContent = renderDraftStep(r, 'draft1', 1);
    else if (step === 4) stepContent = renderDraftStep(r, 'draft2', 2);
    else if (step === 5) stepContent = renderDraftStep(r, 'draft3', 3);

    el.innerHTML = `
    <div class="page-header">
      <h1>Report Writing Assistant</h1>
      <p>Problem-Solution Report · 1,600–1,900 words · APA 7th edition · CS/IT</p>
    </div>

    ${renderStepper(step)}

    ${stepContent}

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding-top:16px;border-top:1px solid var(--gray-200)">
      <div style="display:flex;gap:8px">
        ${step > 0 ? `<button class="btn btn-secondary" onclick="report._goStep(${step-1})">← Back</button>` : ''}
        <button class="btn btn-secondary btn-sm" onclick="report._showApaModal()">APA Builder</button>
      </div>
      ${step < STEPS.length - 1 ? `<button class="btn btn-primary" onclick="report._goStep(${step+1})">Next: ${STEPS[step+1].label} →</button>` : '<span class="tag">Draft 3 complete ✓</span>'}
    </div>`;
  }

  /* ── Public API ── */
  return {
    render,
    _showApaModal:      showApaModal,
    _updateApaForm:     updateApaForm,
    _generateAPA:       generateAPA,
    _saveApaSource:     saveApaSource,
    _saveField:         saveField,
    _saveDraftField:    saveDraftField,
    _removeSource:      removeSource,
    _toggleSourceSel:   toggleSourceSel,
    _insertOutlineTemplate: insertOutlineTemplate,
    _goStep:            goStep,
    _aiTopicHelp:       aiTopicHelp,
    _aiOutlineHelp:     aiOutlineHelp,
    _aiAbstractHelp:    aiAbstractHelp,
    _aiDraftHelp:       aiDraftHelp,
    _aiImprove:         aiImprove,
    _aiCheckAPA:        aiCheckAPA,
  };
})();
