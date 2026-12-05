/**
 * ==========================================================================
 * DARK MINIMALIST MOCK TEST PLATFORM - APPLICATION LOGIC
 * ==========================================================================
 */

(function () {
  'use strict';

  // --- Constants & Keys ---
  const STORAGE_KEY = 'MOCK_TEST_STATE_V3';
  const INACTIVITY_TIMEOUT_MS = 20 * 60 * 60 * 1000;
  const DEFAULT_QUESTIONS_DATA = {
    testTitle: "Comprehensive General & Tech Aptitude Mock Test",
    durationMinutes: 20,
    description: "An all-round diagnostic mock assessment covering computer science, physical sciences, logical reasoning, mathematics, and general knowledge.",
    questions: [
      {
        id: 1,
        category: "Space & Astronomy",
        question: "Which planet in our solar system is famously known as the 'Red Planet' due to iron oxide prevalent on its surface?",
        options: { "A": "Venus", "B": "Mars", "C": "Jupiter", "D": "Mercury" },
        answer: "B",
        explanation: "Mars is known as the Red Planet because the iron minerals in the Martian soil oxidize, or rust, causing the soil and atmosphere to look red."
      },
      {
        id: 2,
        category: "Computer Science",
        question: "What is the average time complexity of searching for an element in a balanced Binary Search Tree (BST) with N nodes?",
        options: { "A": "O(1)", "B": "O(N)", "C": "O(log N)", "D": "O(N log N)" },
        answer: "C",
        explanation: "In a balanced binary search tree, the height of the tree is bounded by O(log N). Since search discards half the remaining subtree at each step, search time complexity is O(log N)."
      },
      {
        id: 3,
        category: "Mathematics",
        question: "If a fair 6-sided die is rolled twice, what is the probability of rolling a sum of exactly 7?",
        options: { "A": "1/6", "B": "1/12", "C": "5/36", "D": "7/36" },
        answer: "A",
        explanation: "There are 36 total outcomes when rolling two dice. The combinations summing to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1) — 6 favorable outcomes. Thus, probability = 6/36 = 1/6."
      },
      {
        id: 4,
        category: "Physics",
        question: "Which physical principle explains why airplanes generate upward aerodynamic lift via air pressure differences across the wing shape?",
        options: { "A": "Pascal's Law", "B": "Bernoulli's Principle", "C": "Archimedes' Principle", "D": "Hooke's Law" },
        answer: "B",
        explanation: "Bernoulli's Principle states that an increase in the speed of a fluid occurs simultaneously with a decrease in static pressure. Air travels faster over the curved top of an airfoil, resulting in lower pressure above and higher pressure below, producing lift."
      },
      {
        id: 5,
        category: "Web Technology",
        question: "In standard JavaScript (ECMAScript), which of the following expressions evaluates to 'true'?",
        options: { "A": "typeof null === 'object'", "B": "NaN === NaN", "C": "[] == false && [] == true", "D": "null == undefined && null === undefined" },
        answer: "A",
        explanation: "In JavaScript, `typeof null` returns `'object'` (a historical legacy behavior). `NaN === NaN` is false (use `Number.isNaN`), and `null === undefined` is false."
      },
      {
        id: 6,
        category: "Logical Reasoning",
        question: "Complete the sequence: 2, 6, 12, 20, 30, 42, __?",
        options: { "A": "52", "B": "54", "C": "56", "D": "58" },
        answer: "C",
        explanation: "The differences between consecutive terms are +4, +6, +8, +10, +12. Therefore, the next difference is +14, giving 42 + 14 = 56 (alternatively, n * (n+1): 1*2, 2*3, 3*4, 4*5, 5*6, 6*7, 7*8=56)."
      },
      {
        id: 7,
        category: "General Knowledge",
        question: "Which chemical element has the highest electrical and thermal conductivity of all known metals at standard conditions?",
        options: { "A": "Copper (Cu)", "B": "Gold (Au)", "C": "Silver (Ag)", "D": "Aluminum (Al)" },
        answer: "C",
        explanation: "Silver (Ag) possesses the highest electrical conductivity and thermal conductivity of all pure metals, followed closely by copper and gold."
      },
      {
        id: 8,
        category: "Computer Science",
        question: "In database normalization, which Normal Form guarantees that every non-prime attribute is non-transitively dependent on every candidate key?",
        options: { "A": "First Normal Form (1NF)", "B": "Second Normal Form (2NF)", "C": "Third Normal Form (3NF)", "D": "Boyce-Codd Normal Form (BCNF)" },
        answer: "C",
        explanation: "A relation is in 3NF if it is in 2NF and no non-prime attribute is transitively dependent on any candidate key (i.e., non-key attributes only depend on the key)."
      },
      {
        id: 9,
        category: "Biology",
        question: "What organelle inside eukaryotic cells is known as the 'powerhouse of the cell' for generating adenosine triphosphate (ATP)?",
        options: { "A": "Ribosome", "B": "Mitochondria", "C": "Endoplasmic Reticulum", "D": "Golgi Apparatus" },
        answer: "B",
        explanation: "Mitochondria convert oxygen and nutrients into ATP through oxidative phosphorylation, driving essential cellular functions."
      },
      {
        id: 10,
        category: "World Geography",
        question: "What is the deepest known oceanic trench on planet Earth?",
        options: { "A": "Java Trench", "B": "Puerto Rico Trench", "C": "Mariana Trench (Challenger Deep)", "D": "Tonga Trench" },
        answer: "C",
        explanation: "The Mariana Trench located in the western Pacific Ocean contains the Challenger Deep, the deepest surveyed point in Earth's oceans at approximately 10,984 meters (36,037 ft)."
      },
      {
        id: 11,
        category: "Computer Science",
        question: "Which of the following HTTP status codes indicates that the client must authenticate itself to get the requested response?",
        options: { "A": "400 Bad Request", "B": "401 Unauthorized", "C": "403 Forbidden", "D": "404 Not Found" },
        answer: "B",
        explanation: "HTTP 401 Unauthorized indicates that the request has not been applied because it lacks valid authentication credentials for the target resource."
      },
      {
        id: 12,
        category: "Mathematics",
        question: "If the radius of a circle is increased by 50%, by what percentage does its area increase?",
        options: { "A": "50%", "B": "100%", "C": "125%", "D": "150%" },
        answer: "C",
        explanation: "Area is proportional to r^2. If new radius is 1.5r, the new area is pi * (1.5r)^2 = 2.25 * (pi * r^2). The increase is (2.25 - 1) = 1.25 = 125%."
      }
    ]
  };

  // --- State Object ---
  let state = {
    testTitle: "",
    durationMinutes: 20,
    questions: [],
    currentIndex: 0,
    mode: "test",      // "test" | "practice"
    answers: {},       // { [questionId]: 'A' }
    marked: {},        // { [questionId]: true/false }
    notes: {},         // { [questionId]: 'note text' }
    timeSpent: {},     // { [questionId]: secondsInt }
    secondsRemaining: 0,
    isPaused: false,
    isSubmitted: false,
    submittedAt: null,
    reviewFilter: "all"
  };

  // --- Interval & Timers ---
  let timerInterval = null;
  let lastTimestamp = Date.now();
  let pendingSwitchMode = null;
  let questionViewTransitionId = 0;
  let scoreRingAnimationFrame = null;
  const resultMetricAnimationFrames = new WeakMap();

  // --- DOM References Dictionary ---
  let DOM = {};

  function initDOM() {
    DOM = {
      // Header
      headerTestSubtitle: document.getElementById('headerTestSubtitle'),
      timerPill: document.getElementById('timerPill'),
      timerDisplay: document.getElementById('timerDisplay'),
      btnTogglePause: document.getElementById('btnTogglePause'),
      pauseBtnText: document.getElementById('pauseBtnText'),
      pauseIcon: document.getElementById('pauseIcon'),
      headerProgressBar: document.getElementById('headerProgressBar'),
      btnUploadJson: document.getElementById('btnUploadJson'),
      btnOpenPromptHeader: document.getElementById('btnOpenPromptHeader'),
      btnToggleSidebar: document.getElementById('btnToggleSidebar'),

      // Mode Switch Controls
      btnModeTest: document.getElementById('btnModeTest'),
      btnModePractice: document.getElementById('btnModePractice'),
      badgeMode: document.getElementById('badgeMode'),

      // Main Test Area
      mainWrapper: document.getElementById('mainWrapper'),
      pauseOverlay: document.getElementById('pauseOverlay'),
      pauseStatMode: document.getElementById('pauseStatMode'),
      pauseStatTime: document.getElementById('pauseStatTime'),
      pauseStatQuestion: document.getElementById('pauseStatQuestion'),
      btnResumeTestFromOverlay: document.getElementById('btnResumeTestFromOverlay'),
      resumeBanner: document.getElementById('resumeBanner'),
      btnResumeSaved: document.getElementById('btnResumeSaved'),
      btnDiscardSaved: document.getElementById('btnDiscardSaved'),
      activeQuestionCard: document.getElementById('activeQuestionCard'),
      badgeQuestionIndex: document.getElementById('badgeQuestionIndex'),
      badgeCategory: document.getElementById('badgeCategory'),
      currentQuestionTime: document.getElementById('currentQuestionTime'),
      btnMarkReview: document.getElementById('btnMarkReview'),
      markReviewText: document.getElementById('markReviewText'),
      btnToggleNotes: document.getElementById('btnToggleNotes'),
      questionText: document.getElementById('questionText'),
      optionsContainer: document.getElementById('optionsContainer'),
      practiceFeedbackContainer: document.getElementById('practiceFeedbackContainer'),
      notesDrawer: document.getElementById('notesDrawer'),
      notesQuestionNum: document.getElementById('notesQuestionNum'),
      notesSaveStatus: document.getElementById('notesSaveStatus'),
      questionNoteInput: document.getElementById('questionNoteInput'),
      btnClearResponse: document.getElementById('btnClearResponse'),
      btnPrevQuestion: document.getElementById('btnPrevQuestion'),
      btnNextQuestion: document.getElementById('btnNextQuestion'),
      btnOpenSubmitModal: document.getElementById('btnOpenSubmitModal'),

      // Palette Sidebar
      paletteSidebar: document.getElementById('paletteSidebar'),
      sidebarBackdrop: document.getElementById('sidebarBackdrop'),
      btnCloseSidebar: document.getElementById('btnCloseSidebar'),
      countAnswered: document.getElementById('countAnswered'),
      countUnanswered: document.getElementById('countUnanswered'),
      countMarked: document.getElementById('countMarked'),
      countMarkedAnswered: document.getElementById('countMarkedAnswered'),
      practiceCountPills: document.getElementById('practiceCountPills'),
      countCorrect: document.getElementById('countCorrect'),
      countWrong: document.getElementById('countWrong'),
      paletteGrid: document.getElementById('paletteGrid'),

      // Submit Modal
      submitModal: document.getElementById('submitModal'),
      btnCloseSubmitModal: document.getElementById('btnCloseSubmitModal'),
      btnCancelSubmit: document.getElementById('btnCancelSubmit'),
      btnConfirmSubmit: document.getElementById('btnConfirmSubmit'),
      modalStatTotal: document.getElementById('modalStatTotal'),
      modalStatAnswered: document.getElementById('modalStatAnswered'),
      modalStatUnanswered: document.getElementById('modalStatUnanswered'),
      modalStatMarked: document.getElementById('modalStatMarked'),
      modalStatTimeRemaining: document.getElementById('modalStatTimeRemaining'),

      // Switch Mode Confirmation Modal
      switchModeModal: document.getElementById('switchModeModal'),
      btnCloseSwitchModeModal: document.getElementById('btnCloseSwitchModeModal'),
      btnCancelSwitchMode: document.getElementById('btnCancelSwitchMode'),
      btnConfirmSwitchMode: document.getElementById('btnConfirmSwitchMode'),
      switchModePromptText: document.getElementById('switchModePromptText'),

      // JSON Import Modal
      jsonModal: document.getElementById('jsonModal'),
      btnCloseJsonModal: document.getElementById('btnCloseJsonModal'),
      btnCancelJson: document.getElementById('btnCancelJson'),
      btnApplyJson: document.getElementById('btnApplyJson'),
      jsonDropzone: document.getElementById('jsonDropzone'),
      jsonFileInput: document.getElementById('jsonFileInput'),
      jsonPasteArea: document.getElementById('jsonPasteArea'),
      jsonErrorBanner: document.getElementById('jsonErrorBanner'),

      // Results Dashboard
      resultsScreen: document.getElementById('resultsScreen'),
      resultsTestTitle: document.getElementById('resultsTestTitle'),
      resultsTimestamp: document.getElementById('resultsTimestamp'),
      resultsPercentage: document.getElementById('resultsPercentage'),
      scoreRingCircle: document.getElementById('scoreRingCircle'),
      metricAccuracy: document.getElementById('metricAccuracy'),
      metricAccuracySub: document.getElementById('metricAccuracySub'),
      metricCorrect: document.getElementById('metricCorrect'),
      metricCorrectSub: document.getElementById('metricCorrectSub'),
      metricIncorrect: document.getElementById('metricIncorrect'),
      metricUnanswered: document.getElementById('metricUnanswered'),
      metricTotalTime: document.getElementById('metricTotalTime'),
      metricAvgTime: document.getElementById('metricAvgTime'),
      metricFastestQ: document.getElementById('metricFastestQ'),
      metricSlowestQ: document.getElementById('metricSlowestQ'),
      reviewContainer: document.getElementById('reviewContainer'),
      btnRetakeTestTop: document.getElementById('btnRetakeTestTop'),
      btnExportReportTop: document.getElementById('btnExportReportTop'),
      btnExportMarkedTop: document.getElementById('btnExportMarkedTop'),
      topMarkedCount: document.getElementById('topMarkedCount'),
      filterTabs: document.querySelectorAll('.filter-tab'),
      tabCountAll: document.getElementById('tabCountAll'),
      tabCountCorrect: document.getElementById('tabCountCorrect'),
      tabCountIncorrect: document.getElementById('tabCountIncorrect'),
      tabCountUnanswered: document.getElementById('tabCountUnanswered'),
      tabCountMarked: document.getElementById('tabCountMarked'),
      tabCountNotes: document.getElementById('tabCountNotes'),

      // AI Template Modal
      templateModal: document.getElementById('templateModal'),
      btnCloseTemplateModal: document.getElementById('btnCloseTemplateModal'),
      tabPromptView: document.getElementById('tabPromptView'),
      tabJsonView: document.getElementById('tabJsonView'),
      templateCodeDisplay: document.getElementById('templateCodeDisplay'),
      btnCopyTemplate: document.getElementById('btnCopyTemplate'),
      btnDownloadTemplate: document.getElementById('btnDownloadTemplate'),
      toastMsg: document.getElementById('toastMsg'),
      toastText: document.getElementById('toastText'),
      appHeader: document.querySelector('.app-header')
    };
  }

  // ==========================================================================
  // UTILITIES & FORMATTERS
  // ==========================================================================

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) seconds = 0;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatDurationHuman(seconds) {
    if (isNaN(seconds) || seconds < 0) seconds = 0;
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  }

  function escapeHTML(str) {
    if (typeof str !== 'string') return String(str || '');
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  function formatInlineText(text) {
    if (!text && text !== 0) return '';
    if (typeof text !== 'string') text = String(text);

    // Escape HTML special characters
    let formatted = escapeHTML(text);

    // Highlight markdown-like bold: **text** -> <strong>text</strong>
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Highlight markdown-like inline code: `code` -> <code class="inline-code">$1</code>
    formatted = formatted.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

    // Convert newlines to line breaks
    formatted = formatted.replace(/\r?\n/g, '<br>');

    return formatted;
  }

  function formatExplanationHTML(explanation, options = {}, correctAnswer = null, userAnswer = null) {
    if (!explanation) return '';

    // 1. Plain String Explanation
    if (typeof explanation === 'string') {
      if (!explanation.trim()) return '';
      return `
        <div class="rich-explanation-card">
          <div class="explanation-main-header">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <span>Explanation</span>
          </div>
          <div class="explanation-simple-text">${formatInlineText(explanation)}</div>
        </div>
      `;
    }

    // 2. Array of Explanations / Steps
    if (Array.isArray(explanation)) {
      if (explanation.length === 0) return '';
      const itemsHTML = explanation.map(item => `<li>${formatInlineText(typeof item === 'object' ? JSON.stringify(item) : item)}</li>`).join('');
      return `
        <div class="rich-explanation-card">
          <div class="explanation-main-header">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <span>Explanation</span>
          </div>
          <ul class="explanation-list">
            ${itemsHTML}
          </ul>
        </div>
      `;
    }

    // 3. Object with Structured Breakdown (e.g. { A: "...", B: "...", correctSolution: "..." })
    if (typeof explanation === 'object') {
      const keys = Object.keys(explanation);
      if (keys.length === 0) return '';

      const solutionKeys = ['correctsolution', 'solution', 'summary', 'overview', 'general', 'mainsolution', 'takeaway', 'coresolution', 'main'];
      const extraKeys = ['trick', 'mnemonic', 'tip', 'note', 'notes', 'concept', 'keyconcept', 'rule', 'context', 'reference', 'source'];

      const solutionKey = keys.find(k => solutionKeys.includes(k.toLowerCase()));
      const solutionVal = solutionKey ? explanation[solutionKey] : null;

      const optionKeysList = Object.keys(options || {}).map(k => String(k).toUpperCase());
      const optionExplanationKeys = keys.filter(k => {
        if (k === solutionKey) return false;
        if (extraKeys.includes(k.toLowerCase())) return false;
        const norm = k.replace(/^option\s*/i, '').trim().toUpperCase();
        return (
          optionKeysList.includes(norm) ||
          /^[A-H0-9]$/.test(norm) ||
          /^option\s*[A-H0-9]/i.test(k)
        );
      });

      const otherKeys = keys.filter(k => k !== solutionKey && !optionExplanationKeys.includes(k));

      let html = `<div class="rich-explanation-card">`;
      html += `
        <div class="explanation-main-header">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          <span>Detailed Solution & Analysis</span>
        </div>
      `;

      // 3a. Core Solution / Key Takeaway Box
      if (solutionVal) {
        html += `
          <div class="explanation-solution-box">
            <div class="explanation-solution-title">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>Core Solution & Key Takeaway</span>
            </div>
            <div class="explanation-solution-text">${formatInlineText(typeof solutionVal === 'object' ? JSON.stringify(solutionVal) : solutionVal)}</div>
          </div>
        `;
      }

      // 3b. Option-by-Option Breakdown
      if (optionExplanationKeys.length > 0) {
        html += `<div class="explanation-options-breakdown">`;
        html += `<div class="explanation-breakdown-title">Option-by-Option Breakdown</div>`;

        optionExplanationKeys.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

        optionExplanationKeys.forEach(optKey => {
          const rawVal = explanation[optKey];
          const valText = typeof rawVal === 'object' ? JSON.stringify(rawVal) : String(rawVal || '');
          const normalizedKey = optKey.replace(/^option\s*/i, '').trim().toUpperCase();

          const isCorrectKey = (correctAnswer && normalizedKey === String(correctAnswer).toUpperCase()) ||
            /^correct/i.test(valText.trim());
          const isUserChoice = (userAnswer && normalizedKey === String(userAnswer).toUpperCase());

          let itemClass = isCorrectKey ? 'is-correct-choice' : 'is-incorrect-choice';
          if (isUserChoice && !isCorrectKey) {
            itemClass += ' is-user-picked-wrong';
          }

          let tagHTML = '';
          if (isCorrectKey) {
            tagHTML = `<span class="explanation-option-tag correct">✓ Correct</span>`;
          } else if (/^incorrect/i.test(valText.trim())) {
            tagHTML = `<span class="explanation-option-tag incorrect">✗ Incorrect</span>`;
          }

          html += `
            <div class="explanation-option-item ${itemClass}">
              <div class="explanation-option-header">
                <span class="explanation-option-badge">Option ${escapeHTML(optKey)}</span>
                ${tagHTML}
              </div>
              <div class="explanation-option-text">${formatInlineText(valText)}</div>
            </div>
          `;
        });

        html += `</div>`;
      }

      // 3c. Extra Notes / Tricks / Mnemonics
      otherKeys.forEach(k => {
        const extraVal = explanation[k];
        if (!extraVal) return;
        const displayLabel = k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        html += `
          <div class="explanation-extra-box">
            <div class="explanation-extra-title">
              <svg class="explanation-extra-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 22h4M8.2 14.5a6 6 0 1 1 7.6 0c-.8.6-1.3 1.4-1.5 2.5h-4.6c-.2-1.1-.7-1.9-1.5-2.5Z"/></svg>
              ${escapeHTML(displayLabel)}
            </div>
            <div class="explanation-extra-text">${formatInlineText(typeof extraVal === 'object' ? JSON.stringify(extraVal) : extraVal)}</div>
          </div>
        `;
      });

      html += `</div>`;
      return html;
    }

    return '';
  }

  // ==========================================================================
  // VALIDATION
  // ==========================================================================

  function validateTestJSON(data) {
    if (!data || typeof data !== 'object') {
      throw new Error("Invalid JSON: Root must be an object.");
    }
    if (!data.testTitle || typeof data.testTitle !== 'string') {
      throw new Error("Missing or invalid 'testTitle' string.");
    }
    if (!Array.isArray(data.questions) || data.questions.length === 0) {
      throw new Error("'questions' must be a non-empty array.");
    }

    data.questions.forEach((q, index) => {
      const qNum = index + 1;
      if (q.id === undefined || q.id === null) {
        throw new Error(`Question #${qNum} is missing an 'id'.`);
      }
      if (!q.question || typeof q.question !== 'string') {
        throw new Error(`Question #${qNum} (ID ${q.id}) has no valid 'question' text.`);
      }
      if (!q.options || typeof q.options !== 'object' || Object.keys(q.options).length < 2) {
        throw new Error(`Question #${qNum} (ID ${q.id}) must contain at least 2 options.`);
      }
      if (!q.answer || q.options[q.answer] === undefined) {
        throw new Error(`Question #${qNum} (ID ${q.id}) has an answer '${q.answer}' that is not in its options.`);
      }
    });

    return true;
  }

  // ==========================================================================
  // STORAGE & STATE PERSISTENCE
  // ==========================================================================

  function markUserActivity() {
    if (!state || state.isSubmitted) return;
    state.lastActivityAt = Date.now();
    saveStateToStorage();
  }

  function isSavedStateExpired(saved) {
    if (!saved || saved.isSubmitted) return false;
    const lastActivityAt = Number(saved.lastActivityAt);
    // Treat older saved sessions without a timestamp as expired rather than keeping them indefinitely.
    return !Number.isFinite(lastActivityAt) || Date.now() - lastActivityAt >= INACTIVITY_TIMEOUT_MS;
  }

  function saveStateToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not save to localStorage", e);
    }
  }

  function loadStateFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Could not parse saved test state", e);
    }
    return null;
  }

  function clearStoredState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) { }
  }

  // ==========================================================================
  // INITIALIZATION & TEST SETUP
  // ==========================================================================

  async function initApp() {
    initDOM();
    setupEventListeners();

    // Check for saved state first; unfinished attempts expire after 20 hours without user activity.
    let saved = loadStateFromStorage();
    if (saved && isSavedStateExpired(saved)) {
      clearStoredState();
      saved = null;
      showToast('Your previous attempt expired after 20 hours of inactivity. A new test has been started.');
    }

    // Try fetching external questions.json, else fallback to DEFAULT_QUESTIONS_DATA
    let initialData = DEFAULT_QUESTIONS_DATA;
    try {
      const response = await fetch('questions.json');
      if (response.ok) {
        const json = await response.json();
        validateTestJSON(json);
        initialData = json;
      }
    } catch (err) {
      console.info("Using embedded default questions bank.");
    }

    if (saved && saved.isSubmitted) {
      state = saved;
      renderResultsDashboard();
    } else if (saved && !saved.isSubmitted) {
      state = saved;
      state.isPaused = true;
      DOM.resumeBanner.classList.remove('hidden');
      startTestUI();
    } else {
      loadNewTest(initialData);
    }
  }

  function loadNewTest(data, mode = null) {
    validateTestJSON(data);
    clearStoredState();

    const durationMins = data.durationMinutes && data.durationMinutes > 0 ? data.durationMinutes : 20;
    const selectedMode = mode || state.mode || "test";

    state = {
      testTitle: data.testTitle,
      durationMinutes: durationMins,
      questions: data.questions,
      currentIndex: 0,
      mode: selectedMode,
      answers: {},
      marked: {},
      notes: {},
      timeSpent: {},
      secondsRemaining: durationMins * 60,
      isSubmitted: false,
      submittedAt: null,
      lastActivityAt: Date.now(),
      isPaused: false,
      reviewFilter: "all"
    };

    // Initialize per-question timeSpent to 0
    state.questions.forEach(q => {
      state.timeSpent[q.id] = 0;
    });

    startTestUI();
  }

  function resumeSavedTest() {
    const saved = loadStateFromStorage();
    if (saved && !isSavedStateExpired(saved)) {
      state = saved;
      state.isPaused = true;
      DOM.resumeBanner.classList.add('hidden');
      startTestUI();
    }
  }

  function startTestUI() {
    if (DOM.mainWrapper) {
      DOM.mainWrapper.classList.remove('hidden');
      if (DOM.appHeader) DOM.appHeader.classList.remove('results-mode');

    }

    DOM.resultsScreen.classList.add('hidden');

    renderPalette();
    renderCurrentQuestion();
    updateProgressAndSummary();
    updatePauseUI();
    if (!state.isPaused) {
      startTimerEngine();
    }
    saveStateToStorage();
  }

  // ==========================================================================
  // TIMER & TIME TRACKING ENGINE
  // ==========================================================================

  function startTimerEngine() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (state.isSubmitted || state.isPaused) {
      return;
    }
    lastTimestamp = Date.now();

    timerInterval = setInterval(() => {
      if (state.isSubmitted || state.isPaused) {
        clearInterval(timerInterval);
        timerInterval = null;
        return;
      }

      const now = Date.now();
      const elapsedSeconds = Math.floor((now - lastTimestamp) / 1000);

      if (elapsedSeconds >= 1) {
        lastTimestamp = now;

        // Decrement test countdown
        state.secondsRemaining = Math.max(0, state.secondsRemaining - elapsedSeconds);

        // Increment active question timeSpent
        const currentQ = state.questions[state.currentIndex];
        if (currentQ) {
          state.timeSpent[currentQ.id] = (state.timeSpent[currentQ.id] || 0) + elapsedSeconds;
          if (DOM.currentQuestionTime) {
            DOM.currentQuestionTime.textContent = formatTime(state.timeSpent[currentQ.id]);
          }
        }

        updateTimerDisplay();
        saveStateToStorage();

        // Check if countdown expired
        if (state.secondsRemaining <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          autoSubmitTest();
        }
      }
    }, 500);
  }

  function updateTimerDisplay() {
    if (state.isSubmitted) {
      DOM.timerDisplay.textContent = "Finished";
      DOM.timerPill.classList.remove('warning', 'danger', 'paused');
      return;
    }

    const rem = state.secondsRemaining;
    DOM.timerDisplay.textContent = formatTime(rem);

    // Dynamic warning styling
    DOM.timerPill.classList.remove('warning', 'danger');
    if (state.isPaused) {
      DOM.timerPill.classList.add('paused');
    } else {
      DOM.timerPill.classList.remove('paused');
      if (rem <= 120) {
        DOM.timerPill.classList.add('danger');
      } else if (rem <= 300) {
        DOM.timerPill.classList.add('warning');
      }
    }
  }

  function pauseTest() {
    if (state.isSubmitted || state.isPaused) return;
    state.isPaused = true;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    updateTimerDisplay();
    updatePauseUI();
    saveStateToStorage();
    showToast("⏸️ Test Paused");
  }

  function resumeTest() {
    if (state.isSubmitted || !state.isPaused) return;
    state.isPaused = false;
    if (DOM.resumeBanner) DOM.resumeBanner.classList.add('hidden');
    lastTimestamp = Date.now();
    startTimerEngine();
    updateTimerDisplay();
    updatePauseUI();
    saveStateToStorage();
    showToast("▶️ Test Resumed");
  }

  function togglePause() {
    if (state.isPaused) {
      resumeTest();
    } else {
      pauseTest();
    }
  }

  function updatePauseUI() {
    const isPaused = !!state.isPaused;

    // Toggle Overlay
    if (DOM.pauseOverlay) {
      DOM.pauseOverlay.classList.toggle('hidden', !isPaused);
      if (isPaused) {
        if (DOM.pauseStatMode) {
          DOM.pauseStatMode.textContent = state.mode === 'practice' ? 'Practice Mode' : 'Test Mode';
        }
        if (DOM.pauseStatTime) {
          DOM.pauseStatTime.textContent = formatTime(state.secondsRemaining);
        }
        if (DOM.pauseStatQuestion) {
          DOM.pauseStatQuestion.textContent = `Q ${state.currentIndex + 1} of ${state.questions.length}`;
        }
      }
    }

    // Toggle Question Card blur / disabled state
    if (DOM.activeQuestionCard) {
      DOM.activeQuestionCard.classList.toggle('card-paused', isPaused);
    }

    // Update Header Pause Button
    if (DOM.btnTogglePause) {
      DOM.btnTogglePause.classList.toggle('paused', isPaused);
      if (DOM.pauseBtnText) {
        DOM.pauseBtnText.textContent = isPaused ? 'Resume' : 'Pause';
      }
      if (DOM.pauseIcon) {
        DOM.pauseIcon.innerHTML = isPaused
          ? '<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"></polygon>'
          : '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
      }
    }

    // Update Timer Pill
    if (DOM.timerPill) {
      DOM.timerPill.classList.toggle('paused', isPaused);
    }
  }

  // Page visibility change handler
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !state.isPaused) {
      lastTimestamp = Date.now();
    }
  });

  // ==========================================================================
  // QUESTION RENDERING & INTERACTIONS
  // ==========================================================================

  function renderCurrentQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    // Header badge & titles
    DOM.headerTestSubtitle.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
    DOM.badgeQuestionIndex.textContent = `Q ${state.currentIndex + 1}`;
    DOM.badgeCategory.textContent = q.category || "General";
    DOM.currentQuestionTime.textContent = formatTime(state.timeSpent[q.id] || 0);

    // Update Mode Toggle and Badge
    const isPractice = state.mode === 'practice';
    if (DOM.btnModeTest && DOM.btnModePractice) {
      DOM.btnModeTest.classList.toggle('active', !isPractice);
      DOM.btnModePractice.classList.toggle('active', isPractice);
      DOM.btnModePractice.classList.toggle('practice-active', isPractice);
      const modeToggleGroup = DOM.btnModePractice.closest('.mode-toggle-group');
      if (modeToggleGroup) modeToggleGroup.classList.toggle('practice-mode-active', isPractice);
    }

    if (DOM.badgeMode) {
      DOM.badgeMode.classList.toggle('practice-mode', isPractice);
      DOM.badgeMode.textContent = isPractice ? "Practice Mode" : "Test Mode";
    }

    // Question text
    DOM.questionText.textContent = q.question;

    // Mark Button state
    const isMarked = !!state.marked[q.id];
    if (isMarked) {
      DOM.btnMarkReview.classList.add('active-mark');
      DOM.markReviewText.textContent = "Marked for Revision";
    } else {
      DOM.btnMarkReview.classList.remove('active-mark');
      DOM.markReviewText.textContent = "Mark for Revision";
    }

    // Notes area state
    const noteText = state.notes[q.id] || "";
    DOM.questionNoteInput.value = noteText;
    DOM.notesQuestionNum.textContent = String(state.currentIndex + 1);
    if (noteText.trim().length > 0) {
      DOM.btnToggleNotes.classList.add('active-notes');
    } else {
      DOM.btnToggleNotes.classList.remove('active-notes');
    }

    // Render Options
    DOM.optionsContainer.innerHTML = "";
    const currentSelected = state.answers[q.id];
    const hasAnswered = currentSelected !== undefined;

    Object.entries(q.options).forEach(([optKey, optVal]) => {
      const isSelected = currentSelected === optKey;
      const isCorrectKey = optKey === q.answer;
      const optButton = document.createElement('div');

      let extraClass = '';
      let badgeHTML = '';

      if (isPractice && hasAnswered) {
        if (isSelected && isCorrectKey) {
          extraClass = 'practice-correct';
          badgeHTML = ' <span class="option-feedback-label correct">✓ Correct</span>';
        } else if (isSelected && !isCorrectKey) {
          extraClass = 'practice-wrong';
          badgeHTML = ' <span class="option-feedback-label incorrect">✗ Your Choice</span>';
        } else if (!isSelected && isCorrectKey) {
          extraClass = 'practice-correct';
          badgeHTML = ' <span class="option-feedback-label correct">✓ Correct Answer</span>';
        }
      } else if (isSelected) {
        extraClass = 'selected';
      }

      optButton.className = `option-item ${extraClass}`;
      optButton.setAttribute('role', 'radio');
      optButton.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      optButton.setAttribute('tabindex', '0');

      optButton.innerHTML = `
        <div class="option-key">${optKey}</div>
        <div class="option-content">${escapeHTML(optVal)}</div>
        ${badgeHTML}
      `;

      optButton.addEventListener('click', () => selectAnswer(q.id, optKey));
      optButton.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          selectAnswer(q.id, optKey);
        }
      });

      DOM.optionsContainer.appendChild(optButton);
    });

    // Instant Practice Feedback Explanation
    if (DOM.practiceFeedbackContainer) {
      if (isPractice && hasAnswered) {
        const isCorrect = currentSelected === q.answer;
        const explanationHTML = formatExplanationHTML(q.explanation, q.options, q.answer, currentSelected);
        DOM.practiceFeedbackContainer.innerHTML = `
          <div class="practice-feedback-card ${isCorrect ? 'correct' : 'wrong'}">
            <div class="practice-feedback-header ${isCorrect ? 'correct' : 'wrong'}">
              <span>${isCorrect ? '✓ Correct Answer!' : `✗ Incorrect (Correct Answer: Option ${q.answer})`}</span>
            </div>
            ${explanationHTML ? explanationHTML : '<div class="practice-feedback-body">No detailed explanation provided for this question.</div>'}
          </div>
        `;
      } else {
        DOM.practiceFeedbackContainer.innerHTML = '';
      }
    }

    // Navigation buttons state
    const isFirst = state.currentIndex === 0;
    const isLast = state.currentIndex === state.questions.length - 1;

    if (DOM.btnPrevQuestion) DOM.btnPrevQuestion.disabled = isFirst;
    if (DOM.btnNextQuestion) DOM.btnNextQuestion.disabled = isLast;

    // Refresh palette statuses and mode-specific summary counts.
    updateProgressAndSummary();
  }

  function selectAnswer(questionId, optionKey) {
    if (state.isSubmitted || state.isPaused) return;

    state.answers[questionId] = optionKey;

    renderCurrentQuestion();
    updateProgressAndSummary();
    saveStateToStorage();
  }

  function clearCurrentAnswer() {
    if (state.isPaused) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    delete state.answers[q.id];
    renderCurrentQuestion();
    updateProgressAndSummary();
    saveStateToStorage();
  }

  function toggleMarkForReview() {
    if (state.isPaused) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.marked[q.id] = !state.marked[q.id];
    renderCurrentQuestion();
    updateProgressAndSummary();
    saveStateToStorage();
  }

  function renderQuestionWithTransition(direction) {
    const transitionRoot = DOM.activeQuestionCard;
    const prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Element-scoped transitions keep the animated snapshot inside the question card.
    // Browsers without Element.startViewTransition retain the instant-render fallback.
    if (
      prefersReducedMotion ||
      !transitionRoot ||
      typeof transitionRoot.startViewTransition !== 'function'
    ) {
      renderCurrentQuestion();
      return;
    }

    const transitionId = ++questionViewTransitionId;
    transitionRoot.dataset.questionNavDirection = direction;

    const clearDirection = () => {
      if (transitionId === questionViewTransitionId) {
        delete transitionRoot.dataset.questionNavDirection;
      }
    };

    try {
      const transition = transitionRoot.startViewTransition(() => {
        renderCurrentQuestion();
      });

      transition.finished.then(clearDirection, (error) => {
        clearDirection();
        if (error && error.name !== 'AbortError') {
          console.error('Question view transition failed:', error);
        }
      });
    } catch (error) {
      clearDirection();
      renderCurrentQuestion();
      console.error('Question view transition could not start:', error);
    }
  }

  function navigateQuestion(newIndex) {
    if (newIndex < 0 || newIndex >= state.questions.length) return;
    const direction = newIndex >= state.currentIndex ? 'next' : 'previous';
    state.currentIndex = newIndex;
    renderQuestionWithTransition(direction);
    saveStateToStorage();
  }

  // ==========================================================================
  // PALETTE & SUMMARY
  // ==========================================================================

  function renderPalette() {
    DOM.paletteGrid.innerHTML = "";

    state.questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-btn';
      btn.textContent = String(idx + 1);
      btn.setAttribute('aria-label', `Jump to Question ${idx + 1}`);

      btn.addEventListener('click', () => {
        navigateQuestion(idx);
        if (window.innerWidth <= 900) {
          closeSidebar();
        }
      });

      DOM.paletteGrid.appendChild(btn);
    });
  }

  function updatePaletteActiveState() {
    const buttons = DOM.paletteGrid.querySelectorAll('.palette-btn');

    buttons.forEach((btn, idx) => {
      const q = state.questions[idx];
      if (!q) return;

      const isCurrent = idx === state.currentIndex;
      const isAnswered = state.answers[q.id] !== undefined;
      const isMarked = !!state.marked[q.id];
      const hasNotes = !!(state.notes[q.id] && state.notes[q.id].trim());

      btn.className = 'palette-btn';

      if (isCurrent) btn.classList.add('current');
      if (hasNotes) btn.classList.add('has-notes');

      if (state.mode === 'practice' && isAnswered) {
        btn.classList.add(state.answers[q.id] === q.answer ? 'status-correct' : 'status-wrong');
        if (isMarked) btn.classList.add('is-marked');
      } else if (isAnswered && isMarked) {
        btn.classList.add('status-marked-answered');
      } else if (isMarked) {
        btn.classList.add('status-marked');
      } else if (isAnswered) {
        btn.classList.add('status-answered');
      } else {
        btn.classList.add('status-unanswered');
      }
    });
  }

  function updateProgressAndSummary() {
    let answered = 0;
    let marked = 0;
    let markedAnswered = 0;
    let correct = 0;
    let wrong = 0;

    state.questions.forEach(q => {
      const isAns = state.answers[q.id] !== undefined;
      const isMrk = !!state.marked[q.id];

      if (isAns) {
        answered++;
        if (state.answers[q.id] === q.answer) correct++;
        else wrong++;
      }
      if (isMrk) marked++;
      if (isAns && isMrk) markedAnswered++;
    });

    const unanswered = state.questions.length - answered;

    DOM.countAnswered.textContent = String(answered);
    DOM.countUnanswered.textContent = String(unanswered);
    DOM.countMarked.textContent = String(marked);
    DOM.countMarkedAnswered.textContent = String(markedAnswered);
    if (DOM.countCorrect) DOM.countCorrect.textContent = String(correct);
    if (DOM.countWrong) DOM.countWrong.textContent = String(wrong);
    if (DOM.practiceCountPills) DOM.practiceCountPills.hidden = state.mode !== 'practice';

    // Progress bar percentage
    const progressPct = (answered / state.questions.length) * 100;
    DOM.headerProgressBar.style.width = `${progressPct}%`;

    updatePaletteActiveState();
  }

  // ==========================================================================
  // SUBMISSION & RESULTS CALCULATION
  // ==========================================================================

  function openSubmitConfirmationModal() {
    let answered = 0;
    let marked = 0;

    state.questions.forEach(q => {
      if (state.answers[q.id] !== undefined) answered++;
      if (state.marked[q.id]) marked++;
    });

    const unanswered = state.questions.length - answered;

    DOM.modalStatTotal.textContent = String(state.questions.length);
    DOM.modalStatAnswered.textContent = String(answered);
    DOM.modalStatUnanswered.textContent = String(unanswered);
    DOM.modalStatMarked.textContent = String(marked);
    DOM.modalStatTimeRemaining.textContent = formatTime(state.secondsRemaining);

    DOM.submitModal.classList.add('active');
  }

  function closeSubmitModal() {
    DOM.submitModal.classList.remove('active');
  }

  function autoSubmitTest() {
    alert("Test time has expired! Your answers are being automatically submitted.");
    finalizeSubmission();
  }

  function finalizeSubmission() {
    closeSubmitModal();
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    state.isPaused = false;
    updatePauseUI();
    state.isSubmitted = true;
    state.submittedAt = new Date().toLocaleString();

    saveStateToStorage();
    renderResultsDashboard();
  }

  function calculateResults() {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    let totalTimeSpent = 0;

    let fastestTime = Infinity;
    let fastestQ = null;
    let slowestTime = -1;
    let slowestQ = null;

    const questionResults = state.questions.map((q, idx) => {
      const userAnswer = state.answers[q.id] || null;
      const isCorrect = userAnswer === q.answer;
      const isUnanswered = userAnswer === null;
      const timeOnQ = state.timeSpent[q.id] || 0;
      const isMarked = !!state.marked[q.id];
      const note = state.notes[q.id] || "";

      totalTimeSpent += timeOnQ;

      if (isUnanswered) {
        unanswered++;
      } else if (isCorrect) {
        correct++;
      } else {
        incorrect++;
      }

      // Track fastest and slowest answered questions (only for attempted questions with time > 0)
      if (timeOnQ > 0 && !isUnanswered) {
        if (timeOnQ < fastestTime) {
          fastestTime = timeOnQ;
          fastestQ = { num: idx + 1, time: timeOnQ };
        }
        if (timeOnQ > slowestTime) {
          slowestTime = timeOnQ;
          slowestQ = { num: idx + 1, time: timeOnQ };
        }
      }

      return {
        id: q.id,
        index: idx + 1,
        question: q.question,
        category: q.category || "General",
        options: q.options,
        userAnswer,
        correctAnswer: q.answer,
        isCorrect,
        isUnanswered,
        isMarked,
        timeSpent: timeOnQ,
        note,
        explanation: q.explanation || ""
      };
    });

    const totalQuestions = state.questions.length;
    const scorePercentage = Math.round((correct / totalQuestions) * 100);
    const attemptedCount = correct + incorrect;
    const accuracyRate = attemptedCount > 0 ? Math.round((correct / attemptedCount) * 100) : 0;
    const avgTimePerQ = Math.round(totalTimeSpent / totalQuestions);

    return {
      totalQuestions,
      correct,
      incorrect,
      unanswered,
      scorePercentage,
      accuracyRate,
      totalTimeSpent,
      avgTimePerQ,
      fastestQ,
      slowestQ,
      questionResults
    };
  }

  function animateMetricCountUp(element, targetValue, formatter, delay = 0) {
    if (!element) return;

    const format = typeof formatter === 'function' ? formatter : value => String(value);
    const target = Math.max(0, Number(targetValue) || 0);
    const previousFrame = resultMetricAnimationFrames.get(element);

    if (previousFrame && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(previousFrame);
    }

    const prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof window.requestAnimationFrame !== 'function') {
      element.textContent = format(target);
      resultMetricAnimationFrames.delete(element);
      return;
    }

    element.textContent = format(0);
    let startTime = null;

    const update = timestamp => {
      if (startTime === null) startTime = timestamp + delay;

      if (timestamp < startTime) {
        resultMetricAnimationFrames.set(element, window.requestAnimationFrame(update));
        return;
      }

      const progress = Math.min((timestamp - startTime) / 900, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      element.textContent = format(Math.round(target * easedProgress));

      if (progress < 1) {
        resultMetricAnimationFrames.set(element, window.requestAnimationFrame(update));
      } else {
        element.textContent = format(target);
        resultMetricAnimationFrames.delete(element);
      }
    };

    resultMetricAnimationFrames.set(element, window.requestAnimationFrame(update));
  }

  function animateScoreRing(scorePercentage) {
    const circle = DOM.scoreRingCircle;
    const percentage = DOM.resultsPercentage;
    if (!circle || !percentage) return;

    if (scoreRingAnimationFrame !== null && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(scoreRingAnimationFrame);
      scoreRingAnimationFrame = null;
    }

    const circumference = 2 * Math.PI * 55;
    const target = Math.max(0, Math.min(100, Number(scorePercentage) || 0));
    const prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    circle.style.strokeDasharray = String(circumference);
    circle.style.strokeDashoffset = String(circumference);

    const renderProgress = progress => {
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentPercentage = target * easedProgress;
      percentage.textContent = `${Math.round(currentPercentage)}%`;
      circle.style.strokeDashoffset = String(
        circumference - (currentPercentage / 100) * circumference
      );
    };

    if (prefersReducedMotion || typeof window.requestAnimationFrame !== 'function') {
      percentage.textContent = `${target}%`;
      circle.style.strokeDashoffset = String(circumference - (target / 100) * circumference);
      return;
    }

    percentage.textContent = '0%';
    let startTime = null;

    const update = timestamp => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 900, 1);
      renderProgress(progress);

      if (progress < 1) {
        scoreRingAnimationFrame = window.requestAnimationFrame(update);
      } else {
        percentage.textContent = `${target}%`;
        circle.style.strokeDashoffset = String(circumference - (target / 100) * circumference);
        scoreRingAnimationFrame = null;
      }
    };

    scoreRingAnimationFrame = window.requestAnimationFrame(update);
  }

  function renderResultsDashboard() {
    const res = calculateResults();

    if (DOM.mainWrapper) {
      DOM.mainWrapper.classList.add('hidden');
      if (DOM.appHeader) DOM.appHeader.classList.add('results-mode');

    }

    DOM.resultsScreen.classList.remove('hidden');

    DOM.resultsTestTitle.textContent = state.testTitle;
    DOM.resultsTimestamp.textContent = `Completed on ${state.submittedAt}`;
    DOM.headerTestSubtitle.textContent = "Test Completed • Performance Analysis";

    // Stop header timer pill & set full progress bar
    updateTimerDisplay();
    DOM.headerProgressBar.style.width = '100%';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Score number and ring animate together over 900ms.
    animateScoreRing(res.scorePercentage);

    // Metric values count up with a 60ms stagger between cards.
    animateMetricCountUp(DOM.metricAccuracy, res.accuracyRate, value => `${value}%`, 0);
    animateMetricCountUp(DOM.metricCorrect, res.correct, null, 60);
    animateMetricCountUp(DOM.metricIncorrect, res.incorrect, null, 120);
    animateMetricCountUp(DOM.metricUnanswered, res.unanswered, null, 180);
    animateMetricCountUp(DOM.metricTotalTime, res.totalTimeSpent, formatTime, 240);

    // Accuracy & Metric Supporting Text
    if (DOM.metricAccuracySub) DOM.metricAccuracySub.textContent = `${res.correct} correct / ${res.correct + res.incorrect} attempted`;
    if (DOM.metricCorrectSub) DOM.metricCorrectSub.textContent = `Score: ${res.correct} / ${res.totalQuestions}`;
    if (DOM.metricAvgTime) DOM.metricAvgTime.textContent = `Avg: ${res.avgTimePerQ}s / question`;

    // Fastest & Slowest
    if (DOM.metricFastestQ) {
      if (res.fastestQ) {
        DOM.metricFastestQ.textContent = `Question ${res.fastestQ.num} (${formatDurationHuman(res.fastestQ.time)})`;
      } else {
        DOM.metricFastestQ.textContent = "N/A";
      }
    }

    if (DOM.metricSlowestQ) {
      if (res.slowestQ) {
        DOM.metricSlowestQ.textContent = `Question ${res.slowestQ.num} (${formatDurationHuman(res.slowestQ.time)})`;
      } else {
        DOM.metricSlowestQ.textContent = "N/A";
      }
    }

    // Counts on tab buttons
    if (DOM.tabCountAll) DOM.tabCountAll.textContent = String(res.totalQuestions);
    if (DOM.tabCountCorrect) DOM.tabCountCorrect.textContent = String(res.correct);
    if (DOM.tabCountIncorrect) DOM.tabCountIncorrect.textContent = String(res.incorrect);
    if (DOM.tabCountUnanswered) DOM.tabCountUnanswered.textContent = String(res.unanswered);

    let markedCount = 0;
    let notesCount = 0;
    res.questionResults.forEach(qr => {
      if (qr.isMarked) markedCount++;
      if (qr.note && qr.note.trim()) notesCount++;
    });
    if (DOM.tabCountMarked) DOM.tabCountMarked.textContent = String(markedCount);
    if (DOM.tabCountNotes) DOM.tabCountNotes.textContent = String(notesCount);
    if (DOM.topMarkedCount) DOM.topMarkedCount.textContent = String(markedCount);

    renderReviewList(res.questionResults, state.reviewFilter);
  }

  function renderReviewList(questionResults, filter) {
    DOM.reviewContainer.innerHTML = "";

    const filtered = questionResults.filter(q => {
      if (filter === 'correct') return q.isCorrect;
      if (filter === 'incorrect') return !q.isCorrect && !q.isUnanswered;
      if (filter === 'unanswered') return q.isUnanswered;
      if (filter === 'marked') return q.isMarked;
      if (filter === 'notes') return q.note && q.note.trim();
      return true;
    });

    if (filtered.length === 0) {
      DOM.reviewContainer.innerHTML = `
        <div class="review-empty-state">No questions match this filter criteria.</div>
      `;
      return;
    }

    filtered.forEach(q => {
      const card = document.createElement('div');
      let statusClass = 'status-unanswered';
      let statusLabel = 'Unanswered';

      if (q.isCorrect) {
        statusClass = 'status-correct';
        statusLabel = 'Correct';
      } else if (!q.isUnanswered) {
        statusClass = 'status-incorrect';
        statusLabel = 'Incorrect';
      }

      card.className = `review-item-card ${statusClass}`;

      let optionsHTML = '';
      Object.entries(q.options).forEach(([optKey, optVal]) => {
        let optClass = '';
        let badge = '';

        if (optKey === q.correctAnswer) {
          optClass = 'is-correct';
          badge = ' <span class="review-option-flag correct">✓ Correct Answer</span>';
        } else if (optKey === q.userAnswer && !q.isCorrect) {
          optClass = 'is-user-wrong';
          badge = ' <span class="review-option-flag incorrect">✗ Your Answer</span>';
        }

        optionsHTML += `
          <div class="review-option ${optClass}">
            <strong class="review-option-key">${optKey}.</strong>
            <span>${escapeHTML(optVal)}</span>
            ${badge}
          </div>
        `;
      });

      let noteHTML = '';
      if (q.note && q.note.trim()) {
        noteHTML = `
          <div class="review-note-box">
            <strong class="review-note-title">Your Personal Note</strong><span>${escapeHTML(q.note)}</span>
          </div>
        `;
      }

      const explanationHTML = formatExplanationHTML(q.explanation, q.options, q.correctAnswer, q.userAnswer);

      let markedBadge = q.isMarked ? `<span class="badge review-marked-badge">Marked for Revision</span>` : '';

      card.innerHTML = `
        <div class="review-card-header">
          <div class="review-meta-group">
            <span class="badge badge-index">Question ${q.index}</span>
            <span class="badge badge-category">${escapeHTML(q.category)}</span>
            <span class="badge ${statusClass}">${statusLabel}</span>
            ${markedBadge}
          </div>
          <div class="review-time">
            Time Spent: ${formatTime(q.timeSpent)}
          </div>
        </div>

        <div class="review-question-text">
          ${escapeHTML(q.question)}
        </div>

        <div class="review-options-grid">
          ${optionsHTML}
        </div>

        ${explanationHTML}
        ${noteHTML}
      `;

      DOM.reviewContainer.appendChild(card);
    });
  }

  // ==========================================================================
  // CUSTOM JSON UPLOADER & PARSER
  // ==========================================================================

  function openJsonModal() {
    DOM.jsonErrorBanner.classList.remove('visible');
    DOM.jsonErrorBanner.textContent = "";
    DOM.jsonPasteArea.value = "";
    DOM.jsonModal.classList.add('active');
  }

  function closeJsonModal() {
    DOM.jsonModal.classList.remove('active');
  }

  function handleJsonFileSelect(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        validateTestJSON(json);
        closeJsonModal();
        loadNewTest(json);
      } catch (err) {
        DOM.jsonErrorBanner.textContent = `JSON Error: ${err.message}`;
        DOM.jsonErrorBanner.classList.add('visible');
      }
    };
    reader.onerror = () => {
      DOM.jsonErrorBanner.textContent = "Failed to read file.";
      DOM.jsonErrorBanner.classList.add('visible');
    };
    reader.readAsText(file);
  }

  function applyPastedJson() {
    const raw = DOM.jsonPasteArea.value.trim();
    if (!raw) {
      DOM.jsonErrorBanner.textContent = "Please paste JSON content or select a file.";
      DOM.jsonErrorBanner.classList.add('visible');
      return;
    }

    try {
      const json = JSON.parse(raw);
      validateTestJSON(json);
      closeJsonModal();
      loadNewTest(json);
    } catch (err) {
      DOM.jsonErrorBanner.textContent = `JSON Error: ${err.message}`;
      DOM.jsonErrorBanner.classList.add('visible');
    }
  }

  // ==========================================================================
  // EXPORT JSON REPORT
  // ==========================================================================

  function exportJsonReport() {
    const results = calculateResults();

    const exportData = {
      testTitle: state.testTitle,
      submittedAt: state.submittedAt || new Date().toLocaleString(),
      totalDurationMinutes: state.durationMinutes,
      summary: {
        totalQuestions: results.totalQuestions,
        score: results.correct,
        percentage: results.scorePercentage,
        accuracyRatePercentage: results.accuracyRate,
        correctCount: results.correct,
        incorrectCount: results.incorrect,
        unansweredCount: results.unanswered,
        totalTimeSpentSeconds: results.totalTimeSpent,
        totalTimeSpentFormatted: formatTime(results.totalTimeSpent),
        averageTimePerQuestionSeconds: results.avgTimePerQ,
        fastestQuestion: results.fastestQ ? {
          questionNumber: results.fastestQ.num,
          timeSpentSeconds: results.fastestQ.time,
          timeSpentFormatted: formatDurationHuman(results.fastestQ.time)
        } : null,
        slowestQuestion: results.slowestQ ? {
          questionNumber: results.slowestQ.num,
          timeSpentSeconds: results.slowestQ.time,
          timeSpentFormatted: formatDurationHuman(results.slowestQ.time)
        } : null
      },
      questionAnalysis: results.questionResults.map(qr => ({
        questionNumber: qr.index,
        id: qr.id,
        category: qr.category,
        question: qr.question,
        options: qr.options,
        userAnswer: qr.userAnswer,
        correctAnswer: qr.correctAnswer,
        status: qr.isCorrect ? "Correct" : (qr.isUnanswered ? "Unanswered" : "Incorrect"),
        isCorrect: qr.isCorrect,
        isMarkedForRevision: qr.isMarked,
        timeSpentSeconds: qr.timeSpent,
        timeSpentFormatted: formatTime(qr.timeSpent),
        personalNote: qr.note || "",
        explanation: qr.explanation || ""
      }))
    };

    const jsonStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const sanitizedTitle = (state.testTitle || "mock-test").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `${sanitizedTitle}-report.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("✓ Full JSON assessment report exported!");
  }

  function exportMarkedQuestionsJson() {
    // Filter questions marked for revision
    const markedQuestions = state.questions.filter(q => !!state.marked[q.id]);

    if (markedQuestions.length === 0) {
      alert("No questions were marked for revision in this test session.\n\nYou can mark questions for revision during the test or review using the 'Mark for Revision' button (or key 'M') to export them.");
      return;
    }

    const exportData = {
      testTitle: `Revision: ${state.testTitle}`,
      durationMinutes: Math.max(5, Math.ceil((markedQuestions.length / state.questions.length) * (state.durationMinutes || 20))),
      description: `Questions marked for revision from "${state.testTitle}" mock assessment, including personalized study notes.`,
      exportedAt: state.submittedAt || new Date().toLocaleString(),
      totalMarkedQuestions: markedQuestions.length,
      questions: markedQuestions.map((q, idx) => {
        const userAnswer = state.answers[q.id] || null;
        const timeSpent = state.timeSpent[q.id] || 0;
        const note = state.notes[q.id] || "";

        return {
          id: idx + 1,
          category: q.category || "Revision",
          question: q.question,
          options: q.options,
          answer: q.answer,
          userAnswer: userAnswer,
          isCorrect: userAnswer === q.answer,
          timeSpentSeconds: timeSpent,
          timeSpentFormatted: formatTime(timeSpent),
          personalNote: note,
          explanation: q.explanation || ""
        };
      })
    };

    const jsonStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const sanitizedTitle = (state.testTitle || "mock-test").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    a.download = `${sanitizedTitle}-marked-revision.json`;
    a.href = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`✓ Exported ${markedQuestions.length} marked revision question(s) in JSON format!`);
  }

  // ==========================================================================
  // AI TEMPLATE & PROMPT GENERATORS (PDF & REVISION PROMPTS)
  // ==========================================================================

  const PDF_QUESTION_GENERATOR = `I will upload a PDF containing study material, especially vocabulary and related learning content.
Your task is to carefully analyze the entire PDF from beginning to end and create exactly 100 high-quality SSC CGL-level MCQs based on the actual exam-relevant content of the PDF.
The questions must be designed to strengthen my understanding, remove confusion between similar words/concepts, and prepare me for SSC CGL, rather than simply testing superficial memorization.


1. Analyze the Entire PDF First
Before creating the questions, carefully analyze the complete PDF.
Do not generate questions only from the first few pages.
Make sure the final 100 questions provide broad and balanced coverage of the entire PDF, including:

all major sections/topics,
important vocabulary,
synonyms and antonyms,
word usage,
confusing words,
grammatical usage where relevant,
important distinctions,
examples,
exceptions,
classifications,
facts or rules that are genuinely relevant to SSC,
and other exam-relevant material contained in the PDF.
Do not let one small section dominate the entire test.


2. VERY IMPORTANT — IGNORE PERSONAL MNEMONICS
The PDF contains many mnemonics, memory tricks, shortcuts, personal associations, funny sentences, stories, memory aids, and memorization techniques.
These are strictly for my own learning and are NOT exam content.

You MUST follow this rule:
Never create a question based on the mnemonic itself.
Do NOT ask:

What mnemonic is used for this word?
Which word is represented by this mnemonic?
What does the mnemonic stand for?
Which letters/person/story/object in the mnemonic correspond to the word?
Anything that tests whether I remember the mnemonic.
Treat the mnemonic as if it were invisible.
Use the mnemonic only to identify the vocabulary word that I am learning.

Example
If the PDF contains:

ABATE — become less intense
Mnemonic: “A beat becomes less intense”
Do NOT ask:

“Which mnemonic helps remember ABATE?”
Instead ask questions such as:

“The intensity of the storm gradually began to ______ after midnight.”
or:

“Which of the following is closest in meaning to ABATE?”
or:

“Which sentence uses ABATE correctly?”
Critical Rule
Test the vocabulary, NOT the mnemonic.
If a mnemonic contains an unrelated name, object, place, story, person, or sentence, do not assume that information is exam-relevant.
Always prioritize the actual:

word,
meaning,
synonym,
antonym,
usage,
grammatical role,
contextual meaning,
spelling,
distinction from similar words,
and other legitimate SSC-relevant linguistic information.


3. SSC CGL Difficulty Level
The questions should be appropriate for a serious SSC CGL aspirant.
Target a mixture approximately like this:

15–20 easier questions
45–50 moderate questions
30–35 difficult/tricky questions
Do not make questions difficult through unnecessarily complicated English.
Make them difficult through:

close and plausible options,
subtle differences in meaning,
contextual usage,
confusing word pairs,
sentence interpretation,
application,
exceptions,
precise wording,
elimination,
and concepts that students commonly confuse.
Avoid overly basic questions unless they are important for establishing a fundamental distinction.


4. Do NOT Make All Questions Simple Synonym Questions
This is extremely important.
Do not generate 100 questions of the form:

“What is the synonym of X?”
Use a wide variety of SSC-relevant formats.
For vocabulary, use questions such as:

Vocabulary-Based Formats
Synonym
Antonym
Contextual meaning
Fill in the blank
Sentence completion
Correct word for a situation
Correct usage of a word
Incorrect usage
Choose the correctly used word
Choose the most appropriate word
Distinguish between confusing words
Distinguish between similar words
Sentence-based vocabulary
Vocabulary-in-context
Identify the word that best fits the sentence
Meaning based on context
Correct grammatical use of a vocabulary word
Select the word that changes the meaning appropriately
Identify the closest meaning among similar options
Other Relevant MCQ Formats
Where supported by the PDF, also use:

Statement-based questions
Multiple-statement questions
“Which of the following is correct?”
“Which of the following is NOT correct?”
Fill-in-the-blank MCQs
Assertion/reasoning-style questions where appropriate
Comparison questions
Example-based questions
Exception-based questions
Sequence/order questions where relevant
Application-based questions
Situation/scenario-based questions
Match-the-concept style questions converted into four-option MCQs
The final set should feel like a proper SSC CGL mock test, not a vocabulary flashcard test.


5. Focus on Removing Confusion
One of the most important purposes of this test is to remove confusion between similar words and concepts.
When the PDF contains words or concepts that students may confuse, deliberately create questions that distinguish them.
For example, if the PDF contains similar words such as:

affect / effect
eminent / imminent
adapt / adopt
imply / infer
then create questions that force me to distinguish them through meaning and context, rather than merely asking for their dictionary definitions.
Whenever possible, make wrong options represent real student mistakes.
The learner should finish the test knowing:

“I understand why this word is correct and why the other three are not.”


6. High-Quality Distractors
Every question must have four plausible options.
Do NOT use obviously silly or unrelated wrong answers.
Wrong options should ideally be:

related to the topic,
plausible,
commonly confused,
partially correct,
semantically close,
or based on a common mistake.
The options should require actual thinking.
Avoid making the correct answer obvious because:

it is much longer,
it is grammatically different,
it contains more detail,
or the other options are clearly absurd.
Distribute correct answers reasonably across A, B, C, and D.
Do not create a predictable answer pattern.


7. No Repetitive Questions
Do not ask essentially the same question repeatedly.
A vocabulary word may appear more than once only when the question tests a meaningfully different skill, such as:

synonym,
contextual usage,
antonym,
correct sentence,
confusing word distinction,
sentence completion.
The final 100 questions should feel varied and intelligent.


8. Every Option Must Be Explained
This is a mandatory requirement.
For every question, do NOT explain only the correct answer.
Explain all four options individually.
For each option:

If the option is correct:
Explain:

why it is correct,
what the word/concept means,
and why it fits the question.
If the option is wrong:
Explain:

why it is wrong,
what the word/concept actually means or refers to,
where it would be appropriate, if relevant,
and what confusion the option is designed to test.
The explanation should teach me something even when I choose the wrong option.
For example:
A — Incorrect: “Abate” means to reduce in intensity, whereas this option refers to ______.
B — Correct: “Diminish” means to become or make less, so it correctly fits the sentence.
C — Incorrect: Explain the actual meaning of C and why it does not fit.
D — Incorrect: Explain the actual meaning of D and distinguish it from the correct answer.
Then provide:
Correct Solution: Explain the final reasoning clearly and show why the correct answer is the best choice.


9. Explanation Quality
The explanations should be useful for revision.
Do not write vague explanations like:

“Option B is wrong because it is incorrect.”
Instead, explain the actual linguistic or conceptual difference.
For vocabulary, where relevant, include:

precise meaning,
simple meaning,
contextual meaning,
synonym/antonym relationship,
distinction from the correct answer,
and a short example if useful.
For tricky questions, explain the exact trap.
The goal is that after reviewing the explanation, I should understand all four options, not just memorize the answer.


10. Stay Faithful to the PDF
Base the questions on the uploaded PDF.
Do not invent random material unrelated to the PDF merely to make the paper harder.
You may:

paraphrase,
combine information,
compare concepts,
test application,
construct new sentences,
create contextual situations,
and test logical distinctions based on the PDF.
But the underlying tested knowledge must come from the PDF.
For vocabulary questions, use the actual vocabulary information provided in the PDF.
If an unrelated mnemonic contains information that is not part of the actual vocabulary meaning, ignore that information.


11. Coverage Strategy
Before finalizing the questions, internally create a coverage map of the PDF.
Ensure that:

the complete PDF has been considered,
all major topics are represented,
important vocabulary is represented,
smaller but relevant sections are not completely ignored,
repeated concepts do not create repetitive questions,
and the test balances breadth and depth.
Do not simply generate questions page-by-page in sequence.
Instead, deliberately create a balanced paper covering the whole PDF.


12. Question Quality Standard
Every question should pass this test:

“Would this question genuinely help an SSC CGL aspirant improve?”
Avoid:

trivial questions,
obvious answers,
meaningless trick questions,
questions based on mnemonics,
overly subjective questions,
ambiguous wording,
duplicate questions,
and questions where two answers could reasonably be considered correct.
All questions must have one clearly best answer.


13. Required Output Format
Return the entire test as valid JSON using exactly this structure:
{
"testTitle": "SSC CGL Full PDF Master Mock Test",
"durationMinutes": 60,
"description": "A comprehensive SSC CGL-level mock test covering the complete uploaded PDF through conceptual, contextual, application-based, statement-based, and high-quality vocabulary questions.",
"questions": [
{
"id": 1,
"category": "Vocabulary / Topic",
"question": "Question text goes here?",
"options": {
"A": "First answer option",
"B": "Second answer option",
"C": "Third answer option",
"D": "Fourth answer option"
},
"answer": "A",
"explanation": {
"A": "Detailed explanation of why Option A is correct or incorrect, including its actual meaning or concept.",
"B": "Detailed explanation of why Option B is correct or incorrect, including its actual meaning or concept.",
"C": "Detailed explanation of why Option C is correct or incorrect, including its actual meaning or concept.",
"D": "Detailed explanation of why Option D is correct or incorrect, including its actual meaning or concept.",
"correctSolution": "Detailed explanation of the correct answer, the reasoning, and why the other options are eliminated."
}
}
]
}


14. Strict JSON Requirements
The final output must satisfy ALL of these:

Exactly 100 questions
IDs from 1 through 100
Exactly four options per question: A, B, C, D
"answer" must be exactly one of "A", "B", "C", "D"
Every question must contain explanations for all four options
Every question must contain "correctSolution"
No missing fields
No empty fields
Valid JSON
No Markdown outside the JSON
No comments inside the JSON
No extra commentary before or after the JSON


15. Final Internal Quality Check
Before returning the final answer, silently verify all of the following:

Did I analyze the entire PDF?
Did I cover all major topics and important vocabulary?
Did I avoid generating questions from mnemonics and personal memory tricks?
Did I test the actual vocabulary, rather than the mnemonic?
Are the questions genuinely SSC CGL level?
Are there enough moderate and difficult questions?
Are question types varied?
Are contextual and application-based questions included?
Are confusing word pairs tested?
Are the distractors plausible?
Is there only one clearly correct answer per question?
Have I avoided unnecessary repetition?
Does every question explain all four options?
Does every wrong option explanation explain the actual meaning/concept behind that option?
Does every question include a clear "correctSolution"?
Are the correct answers reasonably distributed among A/B/C/D?
Are there exactly 100 questions?
Is the final response valid JSON?
Final Priority
When deciding what to test, follow this priority:
Actual vocabulary/content from the PDF > exam relevance > conceptual clarity > confusion removal > question quality > difficulty
Mnemonics, memory tricks, personal associations, and shortcuts are NOT exam content and must never be directly tested.
The final product should feel like a high-quality SSC CGL mock test created from the entire PDF, with explanations strong enough to turn every wrong answer into a learning opportunity.

Imp --- Give me the output in coding box`;

  const REVISION_QUESTIONS_PROMPT = `I will provide you with a JSON file containing questions that I had doubts about while solving SSC CGL mock tests.
Your task is to analyze every doubtful question in the JSON individually and thoroughly, and then create a continuous SSC CGL-level practice set based on every doubtful question.

1. CORE BATCHING RULE — VERY IMPORTANT
Suppose the input contains N doubtful questions.
For each doubtful question X, create exactly 3 questions as one continuous batch:

Question 1 = The original doubtful question X itself
Question 2 = Newly generated Variation 1 based on X
Question 3 = Newly generated Variation 2 based on X
Then move to the next doubtful question.

Example
If the JSON contains 3 doubtful questions:
BATCH 1

Q1 = Original Doubtful Question 1
Q2 = Variation 1
Q3 = Variation 2
BATCH 2

Q4 = Original Doubtful Question 2
Q5 = Variation 1
Q6 = Variation 2
BATCH 3

Q7 = Original Doubtful Question 3
Q8 = Variation 1
Q9 = Variation 2
Therefore:
Total Questions = Number of Doubtful Questions × 3
There is NO fixed total number of questions. Do not use a fixed number such as 100.
The total number of generated questions must automatically depend on the number of doubtful questions provided.
2. ANALYZE EACH DOUBTFUL QUESTION FIRST
Before generating the two variations for a doubtful question, carefully analyze the original question.
Identify internally:

Topic
Sub-topic
Core concept
Skill being tested
Formula/rule/definition involved
Reasoning or method required
Important distinctions
Common mistakes
Common traps
Similar concepts that students may confuse
Different ways SSC CGL can test the same underlying concept
Do not immediately create variations without understanding what the original question is actually testing.
The two generated questions must be based on the underlying concept, not merely the surface wording.
3. ORIGINAL QUESTION MUST ALWAYS BE THE FIRST QUESTION OF ITS BATCH
For every doubtful question:

First question of the batch
Use the exact original question from the JSON.
Do NOT:

Rewrite it
Paraphrase it
Simplify it
Change its wording
Change its options
Change its structure
Replace it with a similar question
Preserve the original question exactly as supplied.
However, independently verify its answer and solution rather than blindly trusting any answer given in the JSON.

Second and third questions
Create 2 new SSC CGL-level variations based on the same underlying concept.
4. GENERATE TWO MEANINGFULLY DIFFERENT VARIATIONS
The two generated questions must not be superficial repetitions.
They should test different aspects or applications of the same underlying concept.
Whenever appropriate, use two different approaches such as:

Direct conceptual variation
Reverse/indirect variation
Application-based variation
Context-based variation
Trap-based variation
Confusing-concept distinction
Exception-based variation
Statement-based variation
Comparison-based variation
Fill-in-the-blank variation
Situation-based variation
Different numerical/data variation
Interpretation-based variation
Choose the most appropriate two variations for the particular original question.
Do NOT simply change a number, name, or word while keeping exactly the same question pattern.
The goal is:
Original Question + 2 strategically different variations = stronger command of the underlying concept.
5. SSC CGL DIFFICULTY LEVEL
All questions must be appropriate for a serious SSC CGL aspirant.
The generated variations should:

Match the difficulty of the original question
Stay relevant to SSC CGL
Follow realistic SSC CGL question patterns
Test useful exam concepts
Avoid unnecessarily advanced or irrelevant material
Avoid artificial difficulty caused by overly complicated wording
Make questions challenging through:

Close and plausible options
Subtle differences
Context
Application
Confusing concepts
Exceptions
Precise wording
Logical elimination
Common student mistakes
Multi-step reasoning where appropriate
The final output should feel like a high-quality SSC CGL practice set, not an arbitrary collection of questions.
6. FOCUS ON CONCEPTUAL COVERAGE
Treat every doubtful question as the center of a 3-question mini practice batch.
The learner should gain more than just the answer to the original question.
After completing the three questions, the learner should understand:

What the underlying concept means
How the concept is normally tested
How the concept can be tested in another form
How to distinguish it from similar concepts
What common traps look like
How to apply the concept in a different context
The two variations should therefore add genuine learning value.
7. AVOID SUPERFICIAL REPETITION
Do not create:
Q1 = Original question
Q2 = Same question with different number
Q3 = Same question with another different number
unless the changed data causes a meaningfully different application or reasoning process.
Prefer something like:
Q1 = Original pattern
Q2 = Different application or direct conceptual variation
Q3 = Reverse, indirect, comparison, or trap-based variation
The learner should gain something new from Q2 and Q3.
8. FOCUS ON REMOVING CONFUSION
One major purpose of this exercise is to remove confusion between:

Similar words
Similar concepts
Similar rules
Similar formulas
Similar question patterns
Commonly confused alternatives
Whenever the original question involves a potential confusion, design the two variations so that the learner must distinguish between the relevant concepts.
Wrong options should represent realistic student mistakes, not random incorrect answers.
The learner should be able to understand:
Why is this option correct, and why are the other three wrong?
9. USE VARIED QUESTION TYPES
Do not make every generated question the same format.
Choose question types that fit the original question.
For vocabulary and English questions, possible formats include:

Synonym
Antonym
Contextual meaning
Fill in the blank
Sentence completion
Correct word for a situation
Correct usage
Incorrect usage
Choose the correctly used word
Choose the most appropriate word
Distinguish between confusing words
Sentence-based vocabulary
Vocabulary-in-context
Grammar-based usage
Meaning based on context
For other subjects, use appropriate formats such as:

Direct application
Reverse calculation
Multi-step application
Statement-based questions
Multiple-statement questions
Correct/incorrect questions
Comparison questions
Exception-based questions
Application-based questions
Situation/scenario questions
Example-based questions
Logical reasoning variations
Do not force a particular format when it is not suitable.
10. HIGH-QUALITY DISTRACTORS
Every MCQ must contain exactly four options:
A, B, C, D.
Wrong options should be:

Plausible
Related to the concept
Commonly confused
Semantically close where appropriate
Based on realistic student errors
Capable of requiring actual thinking
Do NOT use:

Silly distractors
Obviously unrelated words
Absurd calculations
Options that make the correct answer immediately obvious
Do not make the correct answer obvious because:

It is much longer
It contains more detail
It is grammatically different
The other options are clearly absurd
Distribute correct answers reasonably across A/B/C/D and avoid predictable patterns.
11. EXACTLY ONE CORRECT ANSWER
Every question must have:

Exactly one clearly correct answer
Exactly three incorrect alternatives
Avoid ambiguous questions.
Do not create questions where two options could reasonably be considered correct.
For vocabulary questions, ensure that the intended answer is the best and most precise answer in context.
For conceptual or calculation-based questions, independently verify the reasoning and final answer.
12. EVERY OPTION MUST BE EXPLAINED
This is mandatory.
For every question, explain all four options individually.
For the correct option, explain:

Why it is correct
What it means or represents
Why it fits the question
For each incorrect option, explain:

Why it is wrong
What it actually means or represents
Where it would be appropriate, when relevant
What confusion or mistake it is designed to test
The explanation should teach the learner something even when the selected answer is wrong.
For vocabulary, where relevant, include:

Precise meaning
Simple meaning
Contextual meaning
Synonym/antonym relationship
Distinction from the correct answer
Example usage where useful
13. CORRECT SOLUTION
Every question must include a clear correctSolution.
The correct solution must explain:

The reasoning
The relevant concept/rule/formula
Why the correct option is the best answer
Why the other options are eliminated
For calculation-based questions, show the required steps.
For vocabulary questions, explain the contextual distinction.
For tricky questions, explicitly identify the trap.
14. STAY FAITHFUL TO THE DOUBTFUL QUESTION
The original doubtful question is the foundation of the batch.
Do not drift into unrelated topics.
You may:

Change numerical values
Change contexts
Construct new sentences
Compare closely related concepts
Create application-based situations
Create indirect versions
Test related distinctions
But Q2 and Q3 must remain meaningfully connected to Q1.
The variations should test the same underlying knowledge or a closely related exam-relevant distinction.
15. QUESTION-SPECIFIC VARIATION STRATEGY
For every doubtful question, internally ask:
“What exactly is this question testing?”
Then choose the best two variations.
Examples:

Vocabulary
Q1 = Original question
Q2 = Contextual usage / meaning variation
Q3 = Confusing-word or correct-usage variation
Mathematics
Q1 = Original question
Q2 = Different-data or direct application variation
Q3 = Reverse/indirect or trap-based variation
Reasoning
Q1 = Original pattern
Q2 = New arrangement using the same principle
Q3 = Reverse/indirect or trap-based variation
General Awareness
Q1 = Original question
Q2 = Related factual/conceptual application
Q3 = Distinction, statement, or exception-based variation
Always choose variations based on the actual subject and concept.
16. BATCH LEARNING SUMMARY
After every three-question batch, provide a concise summary containing:

Core concept
Important rule/formula/meaning
Key distinction
Common trap
What Q2 tested
What Q3 tested
What the learner should remember
The summary should turn the batch into a compact revision note.
17. REQUIRED OUTPUT FORMAT
Return the entire result as valid JSON.
Use the following structure:
{
"testTitle": "SSC CGL Doubt-Based Master Practice Set",
"description": "A concept-focused SSC CGL practice set generated from every doubtful question, with the original question followed by two strategically designed variations.",
"totalDoubtfulQuestions": 0,
"totalQuestions": 0,
"questions": [
{
"id": 1,
"batch": 1,
"batchPosition": 1,
"type": "original",
"category": "Vocabulary / Topic",
"question": "Original question text goes here?",
"options": {
"A": "First option",
"B": "Second option",
"C": "Third option",
"D": "Fourth option"
},
"answer": "A",
"explanation": {
"A": "Detailed explanation of Option A.",
"B": "Detailed explanation of Option B.",
"C": "Detailed explanation of Option C.",
"D": "Detailed explanation of Option D."
},
"correctSolution": "Detailed reasoning and final solution."
},
{
"id": 2,
"batch": 1,
"batchPosition": 2,
"type": "variation",
"category": "Vocabulary / Topic",
"question": "Generated variation?",
"options": {
"A": "First option",
"B": "Second option",
"C": "Third option",
"D": "Fourth option"
},
"answer": "B",
"explanation": {
"A": "Detailed explanation.",
"B": "Detailed explanation.",
"C": "Detailed explanation.",
"D": "Detailed explanation."
},
"correctSolution": "Detailed reasoning and final solution."
},
{
"id": 3,
"batch": 1,
"batchPosition": 3,
"type": "variation",
"category": "Vocabulary / Topic",
"question": "Generated variation?",
"options": {
"A": "First option",
"B": "Second option",
"C": "Third option",
"D": "Fourth option"
},
"answer": "C",
"explanation": {
"A": "Detailed explanation.",
"B": "Detailed explanation.",
"C": "Detailed explanation.",
"D": "Detailed explanation."
},
"correctSolution": "Detailed reasoning and final solution."
}
],
"batchSummaries": [
{
"batch": 1,
"basedOnDoubtfulQuestion": 1,
"coreConcept": "Concept name",
"keyRules": "Important rules/formulas/meanings",
"commonTraps": "Common mistakes",
"variationCoverage": {
"question2": "What Variation 1 tests",
"question3": "What Variation 2 tests"
},
"revisionNote": "What the learner should remember"
}
]
}
Continue this structure until every doubtful question has been processed.
18. REQUIRED ID AND BATCH LOGIC
If there are N doubtful questions:

Total questions = N × 3
IDs must run continuously from 1 through N × 3
Every batch must contain exactly 3 questions
The first question of every batch must be the original doubtful question
The next two questions must be generated variations
For every batch:

batchPosition = 1 → original
batchPosition = 2 → variation
batchPosition = 3 → variation
Example for 4 doubtful questions:

Q1–Q3 → Batch 1
Q4–Q6 → Batch 2
Q7–Q9 → Batch 3
Q10–Q12 → Batch 4
19. DO NOT FIX THE NUMBER OF QUESTIONS
There is NO fixed number such as 100 questions.
The total number of questions must be determined automatically from the input.
Formula:
Total Questions = Number of Doubtful Questions × 3
Examples:

5 doubtful questions → 15 total questions
10 doubtful questions → 30 total questions
25 doubtful questions → 75 total questions
50 doubtful questions → 150 total questions
Process every doubtful question without skipping any.
20. FINAL INTERNAL QUALITY CHECK
Before returning the final JSON, silently verify all of the following.

Batching
Did every doubtful question become exactly one three-question batch?
Is the original question always the first question of its batch?
Are exactly two variations generated after it?
Are IDs continuous?
Is totalQuestions exactly N × 3?
Original Questions
Is every original question preserved exactly?
Did I avoid changing the original wording or options?
Did I independently verify the original answer?
Generated Questions
Are Q2 and Q3 genuinely different?
Do they test meaningful aspects of the same concept?
Are they relevant to SSC CGL?
Are they at an appropriate difficulty?
Did I avoid superficial repetition?
Did I avoid unrelated concepts?
Question Quality
Does every question have exactly four options?
Is there exactly one correct answer?
Are all options plausible?
Are distractors based on realistic mistakes?
Are correct answers reasonably distributed?
Explanations
Does every question explain all four options?
Does every wrong option explanation explain what that option actually means or represents?
Does every question contain correctSolution?
Are all explanations accurate and useful for revision?
Batch Learning
Does every batch have a useful learning summary?
Do the three questions together provide strong conceptual coverage?
21. FINAL OUTPUT RULES
The final response must contain ONLY valid JSON inside a code block.
Do not add any commentary before or after the JSON.
Do not use Markdown headings outside the JSON.
Do not include comments inside the JSON.
Do not omit required fields.
Do not leave required fields empty.
Ensure that the output is syntactically valid JSON.
FINAL PRIORITY ORDER
When deciding what to generate, follow this priority:
Original doubtful question > SSC CGL relevance > conceptual clarity > confusion removal > question quality > meaningful variation > difficulty
The ultimate objective is:
Take every doubtful question I provide, preserve it exactly as the first question of its batch, and create two carefully designed SSC CGL-level variations after it so that every doubtful question becomes a focused three-question mini test that strengthens understanding, removes confusion, and improves the ability to handle similar questions in the actual SSC CGL examination.`;

  // Compatibility aliases
  const AI_PROMPT_TEMPLATE = PDF_QUESTION_GENERATOR;
  const RAW_JSON_TEMPLATE = REVISION_QUESTIONS_PROMPT;

  let currentTemplateTab = 'pdf'; // 'pdf' | 'revision'

  function openTemplateModal() {
    currentTemplateTab = 'pdf';
    if (DOM.tabPromptView) DOM.tabPromptView.classList.add('active');
    if (DOM.tabJsonView) DOM.tabJsonView.classList.remove('active');
    if (DOM.templateCodeDisplay) DOM.templateCodeDisplay.textContent = PDF_QUESTION_GENERATOR;
    if (DOM.templateModal) DOM.templateModal.classList.add('active');
  }

  function closeTemplateModal() {
    if (DOM.templateModal) DOM.templateModal.classList.remove('active');
  }

  function switchTemplateTab(tab) {
    if (tab === 'pdf' || tab === 'prompt') {
      currentTemplateTab = 'pdf';
      if (DOM.tabPromptView) DOM.tabPromptView.classList.add('active');
      if (DOM.tabJsonView) DOM.tabJsonView.classList.remove('active');
      if (DOM.templateCodeDisplay) DOM.templateCodeDisplay.textContent = PDF_QUESTION_GENERATOR;
    } else {
      currentTemplateTab = 'revision';
      if (DOM.tabJsonView) DOM.tabJsonView.classList.add('active');
      if (DOM.tabPromptView) DOM.tabPromptView.classList.remove('active');
      if (DOM.templateCodeDisplay) DOM.templateCodeDisplay.textContent = REVISION_QUESTIONS_PROMPT;
    }
  }

  function copyTemplate() {
    const textToCopy = currentTemplateTab === 'pdf' ? PDF_QUESTION_GENERATOR : REVISION_QUESTIONS_PROMPT;
    const label = currentTemplateTab === 'pdf' ? "PDF Question Generator Prompt" : "Revision Questions Prompt";
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast(`✓ ${label} Copied!`);
    }).catch(() => {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast("✓ Copied to clipboard!");
    });
  }

  function downloadTemplate() {
    const textToDownload = currentTemplateTab === 'pdf' ? PDF_QUESTION_GENERATOR : REVISION_QUESTIONS_PROMPT;
    const filename = currentTemplateTab === 'pdf' ? "pdf-question-generator-prompt.txt" : "revision-questions-prompt.txt";
    const blob = new Blob([textToDownload], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("✓ Prompt downloaded!");
  }

  function showToast(msg) {
    if (!DOM.toastMsg) return;
    DOM.toastText.textContent = msg;
    DOM.toastMsg.classList.add('show');
    setTimeout(() => {
      DOM.toastMsg.classList.remove('show');
    }, 2500);
  }

  // ==========================================================================
  // MODE SWITCHING (TEST MODE vs PRACTICE MODE)
  // ==========================================================================

  function requestModeSwitch(targetMode) {
    if (state.mode === targetMode) return;

    // Check if test is untouched (0 answers)
    const answeredCount = Object.keys(state.answers).length;
    if (answeredCount === 0) {
      state.mode = targetMode;
      saveStateToStorage();
      renderCurrentQuestion();
      showToast(`Switched to ${targetMode === 'practice' ? 'Practice Mode' : 'Test Mode'}`);
      return;
    }

    // Active test in progress: require restart confirmation
    pendingSwitchMode = targetMode;
    if (DOM.switchModePromptText) {
      DOM.switchModePromptText.textContent = `Switching to ${targetMode === 'practice' ? 'Practice Mode' : 'Test Mode'} will reset all your current answers and restart the test session. Are you sure you want to proceed?`;
    }
    DOM.switchModeModal.classList.add('active');
  }

  function confirmModeSwitch() {
    if (!pendingSwitchMode) return;
    const targetMode = pendingSwitchMode;
    pendingSwitchMode = null;
    DOM.switchModeModal.classList.remove('active');

    loadNewTest({
      testTitle: state.testTitle,
      durationMinutes: state.durationMinutes,
      questions: state.questions
    }, targetMode);

    showToast(`Restarted in ${targetMode === 'practice' ? 'Practice Mode' : 'Test Mode'}`);
  }

  function cancelModeSwitch() {
    pendingSwitchMode = null;
    DOM.switchModeModal.classList.remove('active');
  }

  // ==========================================================================
  // SIDEBAR & MODAL EVENT CONTROLS
  // ==========================================================================

  function toggleSidebar() {
    DOM.paletteSidebar.classList.toggle('open');
    DOM.sidebarBackdrop.classList.toggle('active');
  }

  function closeSidebar() {
    DOM.paletteSidebar.classList.remove('open');
    DOM.sidebarBackdrop.classList.remove('active');
  }

  function toggleNotesDrawer() {
    DOM.notesDrawer.classList.toggle('hidden');
    if (!DOM.notesDrawer.classList.contains('hidden')) {
      DOM.questionNoteInput.focus();
    }
  }

  // ==========================================================================
  // KEYBOARD NAVIGATION & LISTENERS
  // ==========================================================================

  function setupEventListeners() {
    // Mode Switcher Controls
    if (DOM.btnModeTest) DOM.btnModeTest.addEventListener('click', () => requestModeSwitch('test'));
    if (DOM.btnModePractice) DOM.btnModePractice.addEventListener('click', () => requestModeSwitch('practice'));

    // Mode Switch Modal
    if (DOM.btnCloseSwitchModeModal) DOM.btnCloseSwitchModeModal.addEventListener('click', cancelModeSwitch);
    if (DOM.btnCancelSwitchMode) DOM.btnCancelSwitchMode.addEventListener('click', cancelModeSwitch);
    if (DOM.btnConfirmSwitchMode) DOM.btnConfirmSwitchMode.addEventListener('click', confirmModeSwitch);

    // Navigation (Bottom toolbar)
    if (DOM.btnPrevQuestion) DOM.btnPrevQuestion.addEventListener('click', () => navigateQuestion(state.currentIndex - 1));
    if (DOM.btnNextQuestion) DOM.btnNextQuestion.addEventListener('click', () => navigateQuestion(state.currentIndex + 1));
    if (DOM.btnClearResponse) DOM.btnClearResponse.addEventListener('click', clearCurrentAnswer);
    if (DOM.btnOpenSubmitModal) DOM.btnOpenSubmitModal.addEventListener('click', openSubmitConfirmationModal);

    // Pause Controls
    if (DOM.btnTogglePause) DOM.btnTogglePause.addEventListener('click', togglePause);
    if (DOM.btnResumeTestFromOverlay) DOM.btnResumeTestFromOverlay.addEventListener('click', resumeTest);

    DOM.btnMarkReview.addEventListener('click', toggleMarkForReview);
    DOM.btnToggleNotes.addEventListener('click', toggleNotesDrawer);

    // Notes live auto-save
    DOM.questionNoteInput.addEventListener('input', (e) => {
      const currentQ = state.questions[state.currentIndex];
      if (currentQ) {
        state.notes[currentQ.id] = e.target.value;
        DOM.notesSaveStatus.textContent = "Saved";
        if (e.target.value.trim().length > 0) {
          DOM.btnToggleNotes.classList.add('active-notes');
        } else {
          DOM.btnToggleNotes.classList.remove('active-notes');
        }
        updatePaletteActiveState();
        saveStateToStorage();
      }
    });

    // Sidebar
    if (DOM.btnToggleSidebar) DOM.btnToggleSidebar.addEventListener('click', toggleSidebar);
    if (DOM.btnCloseSidebar) DOM.btnCloseSidebar.addEventListener('click', closeSidebar);
    if (DOM.sidebarBackdrop) DOM.sidebarBackdrop.addEventListener('click', closeSidebar);

    // Prompt Header Button
    if (DOM.btnOpenPromptHeader) DOM.btnOpenPromptHeader.addEventListener('click', openTemplateModal);

    // Modals
    if (DOM.btnCloseSubmitModal) DOM.btnCloseSubmitModal.addEventListener('click', closeSubmitModal);
    if (DOM.btnCancelSubmit) DOM.btnCancelSubmit.addEventListener('click', closeSubmitModal);
    if (DOM.btnConfirmSubmit) DOM.btnConfirmSubmit.addEventListener('click', finalizeSubmission);

    // Resume Banner
    if (DOM.btnResumeSaved) DOM.btnResumeSaved.addEventListener('click', resumeSavedTest);
    if (DOM.btnDiscardSaved) DOM.btnDiscardSaved.addEventListener('click', () => {
      clearStoredState();
      DOM.resumeBanner.classList.add('hidden');
      loadNewTest(DEFAULT_QUESTIONS_DATA);
    });

    // JSON upload
    if (DOM.btnUploadJson) DOM.btnUploadJson.addEventListener('click', openJsonModal);
    if (DOM.btnCloseJsonModal) DOM.btnCloseJsonModal.addEventListener('click', closeJsonModal);
    if (DOM.btnCancelJson) DOM.btnCancelJson.addEventListener('click', closeJsonModal);
    if (DOM.btnApplyJson) DOM.btnApplyJson.addEventListener('click', applyPastedJson);

    if (DOM.jsonDropzone) DOM.jsonDropzone.addEventListener('click', () => DOM.jsonFileInput && DOM.jsonFileInput.click());
    if (DOM.jsonFileInput) DOM.jsonFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleJsonFileSelect(e.target.files[0]);
      }
    });

    if (DOM.jsonDropzone) {
      DOM.jsonDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        DOM.jsonDropzone.classList.add('dragover');
      });
      DOM.jsonDropzone.addEventListener('dragleave', () => {
        DOM.jsonDropzone.classList.remove('dragover');
      });
      DOM.jsonDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        DOM.jsonDropzone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleJsonFileSelect(e.dataTransfer.files[0]);
        }
      });
    }

    // Results screen controls
    const handleRetake = () => {
      loadNewTest({
        testTitle: state.testTitle,
        durationMinutes: state.durationMinutes,
        questions: state.questions
      }, state.mode);
    };

    if (DOM.btnRetakeTestTop) DOM.btnRetakeTestTop.addEventListener('click', handleRetake);
    if (DOM.btnExportReportTop) DOM.btnExportReportTop.addEventListener('click', exportJsonReport);
    if (DOM.btnExportMarkedTop) DOM.btnExportMarkedTop.addEventListener('click', exportMarkedQuestionsJson);

    // AI Prompt Modal Controls
    if (DOM.btnCloseTemplateModal) DOM.btnCloseTemplateModal.addEventListener('click', closeTemplateModal);
    if (DOM.tabPromptView) DOM.tabPromptView.addEventListener('click', () => switchTemplateTab('pdf'));
    if (DOM.tabJsonView) DOM.tabJsonView.addEventListener('click', () => switchTemplateTab('revision'));
    if (DOM.btnCopyTemplate) DOM.btnCopyTemplate.addEventListener('click', copyTemplate);
    if (DOM.btnDownloadTemplate) DOM.btnDownloadTemplate.addEventListener('click', downloadTemplate);

    // Filter tabs
    DOM.filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        DOM.filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.reviewFilter = tab.dataset.filter;
        const res = calculateResults();
        renderReviewList(res.questionResults, state.reviewFilter);
      });
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Ignore if user is currently typing in an input/textarea
      const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (tag === 'textarea' || tag === 'input') {
        if (e.key === 'Escape') {
          document.activeElement.blur();
        }
        return;
      }

      if (e.key === 'Escape') {
        closeSubmitModal();
        closeJsonModal();
        closeTemplateModal();
        cancelModeSwitch();
        closeSidebar();
        return;
      }

      if (state.isSubmitted) return;

      if (e.key.toLowerCase() === 'p') {
        togglePause();
        return;
      }

      if (state.isPaused) return;

      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'k') {
        navigateQuestion(state.currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'j') {
        navigateQuestion(state.currentIndex - 1);
      } else if (e.key.toLowerCase() === 'm') {
        toggleMarkForReview();
      } else if (e.key.toLowerCase() === 'n') {
        toggleNotesDrawer();
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const q = state.questions[state.currentIndex];
        if (q) {
          const keys = Object.keys(q.options);
          const optKey = keys[parseInt(e.key, 10) - 1];
          if (optKey) selectAnswer(q.id, optKey);
        }
      } else if (['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
        const q = state.questions[state.currentIndex];
        if (q) {
          const optKey = e.key.toUpperCase();
          if (q.options[optKey] !== undefined) {
            selectAnswer(q.id, optKey);
          }
        }
      }
    });

    // Refresh the inactivity window only for real user interactions, never timer autosaves.
    ['pointerdown', 'keydown', 'input', 'change'].forEach(eventName => {
      document.addEventListener(eventName, markUserActivity, true);
    });
  }

  // --- Bootstrap on DOM Ready ---
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
