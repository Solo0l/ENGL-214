/* ═══════════════════════════════════════════════════════════════
   exam.js — Exam Prep: Midterm + Final quizzes
   Uses real questions from ENGL 214 Midterm Examples and Final
   Exam Practice (25 Questions, With Answers).
   ═══════════════════════════════════════════════════════════════ */
'use strict';

window.exam = (() => {

  /* ══════════════════════════════════════════════════════════════
     QUESTION BANKS
  ══════════════════════════════════════════════════════════════ */

  /* ── FINAL EXAM: All 25 verified questions from course material ── */
  const FINAL_QUESTIONS = [
    {
      q: 'The defining feature of a cover letter is that it is written to…',
      opts: ['Accompany an email','Make a special request','Ask for an interview','Provide references'],
      ans: 2,
      cat: 'Job Skills',
      exp: 'A cover letter\'s primary purpose is to request an interview with a prospective employer — it accompanies your résumé and persuades the reader to meet you.'
    },
    {
      q: 'Unlike the readers of your report, the audience for your oral presentation…',
      opts: ['Has a longer attention span','Has more time to digest what you say','Can always go back to review what you said','Is more easily distracted, for example by interruptions or chairs being moved'],
      ans: 3,
      cat: 'Presentations',
      exp: 'Live audiences face constant distractions (noise, movement, phone alerts) that readers of a written report do not face. Readers can also re-read, while listeners cannot.'
    },
    {
      q: 'Which of the following phrases does NOT need editing because of repetition?',
      opts: ['Rectangular in shape','Surrounded on all sides','Round and smooth','Empty vacuum'],
      ans: 2,
      cat: 'Grammar & Editing',
      exp: '"Round and smooth" describes two separate qualities, so it is not redundant. The others are tautologies: "rectangular in shape", "surrounded on all sides", and "empty vacuum" all repeat meaning.'
    },
    {
      q: 'Which of the following does NOT break the rules of email netiquette in professional communication?',
      opts: ['Including text-message abbreviations','Responding to an email as soon as it is received','Using emojis (such as smiley faces)','Sending the same email many times to the same recipient'],
      ans: 1,
      cat: 'Business Emails',
      exp: 'Responding promptly is professional good practice. Abbreviations, emojis in formal contexts, and spamming are all netiquette violations.'
    },
    {
      q: 'Which of the following is the most appropriate title for an Architecture student\'s ENGL 214 report?',
      opts: [
        'An Evaluation of Two Popular Investment Strategies in the Dubai Property Market',
        'An Argument in Favor of Using Artificial Intelligence to Improve Healthcare in South Africa',
        'Reducing Sulphur Dioxide Emissions in Wuhan, China Using Algae-Powered Buildings',
        'Megatall Structures: An Analysis of the Problems and Solutions'
      ],
      ans: 3,
      cat: 'Report Writing',
      exp: 'Option D is directly related to architecture and follows the required problem-solution format. Option C mentions buildings but is primarily an environmental topic, and it is too broad/off-topic for architecture.'
    },
    {
      q: 'An applicant\'s career portfolio does NOT include…',
      opts: ['Extra copies of the résumé','Links to the social network sites they belong to','Contact information of their referees','A copy of a long report they wrote for a university course'],
      ans: 3,
      cat: 'Job Skills',
      exp: 'A long academic report is not typically included in a career portfolio, which focuses on professional credentials, short writing samples, and contact details rather than lengthy coursework.'
    },
    {
      q: 'Which of the following must appear on the cover page of an ENGL 214 report?',
      opts: ['Submission date and page number','Author\'s details and date of submission','Report title and informative abstract','Semester theme and university logo'],
      ans: 1,
      cat: 'Report Writing',
      exp: 'The cover page must include the author\'s name, institution, course, and date of submission — along with the report title. An informative abstract belongs inside the report, not on the cover page.'
    },
    {
      q: 'What is the best paraphrase for the sentence: "The concept of global warming is unknown to over 25% of the world\'s people."',
      opts: [
        'Almost one-third of the world knows little about global warming',
        'Climate change is an idea that three-quarters of the world know a lot about',
        'More than a quarter of the global population is ignorant of global warming',
        'The greenhouse effect is a new idea for a quarter of the world'
      ],
      ans: 0,
      cat: 'Summary & Paraphrase',
      exp: '"Almost one-third" accurately paraphrases "over 25%". Option B focuses on the 75% who do know, which shifts the meaning. Option C uses "ignorant" (too judgmental) and Option D introduces the incorrect term "greenhouse effect".'
    },
    {
      q: 'Which of the following statements about social networking sites is WRONG?',
      opts: [
        'Employers can use these sites to screen job applicants',
        'Unsuitable content on these sites can spoil a job seeker\'s application',
        'These sites can help job seekers enhance their professional image',
        'Employers do not want applicants to engage in social networking'
      ],
      ans: 3,
      cat: 'Job Skills',
      exp: 'Option D is incorrect. Employers do look at social networking sites and a professional online presence (e.g. LinkedIn) can actually help your application. The problem is unprofessional content, not social networking itself.'
    },
    {
      q: 'Making your report on "water usage in desert environments" relevant to Saudi Arabia is a way of…',
      opts: ['Widening the focus of your report','Narrowing your topic','Generalising your topic area','Identifying your audience'],
      ans: 1,
      cat: 'Report Writing',
      exp: 'Restricting a broad topic (water in deserts) to a specific country (Saudi Arabia) is an act of narrowing. It makes the report more focused and manageable.'
    },
    {
      q: 'A report\'s table of contents does NOT serve as ________ the material which follows.',
      opts: ['A plan of','An abstract of','A reference page for','A navigation tool for'],
      ans: 2,
      cat: 'Report Writing',
      exp: 'The table of contents is a plan (structure), an abstract-like overview, and a navigation tool — but it is not a reference page. References are listed in the References section.'
    },
    {
      q: 'In your résumé, you should mention…',
      opts: ['The time and date of an interview','Your work location preferences','Any relevant skills','Your salary expectations'],
      ans: 2,
      cat: 'Job Skills',
      exp: 'Résumés include relevant skills, experience, and qualifications. Interview times, location preferences, and salary expectations are discussed later in the hiring process, not in the résumé.'
    },
    {
      q: 'Which of the following is NOT a special consideration when preparing a talk to be given to an INTERNATIONAL audience?',
      opts: ['Rehearsing your presentation','Researching your audience\'s culture','Being careful with humour','Using visuals with universally understood icons'],
      ans: 0,
      cat: 'Presentations',
      exp: 'Rehearsing is important for ALL presentations, not specifically for international audiences. The other three options (culture research, careful humour, universal visuals) are specific to cross-cultural communication.'
    },
    {
      q: 'Which part of the following APA reference is NOT accurate?\n"H. Al-Awami. (2018, August 15). The never-ending building boom in China. China Today. https://chinatoday.com/2018/08/15/building-boom"',
      opts: ['The date','The author','The publication','The article title'],
      ans: 1,
      cat: 'APA Referencing',
      exp: 'In APA 7th edition, authors are formatted as: Last name, First initial. (e.g., Al-Awami, H.) The reference incorrectly puts the initial first.'
    },
    {
      q: 'Which of the following must be cited?',
      opts: ['Common-knowledge formulas','Well-known proverbs and sayings','A quote from a well-known professor','Readily available geographical data'],
      ans: 2,
      cat: 'APA Referencing',
      exp: 'Any direct quote or specific idea from a named individual must be cited, regardless of how well-known they are. Common knowledge, proverbs, and widely available facts do not require citation.'
    },
    {
      q: 'Read the following sentence and select the correct answer to fill the gap.\n"The building was missing one of ______ doors and windows."',
      opts: ['Its','It is','Its\'','It\'s'],
      ans: 0,
      cat: 'Grammar & Editing',
      exp: '"Its" (no apostrophe) is the possessive pronoun. "It\'s" = "it is". "Its\'" does not exist in standard English.'
    },
    {
      q: 'You have paraphrased information from page 309 of a book: "Sear, F. (2013). Roman architecture (3rd ed.). Cornell University Press." Which is the preferred in-text citation?',
      opts: ['(Sear, 2013, p. 309)','(Sear, F. 2013, p. 309)','(Sear, 2013)','(Roman Architecture, p. 309)'],
      ans: 0,
      cat: 'APA Referencing',
      exp: 'APA 7th edition in-text citation format: (Author, Year, p. X) when citing a specific page. First name initials are never used in in-text citations. The title is not used when there is an author.'
    },
    {
      q: 'Which of the following is good advice on giving an oral presentation?',
      opts: ['Let PowerPoint do the talking','Read it from notecards','Just get through it using YouTube clips','Plan it and prepare notes'],
      ans: 3,
      cat: 'Presentations',
      exp: 'Planning and preparing notes ensures you deliver confidently and cover all key points. Reading from notecards or relying on slides/videos suggests you are not prepared and reduces audience engagement.'
    },
    {
      q: 'Which of the following is NOT a good hook for an oral presentation?',
      opts: ['A question','A short quotation','An interesting statistic','A plan of your talk'],
      ans: 3,
      cat: 'Presentations',
      exp: 'A "plan of your talk" is an outline — it informs, but it does not hook the audience\'s attention. Effective hooks (questions, quotes, statistics) create curiosity or emotion.'
    },
    {
      q: 'Which of the following is an example of a run-on sentence (i.e., contains a grammar error)?',
      opts: [
        'He was very friendly, so everyone liked him immediately',
        'It is important to eat well, however, exercise and sleep are also important',
        'Ahmed completed his tasks and left',
        'Mr. Smith, along with all of the other managers, took his place at the table'
      ],
      ans: 1,
      cat: 'Grammar & Editing',
      exp: '"However" is a conjunctive adverb, not a coordinating conjunction. Joining two independent clauses with a comma + however is a comma splice. It should be: "...eat well; however, exercise..." or "...eat well. However, exercise..."'
    },
    {
      q: 'In writing a letter, you can show the "you attitude" by __________.',
      opts: [
        'Clearly stating your own personal needs and wishes',
        'Looking at matters from the reader\'s point of view',
        'Including a high number of "you" and "your" words',
        'Effectively persuading the reader to do what you want'
      ],
      ans: 1,
      cat: 'Business Emails',
      exp: 'The "you attitude" means focusing on the reader\'s needs, interests, and perspective — not on yours. Simply including "you" many times is superficial and not the same as genuinely considering the reader.'
    },
    {
      q: 'You conducted an interview with Dr Yasser Tawfiq in the Department of Mechanical Engineering on February 20th earlier this year. How will you write your in-text APA citation?',
      opts: [
        '(Y. Tawfiq, personal communication, February 20, 2020)',
        '(Yasser Tawfiq, personal communication, Feb 20, 2020)',
        '(Tawfiq, personal interview, February 20, 2020)',
        '(Y. Tawfiq, interview, February 20, 2020)'
      ],
      ans: 0,
      cat: 'APA Referencing',
      exp: 'Personal communications use the format: (Initial. Surname, personal communication, Month Day, Year). "Personal communication" is the correct descriptor — not "interview". The full first name is not used.'
    },
    {
      q: 'To insert words into a quotation, writers use__________.',
      opts: ['Square brackets','Ellipses','Parentheses','The word \'sic\''],
      ans: 0,
      cat: 'APA Referencing',
      exp: 'Square brackets [ ] are used to add clarifying words inside a quotation. Ellipses (…) indicate omitted words. "Sic" marks errors in the original. Parentheses are used for citations.'
    },
    {
      q: 'Who would be the most suitable person to use as a reference in your résumé?',
      opts: ['A community leader','A friend','A former employer','One of your professors'],
      ans: 2,
      cat: 'Job Skills',
      exp: 'A former employer can directly comment on your professional skills, work ethic, and performance — the most relevant qualities for a job application. Friends are not appropriate; professors are good but a former employer is better.'
    },
    {
      q: 'Proofread the following sentences. Choose the one which needs correcting.',
      opts: [
        'The technical staff were asked to lock their offices',
        'If petroleum prices continue to fall, fracking will be uneconomical',
        'The test results were bad, they couldn\'t be published',
        'Passengers whose seats were at the rear were asked to board first'
      ],
      ans: 2,
      cat: 'Grammar & Editing',
      exp: '"The test results were bad, they couldn\'t be published" is a comma splice — two independent clauses joined only by a comma. Correct versions: "...were bad; they couldn\'t..." or "...were bad, so they couldn\'t..." or split into two sentences.'
    },
  ];

  /* ── MIDTERM: APA Referencing questions ── */
  const MIDTERM_APA = [
    {
      q: 'Which of the following is the correct APA 7th edition in-text citation for a direct quote from page 45 of a 2021 book by Al-Farsi?',
      opts: ['(Al-Farsi, 2021, p. 45)','(Al-Farsi 2021, 45)','(Al-Farsi, 2021)','(Al-Farsi, p. 45, 2021)'],
      ans: 0,
      cat: 'APA: In-Text',
      exp: 'For a direct quote, APA 7 requires (Author, Year, p. page). The "p." abbreviation precedes the page number. Year and page are separated by a comma.'
    },
    {
      q: 'In an APA 7 reference list, what is the correct format for the title of a journal article?',
      opts: [
        'Title Case with italics',
        'Sentence case, not italicised',
        'ALL CAPS',
        'Title Case, not italicised'
      ],
      ans: 1,
      cat: 'APA: References',
      exp: 'Journal article titles use sentence case (only the first word and proper nouns capitalised) and are NOT italicised. The journal name is italicised.'
    },
    {
      q: 'A journal article has no DOI. What should you include in the APA reference?',
      opts: ['The URL of the journal homepage','The URL where the article was retrieved','Leave the reference without a URL','The print ISSN number'],
      ans: 1,
      cat: 'APA: References',
      exp: 'If no DOI exists, include the direct URL where the article can be found. The journal homepage URL is too general. No URL is acceptable only for print sources with no online presence.'
    },
    {
      q: 'How do you cite a source by three authors in APA 7th edition (in-text, subsequent citations)?',
      opts: ['(Smith, Jones, & Lee, 2020)','(Smith et al., 2020)','(Smith and colleagues, 2020)','(Smith, 2020)'],
      ans: 1,
      cat: 'APA: In-Text',
      exp: 'In APA 7, for works with 3 or more authors, ALL in-text citations (including the first) use "et al." after the first author\'s name.'
    },
    {
      q: 'Which is the correct APA 7 reference for a book by Kolin (2016) published by Cengage Learning?',
      opts: [
        'Kolin, P. C. (2016). Successful writing at work (11th ed.). Cengage Learning.',
        'Kolin, P. C. (2016). "Successful Writing at Work" (11th ed.). Cengage Learning.',
        'Kolin P.C., 2016, Successful Writing at Work (11th ed), Cengage.',
        'P.C. Kolin (2016), Successful writing at work. Cengage Learning.'
      ],
      ans: 0,
      cat: 'APA: References',
      exp: 'APA 7 book format: Author, A. A. (Year). Title in sentence case (edition if not first). Publisher. No publisher location is needed in APA 7.'
    },
    {
      q: 'What punctuation separates the journal volume number from the page numbers in an APA 7 reference?',
      opts: ['A comma','A semi-colon','A colon','A dash'],
      ans: 0,
      cat: 'APA: References',
      exp: 'Format: Journal Name, Volume(Issue), Pages. e.g., Applied Linguistics, 42(3), 114–132. Volume and pages are separated by a comma.'
    },
    {
      q: 'According to APA 7, what is the hanging indent format for a references page?',
      opts: [
        'First line indented, subsequent lines flush left',
        'All lines indented equally',
        'First line flush left, subsequent lines indented 0.5 inches',
        'No indentation required'
      ],
      ans: 2,
      cat: 'APA: References',
      exp: 'The hanging indent means the first line of each reference is flush with the left margin, and all subsequent lines are indented 0.5 inches (approx. 1.27 cm).'
    },
    {
      q: 'You are quoting from a website with no page numbers. Which is the correct in-text citation?',
      opts: ['(Author, Year)','(Author, Year, p. N/A)','(Author, Year, para. X) or (Author, Year)','(Website Name, Year)'],
      ans: 2,
      cat: 'APA: In-Text',
      exp: 'For websites with no page numbers, use a paragraph number if visible (para. 3) or heading + paragraph. If neither is practical, the author and year alone is acceptable in APA 7.'
    },
  ];

  /* ── MIDTERM: TRAAP Evaluation questions ── */
  const MIDTERM_TRAAP = [
    {
      q: 'Which TRAAP criterion asks you to consider the author\'s credentials and the type of publication?',
      opts: ['Timeliness','Relevance','Authority','Accuracy'],
      ans: 2,
      cat: 'TRAAP',
      exp: 'Authority evaluates who wrote the source (qualifications, expertise, institutional affiliation) and where it was published (peer-reviewed journal vs. personal blog).'
    },
    {
      q: 'An article published in 2004 about smartphone security. Which TRAAP criterion most directly affects its usefulness for a current report?',
      opts: ['Timeliness','Relevance','Authority','Purpose'],
      ans: 0,
      cat: 'TRAAP',
      exp: 'Timeliness asks whether the information is current enough for your needs. In fast-moving fields like cybersecurity, a 20-year-old article is likely outdated.'
    },
    {
      q: 'A source is written by the CEO of a company that sells the exact product being reviewed. Which TRAAP criterion raises concerns?',
      opts: ['Timeliness','Relevance','Accuracy','Purpose'],
      ans: 3,
      cat: 'TRAAP',
      exp: 'Purpose evaluates WHY the source was written. A CEO reviewing their own product has a clear financial bias — the purpose is to sell, not to inform objectively.'
    },
    {
      q: 'You find a detailed academic article on cloud computing privacy, but your report is about AI ethics. Which TRAAP criterion is most directly problematic?',
      opts: ['Timeliness','Relevance','Authority','Accuracy'],
      ans: 1,
      cat: 'TRAAP',
      exp: 'Relevance asks: "Does this source relate to my topic?" A detailed cloud security article has low relevance to an AI ethics report, even if it is authoritative and current.'
    },
    {
      q: 'A Wikipedia article provides no references and some facts are disputed. Which TRAAP criterion does this most directly affect?',
      opts: ['Timeliness','Relevance','Authority','Accuracy'],
      ans: 3,
      cat: 'TRAAP',
      exp: 'Accuracy asks whether the information is supported by evidence, peer-reviewed, verifiable, and free of obvious errors. Unreferenced, disputed Wikipedia content fails this criterion.'
    },
    {
      q: 'In your ENGL 214 Source Notes evaluation, which combination of TRAAP criteria determines whether a source is "low-level", "mid-level", or "high-level"?',
      opts: [
        'Timeliness and Purpose only',
        'All five TRAAP criteria together',
        'Authority and Accuracy only',
        'Relevance and Timeliness only'
      ],
      ans: 1,
      cat: 'TRAAP',
      exp: 'All five TRAAP criteria (Timeliness, Relevance, Authority, Accuracy, Purpose) are weighed together to determine the overall quality and appropriateness of a source for academic writing.'
    },
  ];

  /* ── MIDTERM: Summary & Paraphrase questions ── */
  const MIDTERM_SUMMARY = [
    {
      q: 'Which of the following is the best paraphrase of: "The New Orleans Police Department secretly used Palantir\'s AI to predict crime"?',
      opts: [
        'The NOPD secretly used AI from a company called Palantir to forecast criminal activity without public knowledge',
        'Police in New Orleans tried to predict the future using computers',
        'Palantir is a company that sells predictive AI',
        'The NOPD used computers to fight crime, which was controversial'
      ],
      ans: 0,
      cat: 'Summary & Paraphrase',
      exp: 'A good paraphrase rewrites the idea in different words while preserving all key information: who (NOPD), what (used AI), from whom (Palantir), for what (predict crime), and how (secretly). Option A achieves this.'
    },
    {
      q: 'A summary should be…',
      opts: [
        'Longer than the original and include your own opinions',
        'A shorter version of the original in your own words, covering the main points',
        'A list of direct quotes from the original text',
        'Identical to the original but with different formatting'
      ],
      ans: 1,
      cat: 'Summary & Paraphrase',
      exp: 'A summary is a condensed version of the source\'s main ideas, written entirely in your own words. It should not include your opinions, direct quotes, or details irrelevant to your argument.'
    },
    {
      q: 'You have paraphrased a sentence but kept the same sentence structure, replacing only a few words with synonyms. This is…',
      opts: [
        'Acceptable as long as you cite the source',
        'A good paraphrase',
        'Still plagiarism, even with a citation',
        'Required in APA style'
      ],
      ans: 2,
      cat: 'Summary & Paraphrase',
      exp: 'Patchwriting (keeping structure and replacing words with synonyms) is considered plagiarism even when cited, because you have not actually rewritten the idea. You must restructure the sentence and use your own vocabulary.'
    },
    {
      q: 'According to ENGL 214, a paraphrase of a specific page should include…',
      opts: [
        'Only the author\'s name',
        'Only the year',
        'The author, year, and page number',
        'The full reference'
      ],
      ans: 2,
      cat: 'Summary & Paraphrase',
      exp: 'When paraphrasing a specific passage (especially from a book or article), APA recommends including the page number: (Author, Year, p. X). This helps readers locate the original passage.'
    },
    {
      q: 'A 118-word summary of a 600-word article covers the main argument and key supporting points without the author\'s minor examples. This summary is…',
      opts: [
        'Too short — summaries must be at least half the length',
        'Appropriate — it is concise and covers the key points',
        'Plagiarism because it omits information',
        'A paraphrase, not a summary'
      ],
      ans: 1,
      cat: 'Summary & Paraphrase',
      exp: 'A good summary captures the main argument and significant supporting points in a much shorter form. There is no minimum length rule — conciseness is a virtue. Omitting minor examples is normal and expected.'
    },
  ];

  /* ── All midterm questions combined ── */
  const MIDTERM_QUESTIONS = [...MIDTERM_APA, ...MIDTERM_TRAAP, ...MIDTERM_SUMMARY];

  /* ══════════════════════════════════════════════════════════════
     QUIZ ENGINE
  ══════════════════════════════════════════════════════════════ */

  let quizState = null;

  function startQuiz(type) {
    const questions = type === 'midterm' ? shuffle([...MIDTERM_QUESTIONS]) : shuffle([...FINAL_QUESTIONS]);
    quizState = {
      type,
      questions,
      current: 0,
      answers: new Array(questions.length).fill(null),
      revealed: new Array(questions.length).fill(false),
      startTime: Date.now(),
    };
    renderQuiz();
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function selectAnswer(optIdx) {
    if (!quizState) return;
    const q = quizState.current;
    if (quizState.revealed[q]) return; // already answered
    quizState.answers[q] = optIdx;
    quizState.revealed[q] = true;
    renderQuizQuestion();
  }

  function nextQuestion() {
    if (!quizState) return;
    if (quizState.current < quizState.questions.length - 1) {
      quizState.current++;
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  }

  function prevQuestion() {
    if (!quizState || quizState.current === 0) return;
    quizState.current--;
    renderQuizQuestion();
  }

  function finishQuiz() {
    const correct = quizState.answers.filter((a, i) => a === quizState.questions[i].ans).length;
    const total   = quizState.questions.length;
    const pct     = Math.round((correct / total) * 100);
    const s = App.getState();
    const key = quizState.type === 'midterm' ? 'midterm' : 'final';
    s.exam[key].scores.push({ score: pct, correct, total, date: new Date().toISOString() });
    s.exam[key].lastAttempt = { score: pct, correct, total };
    App.save();
    renderResults(correct, total, pct);
  }

  /* ── Render the quiz question ── */
  function renderQuizQuestion() {
    const el = document.getElementById('quiz-content');
    if (!el || !quizState) return;
    const { questions, current, answers, revealed } = quizState;
    const q   = questions[current];
    const ans = answers[current];
    const rev = revealed[current];
    const pct = Math.round((current / questions.length) * 100);

    const cats = [...new Set(questions.map(x => x.cat))];
    const catCounts = Object.fromEntries(cats.map(c => [c,
      questions.filter((x,i) => x.cat === c && answers[i] !== null && answers[i] === x.ans).length + '/' +
      questions.filter(x => x.cat === c).length
    ]));

    el.innerHTML = `
    <div class="quiz-counter">Question ${current + 1} of ${questions.length} · ${q.cat}</div>
    <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>

    ${q.q.includes('\n') ? `<div class="quiz-passage">${escHtml(q.q.split('\n')[0])}</div><div class="quiz-question">${escHtml(q.q.split('\n').slice(1).join('\n'))}</div>` : `<div class="quiz-question">${escHtml(q.q)}</div>`}

    <div id="options-container">
      ${q.opts.map((opt, i) => {
        let cls = '';
        if (rev) {
          if (i === q.ans)  cls = 'correct disabled';
          else if (i === ans && i !== q.ans) cls = 'incorrect disabled';
          else cls = 'disabled';
        } else if (i === ans) cls = 'selected';
        return `<div class="quiz-option ${cls}" onclick="${rev ? '' : `exam._selectAnswer(${i})`}">
          <span class="option-letter">${'ABCD'[i]}</span>
          <span>${escHtml(opt)}</span>
        </div>`;
      }).join('')}
    </div>

    ${rev ? `<div class="quiz-explanation ${ans === q.ans ? 'correct' : 'incorrect'}">
      ${ans === q.ans ? '✓ Correct!' : `✗ Incorrect. The answer is <strong>${'ABCD'[q.ans]}: ${escHtml(q.opts[q.ans])}</strong>`}<br>
      <span style="font-size:13px;margin-top:4px;display:block">${escHtml(q.exp)}</span>
    </div>` : ''}

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px">
      <button class="btn btn-secondary btn-sm" onclick="exam._prevQ()" ${current === 0 ? 'disabled' : ''}>← Prev</button>
      <div style="display:flex;gap:4px">
        ${questions.map((_,i) => `<div style="width:10px;height:10px;border-radius:50%;background:${
          answers[i] === null ? '#e2e8f0' : answers[i] === questions[i].ans ? '#16a34a' : '#dc2626'
        };cursor:pointer" onclick="exam._jumpTo(${i})"></div>`).join('')}
      </div>
      <button class="btn btn-primary btn-sm" onclick="exam._nextQ()">
        ${current < questions.length - 1 ? 'Next →' : 'Finish'}
      </button>
    </div>`;
  }

  /* ── Results screen ── */
  function renderResults(correct, total, pct) {
    const el = document.getElementById('quiz-content');
    if (!el) return;

    // Category breakdown
    const { questions, answers } = quizState;
    const cats = [...new Set(questions.map(q => q.cat))];
    const catStats = cats.map(cat => {
      const catQs = questions.map((q,i) => ({q,i})).filter(({q}) => q.cat === cat);
      const catCorrect = catQs.filter(({q,i}) => answers[i] === q.ans).length;
      return { cat, correct: catCorrect, total: catQs.length, pct: Math.round(catCorrect/catQs.length*100) };
    }).sort((a,b) => a.pct - b.pct);

    // History
    const s = App.getState();
    const key = quizState.type === 'midterm' ? 'midterm' : 'final';
    const history = s.exam[key].scores || [];

    el.innerHTML = `
    <div style="text-align:center;padding:20px 0 16px">
      <div class="score-ring" style="--pct:${pct * 3.6}deg;margin:0 auto">
        <span class="score-ring-text">${pct}%</span>
      </div>
      <div style="font-size:22px;font-weight:800;margin-top:12px">${correct} / ${total} correct</div>
      <div style="font-size:16px;color:var(--text-muted);margin-top:4px">
        ${pct >= 80 ? '🌟 Excellent!' : pct >= 60 ? '👍 Good — review weak areas below.' : '📚 Keep studying — focus on the red categories.'}
      </div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="card-head">Category Breakdown</div>
      <div style="padding:12px 16px">
        ${catStats.map(c => `
          <div style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
              <span>${c.cat}</span>
              <span style="font-weight:600;color:${c.pct >= 70 ? '#16a34a' : c.pct >= 50 ? '#d97706' : '#dc2626'}">${c.correct}/${c.total} (${c.pct}%)</span>
            </div>
            <div class="progress-bar-wrap">
              <div class="progress-bar-fill ${c.pct >= 70 ? 'green' : c.pct >= 50 ? 'amber' : 'red'}" style="width:${c.pct}%"></div>
            </div>
          </div>`).join('')}
      </div>
    </div>

    ${history.length > 1 ? `
    <div class="card" style="margin-bottom:16px">
      <div class="card-head">Score History</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;padding:12px 16px">
        ${history.map((h,i) => `<div style="padding:6px 12px;border-radius:var(--radius);background:${h.score >= 80 ? '#f0fdf4' : '#fef2f2'};font-size:13px;font-weight:600;color:${h.score >= 80 ? '#16a34a' : '#dc2626'}">Attempt ${i+1}: ${h.score}%</div>`).join('')}
      </div>
    </div>` : ''}

    <div class="card" style="margin-bottom:16px">
      <div class="card-head">Questions You Got Wrong</div>
      <div style="padding:12px 16px">
        ${questions.map((q,i) => answers[i] !== q.ans ? `
          <div style="padding:10px 0;border-bottom:1px solid var(--gray-100)">
            <div style="font-size:13px;font-weight:600;color:#dc2626;margin-bottom:4px">${escHtml(q.q.split('\n')[0].slice(0,80))}…</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Your answer: <span style="color:#dc2626">${q.opts[answers[i]] ? escHtml(q.opts[answers[i]]) : 'Not answered'}</span></div>
            <div style="font-size:12.5px;color:#16a34a">Correct: ${escHtml(q.opts[q.ans])}</div>
          </div>` : '').filter(Boolean).join('') || '<p class="text-sm text-muted">All correct! 🎉</p>'}
      </div>
    </div>

    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-primary" onclick="exam._startQuiz('${quizState.type}')">Try Again (New Shuffle)</button>
      <button class="btn btn-secondary" onclick="exam._reviewAll()">Review All Questions</button>
      <button class="btn btn-secondary" onclick="exam._backToMenu()">Back to Menu</button>
    </div>`;
  }

  /* ── Review all (after completion) ── */
  function reviewAll() {
    const el = document.getElementById('quiz-content');
    if (!el || !quizState) return;
    const { questions, answers } = quizState;
    el.innerHTML = `
    <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Full Review</h3>
    ${questions.map((q, i) => {
      const correct = answers[i] === q.ans;
      return `<div style="padding:14px;border:1.5px solid ${correct ? '#86efac' : '#fca5a5'};border-radius:var(--radius);margin-bottom:12px;background:${correct ? '#f0fdf4' : '#fef2f2'}">
        <div style="font-size:13.5px;font-weight:600;margin-bottom:8px">${i+1}. ${escHtml(q.q)}</div>
        ${q.opts.map((opt, j) => `<div style="font-size:13px;padding:3px 0;color:${j === q.ans ? '#16a34a' : j === answers[i] && j !== q.ans ? '#dc2626' : '#64748b'};font-weight:${j === q.ans || j === answers[i] ? '600' : '400'}">
          ${'ABCD'[j]}. ${escHtml(opt)} ${j === q.ans ? '✓' : j === answers[i] ? '✗' : ''}
        </div>`).join('')}
        <div style="margin-top:8px;font-size:12.5px;color:#475569;border-top:1px solid rgba(0,0,0,.06);padding-top:8px">${escHtml(q.exp)}</div>
      </div>`;
    }).join('')}
    <button class="btn btn-secondary mt-16" onclick="exam._backToMenu()">← Back to Menu</button>`;
  }

  /* ── MAIN RENDER ── */
  function render() {
    const el = document.getElementById('section-exam');
    if (!el) return;
    const s = App.getState();

    // Scores summary
    function scoreSum(key) {
      const h = s.exam[key]?.scores || [];
      if (!h.length) return null;
      const last = h[h.length-1];
      return { ...last, attempts: h.length, best: Math.max(...h.map(x=>x.score)) };
    }
    const midSum = scoreSum('midterm');
    const finSum = scoreSum('final');

    el.innerHTML = `
    <div class="page-header">
      <h1>Exam Prep</h1>
      <p>Practice with real ENGL 214 questions · Track your weak areas</p>
    </div>

    <div class="card-grid-2" style="margin-bottom:24px">

      <div class="card">
        <div class="card-head">Midterm Exam · 15%</div>
        <div style="padding:16px">
          <div class="alert alert-info" style="margin-bottom:12px">
            <strong>Format:</strong> APA referencing (10%), Summary (35%), TRAAP Evaluation (35%), Language (20%).<br>
            <strong>Duration:</strong> 75 minutes · Based on a provided reading passage.
          </div>
          ${midSum ? `<div style="display:flex;gap:16px;margin-bottom:12px">
            <div><div class="stat-card-value" style="font-size:20px;color:${midSum.best>=70?'#16a34a':'#d97706'}">${midSum.best}%</div><div class="text-sm text-muted">Best</div></div>
            <div><div class="stat-card-value" style="font-size:20px">${midSum.last}</div><div class="text-sm text-muted">Last</div></div>
            <div><div class="stat-card-value" style="font-size:20px">${midSum.attempts}</div><div class="text-sm text-muted">Attempts</div></div>
          </div>` : '<p class="text-sm text-muted" style="margin-bottom:12px">No attempts yet.</p>'}
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="exam._startQuiz('midterm')">Start Midterm Quiz</button>
            <button class="btn btn-secondary btn-sm" onclick="exam._startCategory('midterm','APA')">APA Only</button>
            <button class="btn btn-secondary btn-sm" onclick="exam._startCategory('midterm','TRAAP')">TRAAP Only</button>
            <button class="btn btn-secondary btn-sm" onclick="exam._startCategory('midterm','Summary')">Summary Only</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">Final Exam · 15%</div>
        <div style="padding:16px">
          <div class="alert alert-info" style="margin-bottom:12px">
            <strong>Format:</strong> 50 multiple-choice questions (60 min).<br>
            Topics: APA, job skills, report writing, emails, grammar, presentations.
          </div>
          ${finSum ? `<div style="display:flex;gap:16px;margin-bottom:12px">
            <div><div class="stat-card-value" style="font-size:20px;color:${finSum.best>=70?'#16a34a':'#d97706'}">${finSum.best}%</div><div class="text-sm text-muted">Best</div></div>
            <div><div class="stat-card-value" style="font-size:20px">${finSum.last}</div><div class="text-sm text-muted">Last</div></div>
            <div><div class="stat-card-value" style="font-size:20px">${finSum.attempts}</div><div class="text-sm text-muted">Attempts</div></div>
          </div>` : '<p class="text-sm text-muted" style="margin-bottom:12px">No attempts yet.</p>'}
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="exam._startQuiz('final')">Start Final Quiz (25 Qs)</button>
            ${['APA Referencing','Grammar & Editing','Job Skills','Business Emails','Report Writing','Presentations'].map(cat =>
              `<button class="btn btn-secondary btn-sm" onclick="exam._startCategory('final','${cat}')">${cat}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head" id="quiz-header">Select a quiz above to begin</div>
      <div style="padding:20px" id="quiz-content">
        <div class="alert alert-info">
          Choose a quiz or category above. Questions are shuffled each attempt.<br>
          After answering, you'll see an explanation for each question.
        </div>
        <div style="margin-top:16px">
          <h4 style="font-size:13px;font-weight:700;margin-bottom:10px;color:var(--text-muted)">FINAL EXAM STUDY TOPICS</h4>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${['APA in-text citations','APA reference list','Paraphrase vs. summary','TRAAP source evaluation','Email netiquette','Cover letter format','Résumé sections','Report structure','Run-on sentences & comma splices','Presentation hooks','You attitude','Portfolio contents','Social media & job searches','Redundancy & editing'].map(t =>
              `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  }

  function backToMenu() {
    quizState = null;
    render();
  }

  function jumpTo(i) {
    if (!quizState) return;
    quizState.current = i;
    renderQuizQuestion();
  }

  function startCategory(type, cat) {
    const pool = type === 'midterm' ? MIDTERM_QUESTIONS : FINAL_QUESTIONS;
    const filtered = pool.filter(q => q.cat.toLowerCase().includes(cat.toLowerCase()));
    if (!filtered.length) { alert(`No questions found for category: ${cat}`); return; }
    quizState = {
      type,
      questions: shuffle([...filtered]),
      current: 0,
      answers: new Array(filtered.length).fill(null),
      revealed: new Array(filtered.length).fill(false),
      startTime: Date.now(),
    };
    const hdr = document.getElementById('quiz-header');
    if (hdr) hdr.textContent = `${type === 'midterm' ? 'Midterm' : 'Final'} — ${cat} (${filtered.length} questions)`;
    renderQuizQuestion();
  }

  return {
    render,
    _startQuiz:      startQuiz,
    _startCategory:  startCategory,
    _selectAnswer:   selectAnswer,
    _nextQ:          nextQuestion,
    _prevQ:          prevQuestion,
    _jumpTo:         jumpTo,
    _reviewAll:      reviewAll,
    _backToMenu:     backToMenu,
  };
})();
