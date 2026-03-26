/* ═══════════════════════════════════════════════════════════════
   jobs.js — Job Skills: Cover Letter, Résumé, Email, Job Ad
   ═══════════════════════════════════════════════════════════════ */
'use strict';

window.jobs = (() => {

  let activeTab = 'cover';

  /* ══════════════════════════════════════════════════════════════
     EMAIL TEMPLATES
  ══════════════════════════════════════════════════════════════ */
  const EMAIL_TEMPLATES = [
    {
      name: 'Job Application Email',
      subject: 'Application for [Position Title] — [Your Full Name]',
      body: `Dear [Mr./Ms. Last Name],

I am writing to apply for the [Position Title] position advertised on [Platform/Date]. As a [Year] student of [Major] at King Fahd University of Petroleum and Minerals, I believe my academic background and skills make me a strong candidate for this role.

Please find my résumé and cover letter attached for your consideration. I would welcome the opportunity to discuss how my qualifications align with your requirements.

Thank you for your time. I look forward to hearing from you.

Yours sincerely,
[Full Name]
[Student ID / KFUPM Email]
[Phone Number]`
    },
    {
      name: 'Follow-up After Interview',
      subject: 'Follow-up — [Position Title] Interview on [Date]',
      body: `Dear [Mr./Ms. Last Name],

Thank you for taking the time to meet with me on [Date] to discuss the [Position Title] role at [Company Name]. I enjoyed learning more about the team and the exciting work you are doing in [field/area].

The conversation confirmed my enthusiasm for this opportunity, and I remain very interested in joining [Company Name]. Please do not hesitate to contact me if you require any further information.

I look forward to hearing from you regarding next steps.

Yours sincerely,
[Full Name]
[Contact Information]`
    },
    {
      name: 'Internship Request',
      subject: 'Request for Summer Internship Opportunity — [Your Name], [Major]',
      body: `Dear [Mr./Ms. Last Name],

I am a [Year] student majoring in [Major] at King Fahd University of Petroleum and Minerals. I am writing to enquire whether [Company Name] offers summer internship positions in [Department/Field].

I am particularly interested in [specific area] and believe that an internship at [Company Name] would provide valuable practical experience to complement my academic studies. I have attached my résumé for your review and would be grateful for the chance to discuss any available opportunities.

Thank you for your consideration.

Yours sincerely,
[Full Name]
[Student ID | Email | Phone]`
    },
    {
      name: 'Professional Request (Information)',
      subject: '[Brief, specific subject line]',
      body: `Dear [Mr./Ms. Last Name],

I hope this email finds you well. My name is [Full Name], and I am a [Year] student of [Major] at KFUPM.

[One sentence explaining context: e.g., "I am currently researching [topic] for my ENGL 214 report and would like to ask for your expertise."]

Specifically, I would like to know:
1. [Question 1]
2. [Question 2]

I appreciate your time and expertise. Please let me know if you require any further information from my end.

Yours sincerely,
[Full Name]
[Contact Details]`
    },
  ];

  /* ══════════════════════════════════════════════════════════════
     COVER LETTER TAB
  ══════════════════════════════════════════════════════════════ */
  function renderCoverTab(s) {
    const cl = s.jobs.coverLetter || '';
    return `
    <div class="card-grid-2" style="gap:20px">
      <div class="card">
        <div class="card-head">Cover Letter Builder</div>
        <div class="card-body">
          <div class="alert alert-info">
            <strong>ENGL 214 requirement:</strong> 1 page, professional format, "you attitude",
            tailored to the specific job advertisement. Include: why you want THIS company,
            what YOU offer THEM (skills matching their requirements), and a clear call to action.
          </div>

          <div class="form-group">
            <label class="form-label">Your Full Name</label>
            <input class="input-field" id="cl-name" placeholder="Mohammed Al-Qutami"
              value="${escHtml(getClField('name'))}" oninput="jobs._setClField('name',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Your Contact Info</label>
            <input class="input-field" id="cl-contact" placeholder="s202012345@kfupm.edu.sa | +966 5X XXX XXXX"
              value="${escHtml(getClField('contact'))}" oninput="jobs._setClField('contact',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Recipient Name &amp; Title</label>
            <input class="input-field" id="cl-recipient" placeholder="Mr. Ahmed Al-Ghamdi, HR Manager"
              value="${escHtml(getClField('recipient'))}" oninput="jobs._setClField('recipient',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Company &amp; Address</label>
            <input class="input-field" id="cl-company" placeholder="Saudi Aramco, Dhahran, Saudi Arabia"
              value="${escHtml(getClField('company'))}" oninput="jobs._setClField('company',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Position Applied For</label>
            <input class="input-field" id="cl-position" placeholder="Software Engineer Intern"
              value="${escHtml(getClField('position'))}" oninput="jobs._setClField('position',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Opening Paragraph</label>
            <textarea class="editor-textarea" rows="3" id="cl-opening"
              placeholder="I am writing to apply for the… position advertised on… As a [Year] [Major] student at KFUPM…"
              oninput="jobs._setClField('opening',this.value)">${escHtml(getClField('opening'))}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Body Paragraph(s) — Why you? Why them?</label>
            <textarea class="editor-textarea" rows="5" id="cl-body"
              placeholder="During my studies I have developed… [Company] attracts me because… My [skill] would contribute to…"
              oninput="jobs._setClField('body',this.value)">${escHtml(getClField('body'))}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Closing Paragraph</label>
            <textarea class="editor-textarea" rows="2" id="cl-closing"
              placeholder="I would welcome the opportunity to discuss… Please find my résumé attached…"
              oninput="jobs._setClField('closing',this.value)">${escHtml(getClField('closing'))}</textarea>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="jobs._aiCoverLetter()">✦ AI: Generate Full Letter</button>
            <button class="btn btn-secondary btn-sm" onclick="jobs._aiImproveCL()">✦ AI: Improve Mine</button>
            <button class="btn btn-secondary btn-sm" onclick="jobs._buildCLPreview()">Preview →</button>
          </div>
          <div id="ai-cl-out" class="ai-response" style="display:none"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          Cover Letter Preview
          <button class="btn btn-sm btn-secondary" onclick="jobs._copyCL()">Copy Text</button>
        </div>
        <div style="padding:24px 28px;font-family:Georgia,serif;font-size:13.5px;line-height:1.8;min-height:500px" id="cl-preview">
          ${buildCLPreview(s)}
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:20px">
      <div class="card-head">Cover Letter Checklist</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px;padding:16px">
        ${[
          'One page only',
          'Addressed to a named individual (not "Dear Sir/Madam")',
          'Tailored to the specific company and role',
          'Shows knowledge of the company',
          'Matches skills to the job requirements',
          '"You attitude" — focus on what you offer them',
          'Professional tone throughout',
          'Clear call to action in closing',
          'Contact details included',
          'Date included',
          'No spelling or grammar errors',
          'Consistent formatting with your résumé',
        ].map(item => `
          <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:13px">
            <input type="checkbox" style="margin-top:3px">
            <span>${item}</span>
          </label>`).join('')}
      </div>
    </div>`;
  }

  function getClField(field) {
    const s = App.getState();
    if (!s.jobs.clFields) s.jobs.clFields = {};
    return s.jobs.clFields[field] || '';
  }

  function setClField(field, value) {
    const s = App.getState();
    if (!s.jobs.clFields) s.jobs.clFields = {};
    s.jobs.clFields[field] = value;
    App.save();
    const prev = document.getElementById('cl-preview');
    if (prev) prev.innerHTML = buildCLPreview(s);
  }

  function buildCLPreview(s) {
    if (!s.jobs.clFields) return '<p class="text-muted text-sm">Fill in the fields on the left to see your preview.</p>';
    const f = s.jobs.clFields;
    const today = new Date().toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' });
    if (!f.name && !f.position) return '<p class="text-muted text-sm">Fill in the fields on the left to see your preview.</p>';
    return `
      <div style="margin-bottom:20px">
        <strong>${f.name || '[Your Name]'}</strong><br>
        ${f.contact || '[Your Contact Info]'}
      </div>
      <div style="margin-bottom:20px">
        ${today}<br><br>
        ${f.recipient || '[Recipient Name & Title]'}<br>
        ${f.company || '[Company & Address]'}
      </div>
      <p>Dear ${f.recipient ? f.recipient.split(',')[0].replace(/^(Mr\.|Ms\.|Dr\.)\s*/,'$1 ') : '[Recipient Name]'},</p>
      <br>
      <p>${f.opening || '[Opening paragraph…]'}</p>
      <br>
      <p>${f.body || '[Body paragraph(s)…]'}</p>
      <br>
      <p>${f.closing || '[Closing paragraph…]'}</p>
      <br>
      <p>Yours sincerely,</p>
      <br><br>
      <p><strong>${f.name || '[Your Name]'}</strong></p>`;
  }

  /* ══════════════════════════════════════════════════════════════
     RÉSUMÉ TAB
  ══════════════════════════════════════════════════════════════ */
  function renderResumeTab(s) {
    const rf = s.jobs.resumeFields || {};
    return `
    <div class="card-grid-2" style="gap:20px">
      <div class="card">
        <div class="card-head">Résumé Builder</div>
        <div class="card-body">
          <div class="alert alert-info">
            <strong>ENGL 214 requirement:</strong> 1 page, reverse-chronological order.
            Sections: Contact Info, Objective/Profile, Education, Experience, Skills, References.
          </div>

          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input class="input-field" id="rv-name" placeholder="Mohammed Ali Al-Qutami"
              value="${escHtml(rf.name||'')}" oninput="jobs._setRf('name',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Contact Info (Phone | Email | LinkedIn)</label>
            <input class="input-field" id="rv-contact" placeholder="+966 5X XXX XXXX | m.alqutami@kfupm.edu.sa"
              value="${escHtml(rf.contact||'')}" oninput="jobs._setRf('contact',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Professional Profile / Objective (2–3 sentences)</label>
            <textarea class="editor-textarea" rows="3" id="rv-profile"
              placeholder="Motivated Computer Science student at KFUPM (graduating [Year])…"
              oninput="jobs._setRf('profile',this.value)">${escHtml(rf.profile||'')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Education (most recent first)</label>
            <textarea class="editor-textarea" rows="3" id="rv-edu"
              placeholder="B.S. Computer Science, KFUPM, expected May 2027 | GPA: 3.X/4.0&#10;Relevant courses: Data Structures, Cybersecurity, Machine Learning"
              oninput="jobs._setRf('edu',this.value)">${escHtml(rf.edu||'')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Work / Internship Experience</label>
            <textarea class="editor-textarea" rows="4" id="rv-exp"
              placeholder="Software Intern · Company Name · June–August 2025&#10;• Developed [X] using [Y], resulting in [Z]&#10;• Collaborated with [team] to…"
              oninput="jobs._setRf('exp',this.value)">${escHtml(rf.exp||'')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Technical Skills</label>
            <textarea class="editor-textarea" rows="2" id="rv-skills"
              placeholder="Languages: Python, Java, C++, SQL&#10;Tools: Git, Docker, AWS, VS Code&#10;Concepts: Machine Learning, Cybersecurity, Agile"
              oninput="jobs._setRf('skills',this.value)">${escHtml(rf.skills||'')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Activities / Projects / Certifications</label>
            <textarea class="editor-textarea" rows="3" id="rv-other"
              placeholder="• ACM Student Chapter, KFUPM (Member, 2024–present)&#10;• Google Cybersecurity Certificate (2025)&#10;• Final Year Project: [brief description]"
              oninput="jobs._setRf('other',this.value)">${escHtml(rf.other||'')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">References</label>
            <input class="input-field" id="rv-refs"
              placeholder="Available upon request"
              value="${escHtml(rf.refs||'Available upon request')}" oninput="jobs._setRf('refs',this.value)">
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="jobs._aiResume()">✦ AI: Improve Bullet Points</button>
            <button class="btn btn-secondary btn-sm" onclick="jobs._aiResumeCheck()">✦ AI: Review Résumé</button>
          </div>
          <div id="ai-rv-out" class="ai-response" style="display:none"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          Résumé Preview
          <button class="btn btn-sm btn-secondary" onclick="window.print()">Print</button>
        </div>
        <div id="resume-preview-container" style="padding:8px">
          ${buildResumePreview(s.jobs.resumeFields || {})}
        </div>
      </div>
    </div>`;
  }

  function setRf(field, value) {
    const s = App.getState();
    if (!s.jobs.resumeFields) s.jobs.resumeFields = {};
    s.jobs.resumeFields[field] = value;
    App.save();
    const el = document.getElementById('resume-preview-container');
    if (el) el.innerHTML = buildResumePreview(s.jobs.resumeFields);
  }

  function buildResumePreview(rf) {
    if (!rf || !rf.name) return '<p class="text-muted text-sm" style="padding:16px">Fill in the fields to see your résumé preview.</p>';
    function lines(text) { return (text || '').split('\n').filter(Boolean); }
    function bullets(text) {
      return lines(text).map(l =>
        l.trim().startsWith('•') ? `<li>${escHtml(l.replace(/^•\s*/,''))}</li>` : `<li>${escHtml(l)}</li>`
      ).join('');
    }
    return `
    <div class="resume-preview">
      <div class="resume-name">${escHtml(rf.name||'')}</div>
      <div class="resume-contact">${escHtml(rf.contact||'')}</div>
      ${rf.profile ? `<div class="resume-section-head">Professional Profile</div><p style="font-size:12.5px;line-height:1.6">${escHtml(rf.profile)}</p>` : ''}
      ${rf.edu ? `<div class="resume-section-head">Education</div><ul style="padding-left:18px;font-size:12.5px;line-height:1.7">${bullets(rf.edu)}</ul>` : ''}
      ${rf.exp ? `<div class="resume-section-head">Experience</div><ul style="padding-left:18px;font-size:12.5px;line-height:1.7">${bullets(rf.exp)}</ul>` : ''}
      ${rf.skills ? `<div class="resume-section-head">Skills</div><ul style="padding-left:18px;font-size:12.5px;line-height:1.7">${bullets(rf.skills)}</ul>` : ''}
      ${rf.other ? `<div class="resume-section-head">Activities &amp; Projects</div><ul style="padding-left:18px;font-size:12.5px;line-height:1.7">${bullets(rf.other)}</ul>` : ''}
      <div class="resume-section-head">References</div>
      <p style="font-size:12.5px">${escHtml(rf.refs||'Available upon request')}</p>
    </div>`;
  }

  /* ══════════════════════════════════════════════════════════════
     EMAIL TAB
  ══════════════════════════════════════════════════════════════ */
  function renderEmailTab() {
    return `
    <div class="card-grid-2" style="gap:20px">
      <div class="card">
        <div class="card-head">Email Templates</div>
        <div style="padding:12px">
          ${EMAIL_TEMPLATES.map((t,i) => `
            <button class="email-template-btn" onclick="jobs._loadEmailTemplate(${i})">
              <strong>${t.name}</strong>
              <div class="text-sm text-muted">Subject: ${t.subject.slice(0,50)}…</div>
            </button>`).join('')}
        </div>
        <div style="padding:12px 16px;border-top:1px solid var(--gray-100)">
          <div class="form-group">
            <label class="form-label">Or: Describe an email to write</label>
            <textarea class="editor-textarea" rows="2" id="email-prompt"
              placeholder="e.g., Write a follow-up email after a job interview at Aramco for a data analyst role…"></textarea>
          </div>
          <button class="btn btn-primary btn-sm" onclick="jobs._aiWriteEmail()">✦ AI: Write Email</button>
        </div>
        <div id="ai-email-out" class="ai-response" style="display:none;margin:0 16px 16px"></div>
      </div>

      <div class="card">
        <div class="card-head">
          Email Editor
          <button class="btn btn-sm btn-secondary" onclick="jobs._aiCheckEmail()">✦ AI: Check Tone</button>
        </div>
        <div style="padding:16px">
          <div class="form-group">
            <label class="form-label">Subject</label>
            <input class="input-field" id="email-subject" placeholder="Subject line">
          </div>
          <div class="form-group">
            <label class="form-label">Body</label>
            <textarea class="editor-textarea" rows="14" id="email-body" placeholder="Dear …"></textarea>
          </div>
          <div id="ai-email-check-out" class="ai-response" style="display:none"></div>
        </div>

        <div class="card-head" style="border-top:1px solid var(--gray-100)">Email Netiquette Rules</div>
        <ul class="rules-list">
          <li>Use a clear, specific subject line</li>
          <li>Address recipient by name (Dear Mr./Ms. Last Name)</li>
          <li>No abbreviations (lol, btw, imho) or emojis</li>
          <li>Reply within 24–48 hours</li>
          <li>Do NOT send the same email multiple times</li>
          <li>Proofread before sending</li>
          <li>Use your official KFUPM email for academic correspondence</li>
          <li>Instructors may only be contacted by email or in person (not WhatsApp)</li>
        </ul>
      </div>
    </div>`;
  }

  /* ══════════════════════════════════════════════════════════════
     JOB AD ANALYZER TAB
  ══════════════════════════════════════════════════════════════ */
  function renderJobAdTab(s) {
    return `
    <div class="card-grid-2" style="gap:20px">
      <div class="card">
        <div class="card-head">Job Advertisement</div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">Paste the job advertisement here</label>
            <textarea class="editor-textarea" rows="18" id="job-ad-text"
              placeholder="Paste the full job advertisement text here…"
              oninput="jobs._saveJobAd(this.value)">${escHtml(s.jobs.jobAdText||'')}</textarea>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="jobs._analyzeJobAd()">✦ AI: Analyze Job Ad</button>
            <button class="btn btn-secondary btn-sm" onclick="jobs._aiMatchResume()">✦ AI: Match to My Résumé</button>
            <button class="btn btn-secondary btn-sm" onclick="jobs._aiDraftCL()">✦ AI: Draft Cover Letter</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">Analysis Results</div>
        <div style="padding:16px;min-height:200px" id="job-ad-analysis">
          ${s.jobs.jobAdAnalysis
            ? `<div class="ai-response" style="background:var(--gray-50)">${escHtml(s.jobs.jobAdAnalysis)}</div>`
            : '<p class="text-sm text-muted">Paste a job ad and click "Analyze" to extract key requirements.</p>'}
        </div>

        <div class="card-head" style="border-top:1px solid var(--gray-100)">What to Look for in a Job Ad</div>
        <ul class="rules-list">
          <li><strong>Required qualifications:</strong> education, certifications, years of experience</li>
          <li><strong>Technical skills:</strong> languages, tools, platforms mentioned</li>
          <li><strong>Soft skills:</strong> communication, teamwork, problem-solving</li>
          <li><strong>Key responsibilities:</strong> what you will actually do</li>
          <li><strong>Company culture:</strong> values, mission statements</li>
          <li><strong>Keywords:</strong> repeat in your cover letter and résumé</li>
        </ul>
      </div>
    </div>`;
  }

  /* ══════════════════════════════════════════════════════════════
     AI HELPERS
  ══════════════════════════════════════════════════════════════ */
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

  function aiCoverLetter() {
    const s = App.getState();
    const f = s.jobs.clFields || {};
    aiCall('ai-cl-out', [{
      role: 'user',
      content: `Write a professional one-page cover letter for an ENGL 214 KFUPM student (CS/IT major).
Details:
- Applicant: ${f.name || '[Name]'}
- Position: ${f.position || '[Position not specified]'}
- Company: ${f.company || '[Company not specified]'}
- Opening notes: ${f.opening || '(none provided)'}
- Body notes: ${f.body || '(none provided)'}

Requirements:
- Professional business letter format
- "You attitude" — focus on what you offer them
- 3 paragraphs: opening (why applying), body (skills/value), closing (call to action)
- No more than one page
- Formal, confident tone`
    }]);
  }

  function aiImproveCL() {
    const s = App.getState();
    const f = s.jobs.clFields || {};
    const text = [f.opening, f.body, f.closing].filter(Boolean).join('\n\n');
    if (!text) { alert('Please write something first, then click Improve.'); return; }
    aiCall('ai-cl-out', [{
      role: 'user',
      content: `Improve this cover letter for a CS/IT student applying at KFUPM. Focus on: professional tone, "you attitude", stronger action verbs, and specificity. Do not change the core content.\n\n${text}`
    }]);
  }

  function aiResume() {
    const s = App.getState();
    const rf = s.jobs.resumeFields || {};
    const exp = rf.exp || '';
    if (!exp) { alert('Add your experience first.'); return; }
    aiCall('ai-rv-out', [{
      role: 'user',
      content: `Improve these résumé bullet points for a CS/IT student. Make them stronger using action verbs, quantified results where possible, and concise language (each bullet ≤ 15 words ideally). Do not invent facts.\n\n${exp}`
    }]);
  }

  function aiResumeCheck() {
    const s = App.getState();
    const rf = s.jobs.resumeFields || {};
    const full = Object.values(rf).join('\n');
    aiCall('ai-rv-out', [{
      role: 'user',
      content: `Review this CS/IT student résumé for ENGL 214 KFUPM. Check: format (1 page, reverse chronological), completeness, action verbs, specificity, and professional language. Give 5 specific improvement suggestions.\n\n${full}`
    }]);
  }

  function aiWriteEmail() {
    const prompt = document.getElementById('email-prompt')?.value || '';
    if (!prompt.trim()) { alert('Describe the email you need first.'); return; }
    aiCall('ai-email-out', [{
      role: 'user',
      content: `Write a professional email for a KFUPM CS/IT student.
Context: ${prompt}
Requirements: formal salutation (Dear Mr./Ms. Last Name), clear subject line, professional tone, no emojis or abbreviations, signed with full name and contact.
Format the output clearly with Subject: on the first line, then the email body.`
    }]);
  }

  function aiCheckEmail() {
    const subject = document.getElementById('email-subject')?.value || '';
    const body    = document.getElementById('email-body')?.value || '';
    if (!body.trim()) { alert('Write an email first.'); return; }
    aiCall('ai-email-check-out', [{
      role: 'user',
      content: `Review this professional email for tone, netiquette, grammar, and format.\n\nSubject: ${subject}\n\n${body}\n\nGive specific feedback: What is good? What should be changed? Is the tone appropriate for a professional/academic context?`
    }]);
  }

  function loadEmailTemplate(idx) {
    const t = EMAIL_TEMPLATES[idx];
    if (!t) return;
    const subj = document.getElementById('email-subject');
    const body = document.getElementById('email-body');
    if (subj) subj.value = t.subject;
    if (body) body.value = t.body;
  }

  function analyzeJobAd() {
    const text = document.getElementById('job-ad-text')?.value || '';
    if (!text.trim()) { alert('Paste a job advertisement first.'); return; }
    const el = document.getElementById('job-ad-analysis');
    if (el) { el.innerHTML = '<div class="ai-response loading"></div>'; }

    App.callAI([{
      role: 'user',
      content: `Analyze this job advertisement for a CS/IT student at KFUPM.
Extract and clearly present:
1. **Required qualifications** (education, experience, certifications)
2. **Technical skills required** (list each specifically)
3. **Soft skills mentioned**
4. **Key responsibilities** (top 5)
5. **Keywords to include in cover letter and résumé**
6. **Fit assessment**: How well does this role match a CS/IT student? What gaps might they have?

Job advertisement:
${text}`
    }], text => {
      const el = document.getElementById('job-ad-analysis');
      if (el) el.innerHTML = `<pre style="white-space:pre-wrap;font-size:13px;line-height:1.7">${escHtml(text)}</pre>`;
      App.getState().jobs.jobAdAnalysis = text;
      App.save();
    }).catch(e => {
      const el = document.getElementById('job-ad-analysis');
      if (el) el.innerHTML = `<span style="color:var(--red)">Error: ${escHtml(e.message)}</span>`;
    });
  }

  function aiMatchResume() {
    const s = App.getState();
    const adText = document.getElementById('job-ad-text')?.value || s.jobs.jobAdText || '';
    const rf = s.jobs.resumeFields || {};
    if (!adText.trim()) { alert('Paste a job ad first.'); return; }
    const el = document.getElementById('job-ad-analysis');
    if (el) el.innerHTML = '<div class="ai-response loading"></div>';
    App.callAI([{
      role: 'user',
      content: `Compare this student's résumé against the job advertisement and identify:
1. Skills/experience that MATCH
2. GAPS the student should address
3. Specific phrases from the job ad to mirror in the cover letter
4. Tailoring suggestions for the résumé

JOB ADVERTISEMENT:
${adText}

STUDENT RÉSUMÉ:
${Object.values(rf).join('\n')}`
    }], text => {
      const el = document.getElementById('job-ad-analysis');
      if (el) el.innerHTML = `<pre style="white-space:pre-wrap;font-size:13px;line-height:1.7">${escHtml(text)}</pre>`;
    }).catch(e => {
      const el = document.getElementById('job-ad-analysis');
      if (el) el.innerHTML = `<span style="color:var(--red)">Error: ${escHtml(e.message)}</span>`;
    });
  }

  function aiDraftCL() {
    const adText = document.getElementById('job-ad-text')?.value || '';
    if (!adText.trim()) { alert('Paste a job ad first.'); return; }
    const s = App.getState();
    const rf = s.jobs.resumeFields || {};
    const el = document.getElementById('job-ad-analysis');
    if (el) el.innerHTML = '<div class="ai-response loading"></div>';
    App.callAI([{
      role: 'user',
      content: `Write a tailored cover letter for this CS/IT KFUPM student applying to this job.
Student info: ${Object.values(rf).slice(0,4).join(' | ')}
Job advertisement: ${adText.slice(0,1500)}

Requirements: 1 page, professional, "you attitude", mentions specific company details from the ad, 3 paragraphs.`
    }], text => {
      const el = document.getElementById('job-ad-analysis');
      if (el) el.innerHTML = `<pre style="white-space:pre-wrap;font-size:13px;line-height:1.7">${escHtml(text)}</pre>`;
    }).catch(e => {
      const el = document.getElementById('job-ad-analysis');
      if (el) el.innerHTML = `<span style="color:var(--red)">Error: ${escHtml(e.message)}</span>`;
    });
  }

  function saveJobAd(value) {
    const s = App.getState();
    s.jobs.jobAdText = value;
    App.save();
  }

  function copyCL() {
    const el = document.getElementById('cl-preview');
    if (el) navigator.clipboard.writeText(el.innerText).then(() => alert('Copied to clipboard!'));
  }

  /* ══════════════════════════════════════════════════════════════
     MAIN RENDER
  ══════════════════════════════════════════════════════════════ */
  function render() {
    const el = document.getElementById('section-jobs');
    if (!el) return;
    const s = App.getState();

    el.innerHTML = `
    <div class="page-header">
      <h1>Job Skills</h1>
      <p>Cover letter · Résumé · Business emails · Job ad analyzer · <strong>10% of grade</strong></p>
    </div>

    <div class="alert alert-info" style="margin-bottom:20px">
      <strong>Assignment due Thu 16 Apr 2026:</strong> Job Advertisement + Application Letter (1 page) + Résumé (1 page) — 10%
    </div>

    <div class="job-tabs">
      <button class="job-tab ${activeTab==='cover'?'active':''}" onclick="jobs._setTab('cover')">Cover Letter</button>
      <button class="job-tab ${activeTab==='resume'?'active':''}" onclick="jobs._setTab('resume')">Résumé</button>
      <button class="job-tab ${activeTab==='email'?'active':''}" onclick="jobs._setTab('email')">Business Email</button>
      <button class="job-tab ${activeTab==='jobad'?'active':''}" onclick="jobs._setTab('jobad')">Job Ad Analyzer</button>
    </div>

    <div id="jobs-tab-content">
      ${activeTab === 'cover'  ? renderCoverTab(s)  : ''}
      ${activeTab === 'resume' ? renderResumeTab(s)  : ''}
      ${activeTab === 'email'  ? renderEmailTab()    : ''}
      ${activeTab === 'jobad'  ? renderJobAdTab(s)   : ''}
    </div>`;
  }

  function setTab(tab) {
    activeTab = tab;
    render();
  }

  return {
    render,
    _setTab:          setTab,
    _setClField:      setClField,
    _setRf:           setRf,
    _buildCLPreview:  () => { const s=App.getState(); const el=document.getElementById('cl-preview'); if(el) el.innerHTML=buildCLPreview(s); },
    _copyCL:          copyCL,
    _saveJobAd:       saveJobAd,
    _aiCoverLetter:   aiCoverLetter,
    _aiImproveCL:     aiImproveCL,
    _aiResume:        aiResume,
    _aiResumeCheck:   aiResumeCheck,
    _aiWriteEmail:    aiWriteEmail,
    _aiCheckEmail:    aiCheckEmail,
    _loadEmailTemplate: loadEmailTemplate,
    _analyzeJobAd:    analyzeJobAd,
    _aiMatchResume:   aiMatchResume,
    _aiDraftCL:       aiDraftCL,
  };
})();
