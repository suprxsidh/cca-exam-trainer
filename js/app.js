/**
 * CCA Exam Trainer - Main Application
 * A local web application to help train for the Claude Certified Architect exam
 * With dark-first theme, course resources, and full progress tracking
 */

// Course definitions for Resources tab
const COURSES = [
  { id: 'claude-101', name: 'Claude 101', url: 'https://anthropic.skilljar.com/claude-101' },
  { id: 'ai-fluency', name: 'AI Fluency: Framework & Foundations', url: 'https://anthropic.skilljar.com/ai-fluency-framework-foundations' },
  { id: 'building-applications', name: 'Building with the Claude API', url: 'https://anthropic.skilljar.com/building-applications-claude-api' },
  { id: 'claude-code', name: 'Claude Code in Action', url: 'https://anthropic.skilljar.com/claude-code-in-action' },
  { id: 'mcp-intro', name: 'Introduction to Model Context Protocol', url: 'https://anthropic.skilljar.com/introduction-mcp' }
];

// Domain to course mapping for recommendations
const DOMAIN_COURSE_MAP = {
  1: 'claude-101',
  2: 'building-applications',
  3: 'mcp-intro',
  4: 'ai-fluency',
  5: 'claude-code'
};

// Application State
const AppState = {
  currentView: 'dashboard',
  questions: [],
  currentQuestionIndex: 0,
  selectedAnswers: {},
  quizMode: null, // 'practice', 'exam', 'domain'
  selectedDomains: [],
  timeRemaining: null,
  timerInterval: null,
  isAnswered: false,
  quizStartTime: null,
  domainWeights: {
    1: 27,
    2: 18,
    3: 20,
    4: 20,
    5: 15
  },
  courseProgress: {},
  weakDomains: []
};

// DOM Elements
const DOM = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  cacheDOMElements();
  loadTheme();
  loadQuestions();
  loadCourseProgress();
  setupEventListeners();
  renderDashboard();
});

// Cache frequently used DOM elements
function cacheDOMElements() {
  DOM.mainContent = document.getElementById('main-content');
  DOM.navTabs = document.querySelectorAll('.nav-tab');
  DOM.themeToggle = document.getElementById('theme-toggle');
}

// Load questions - embedded directly to work without HTTP server (file:// protocol)
async function loadQuestions() {
  try {
    // Try fetch first (works with HTTP server)
    try {
      const response = await fetch('./data/questions.json');
      if (response.ok) {
        const data = await response.json();
        initQuestions(data);
        return;
      }
    } catch (e) {
      // fetch failed, try embedded data
    }
    
    // Fallback: load embedded data
    const data = QUESTIONS_DATA;
    initQuestions(data);
  } catch (error) {
    console.error('Failed to load questions:', error);
    showError('Failed to load questions. Please refresh the page.');
  }
}

function initQuestions(data) {
  AppState.questions = data.domains.flatMap(d => d.questions);
  AppState.flashcards = data.flashcards;
  AppState.cheatsheet = data.cheatsheet;
  AppState.allDomains = data.domains;
  loadProgress();
}

// Theme Management - Dark First
function loadTheme() {
  const savedTheme = localStorage.getItem('cca-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('cca-theme', newTheme);
  updateThemeIcon(newTheme);
  renderCurrentView();
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('.theme-toggle');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

function renderCurrentView() {
  switchView(AppState.currentView);
}

// Event Listeners
function setupEventListeners() {
  // Navigation tabs
  DOM.navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const view = tab.dataset.view;
      switchView(view);
    });
  });

  // Theme toggle - direct listener as backup
  if (DOM.themeToggle) {
    DOM.themeToggle.addEventListener('click', () => toggleTheme());
  }
  
  // Also catch via document for dynamically created elements
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('theme-toggle')) {
      toggleTheme();
    }
  });
}

// View Management
function switchView(view) {
  AppState.currentView = view;
  
  // Update nav tabs
  DOM.navTabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.view === view);
  });
  
  // Render appropriate view
  switch(view) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'practice':
      renderPracticeSetup();
      break;
    case 'exam':
      renderExamSetup();
      break;
    case 'domains':
      renderDomainSelection();
      break;
    case 'flashcards':
      renderFlashcards();
      break;
    case 'cheatsheet':
      renderCheatsheet();
      break;
    case 'resources':
      renderResources();
      break;
    case 'results':
      renderResults();
      break;
  }
}

// ========== COURSE PROGRESS MANAGEMENT ==========

function getCourseProgress() {
  const saved = localStorage.getItem('cca-course-progress');
  if (saved) {
    return JSON.parse(saved);
  }
  return {};
}

function saveCourseProgress(progress) {
  localStorage.setItem('cca-course-progress', JSON.stringify(progress));
}

function loadCourseProgress() {
  AppState.courseProgress = getCourseProgress();
}

function updateCourseStatus(courseId, status) {
  const progress = getCourseProgress();
  if (!progress[courseId]) {
    progress[courseId] = { status: 'not_started', notes: '' };
  }
  progress[courseId].status = status;
  saveCourseProgress(progress);
  AppState.courseProgress = progress;
  renderCurrentView();
}

function saveCourseNotes(courseId, notes) {
  const progress = getCourseProgress();
  if (!progress[courseId]) {
    progress[courseId] = { status: 'not_started', notes: '' };
  }
  progress[courseId].notes = notes;
  saveCourseProgress(progress);
  AppState.courseProgress = progress;
}

// ========== DASHBOARD ==========

function renderDashboard() {
  const progress = getProgress();
  const courseProgress = getCourseProgress();
  
  const completedCourses = Object.values(courseProgress).filter(p => p.status === 'completed').length;
  const totalCourses = COURSES.length;
  const coursePercent = Math.round((completedCourses / totalCourses) * 100);
  const inProgressCourses = Object.values(courseProgress).filter(p => p.status === 'in_progress').length;
  
  const html = `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">CCA Exam Trainer</h2>
        <button class="theme-toggle" onclick="toggleTheme()">${document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙'}</button>
      </div>
      <p class="mb-3" style="color: var(--text-secondary);">Master the Claude Certified Architect exam with practice questions, flashcards, and targeted study.</p>
      
      <div class="dashboard-split">
        <div class="dashboard-section">
          <h3 class="section-title">📝 Quiz Progress</h3>
          <div class="dashboard-grid">
            <div class="stat-card">
              <h3>Total Questions</h3>
              <div class="stat-value">${AppState.questions.length}</div>
              <div class="stat-detail">Across all 5 domains</div>
            </div>
            
            <div class="stat-card">
              <h3>Questions Attempted</h3>
              <div class="stat-value">${progress.totalAttempts}</div>
              <div class="stat-detail">${progress.totalAttempts > 0 ? `Accuracy: ${Math.round((progress.correct / progress.totalAttempts) * 100)}%` : 'Start practicing!'}</div>
            </div>
            
            <div class="stat-card">
              <h3>Best Exam Score</h3>
              <div class="stat-value">${progress.bestScore || '--'}</div>
              <div class="stat-detail">Passing: 720/1000</div>
            </div>
            
            <div class="stat-card">
              <h3>Study Progress</h3>
              <div class="stat-value">${progress.domainProgress ? Math.round(Object.values(progress.domainProgress).reduce((a,b)=>a+b,0)/5) : 0}%</div>
              <div class="stat-detail">Average across domains</div>
            </div>
          </div>
        </div>
        
        <div class="dashboard-section">
          <h3 class="section-title">📚 Course Progress</h3>
          <div class="dashboard-grid">
            <div class="stat-card">
              <h3>Courses Completed</h3>
              <div class="stat-value">${completedCourses}/${totalCourses}</div>
              <div class="stat-detail">${coursePercent}% completion</div>
            </div>
            
            <div class="stat-card">
              <h3>In Progress</h3>
              <div class="stat-value">${inProgressCourses}</div>
              <div class="stat-detail">Courses being studied</div>
            </div>
          </div>
          
          <div class="course-progress-list mt-3">
            ${COURSES.map(course => {
              const cp = courseProgress[course.id];
              const status = cp?.status || 'not_started';
              return `
                <div class="course-progress-item">
                  <span class="course-name">${course.name}</span>
                  <span class="course-badge ${status.replace('_', '-')}">${status.replace('_', ' ')}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
    
    ${renderWeakAreasWithRecommendations(progress)}
    
    <div class="card mt-3">
      <h3 class="card-title mb-2">Quick Actions</h3>
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <button class="btn btn-primary" onclick="switchView('practice')">🎯 Practice Quiz</button>
        <button class="btn btn-primary" onclick="switchView('exam')">⏱️ Timed Exam</button>
        <button class="btn btn-secondary" onclick="switchView('domains')">📚 Domain Study</button>
        <button class="btn btn-secondary" onclick="switchView('flashcards')">🃏 Flashcards</button>
        <button class="btn btn-secondary" onclick="switchView('resources')">📚 Resources</button>
      </div>
    </div>
    
    <div class="card mt-3">
      <h3 class="card-title mb-2">Exam Information</h3>
      <div class="stats-grid">
        <div class="stat-item">
          <div class="value">60</div>
          <div class="label">Questions</div>
        </div>
        <div class="stat-item">
          <div class="value">120</div>
          <div class="label">Minutes</div>
        </div>
        <div class="stat-item">
          <div class="value">720</div>
          <div class="label">Passing Score</div>
        </div>
        <div class="stat-item">
          <div class="value">6</div>
          <div class="label">Scenarios</div>
        </div>
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

function renderWeakAreasWithRecommendations(progress) {
  if (!progress.domainScores || Object.keys(progress.domainScores).length === 0) {
    return '';
  }
  
  const domainMap = {};
  if (AppState.allDomains) {
    AppState.allDomains.forEach(d => {
      domainMap[d.id] = d.name;
    });
  }
  
  // Find weak domains (>50% missed = <50% accuracy)
  const weakAreas = Object.entries(progress.domainScores)
    .filter(([_, data]) => data.attempts > 0 && data.accuracy < 50)
    .sort((a, b) => a[1].accuracy - b[1].accuracy)
    .slice(0, 3);
  
  if (weakAreas.length === 0) return '';
  
  return `
    <div class="card mt-3 weak-alert">
      <h3 class="card-title mb-2">⚠️ Weak Domain Alerts</h3>
      <p class="mb-2" style="color: var(--text-secondary); font-size: 0.9rem;">You've missed more than 50% in these domains. Consider reviewing the recommended courses:</p>
      <div class="weak-areas">
        ${weakAreas.map(([domainId, data]) => {
          const courseId = DOMAIN_COURSE_MAP[domainId];
          const recommendedCourse = COURSES.find(c => c.id === courseId);
          return `
            <div class="weak-area-item">
              <div>
                <span class="weak-area-name">${domainMap[domainId] || 'Domain ' + domainId}</span>
                <span class="weak-area-score">${Math.round(data.accuracy)}% (${data.correct}/${data.attempts})</span>
              </div>
              ${recommendedCourse ? `
                <a href="${recommendedCourse.url}" target="_blank" class="btn btn-sm btn-secondary">
                  Study ${recommendedCourse.name.split(':')[0]} →
                </a>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// ========== RESOURCES TAB ==========

function renderResources() {
  const courses = COURSES;
  const progress = getCourseProgress();
  
  const html = `
    <div class="card">
      <h2 class="card-title mb-2">Study Resources</h2>
      <p class="mb-3" style="color: var(--text-secondary);">Free courses from Anthropic Academy to help you pass the CCA exam.</p>
      
      <div class="resources-grid">
        ${courses.map(course => renderCourseCard(course, progress[course.id])).join('')}
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

function renderCourseCard(course, progress) {
  const status = progress?.status || 'not_started';
  const notes = progress?.notes || '';
  const statusClass = status.replace('_', '-');
  const statusLabels = {
    'not_started': 'Not Started',
    'in_progress': 'In Progress',
    'completed': 'Completed'
  };
  
  return `
    <div class="resource-card">
      <div class="resource-header">
        <h3 class="resource-name">${course.name}</h3>
        <span class="resource-status ${statusClass}">${statusLabels[status]}</span>
      </div>
      <div class="resource-actions">
        <a href="${course.url}" target="_blank" class="btn btn-sm btn-outline">
          Open Course ↗
        </a>
        <select class="status-select" onchange="updateCourseStatus('${course.id}', this.value)">
          <option value="not_started" ${status === 'not_started' ? 'selected' : ''}>Not Started</option>
          <option value="in_progress" ${status === 'in_progress' ? 'selected' : ''}>In Progress</option>
          <option value="completed" ${status === 'completed' ? 'selected' : ''}>Completed</option>
        </select>
      </div>
      <textarea 
        class="resource-notes" 
        placeholder="Add your notes here..."
        onchange="saveCourseNotes('${course.id}', this.value)"
      >${notes}</textarea>
    </div>
  `;
}

// Practice Quiz Setup
function renderPracticeSetup() {
  const html = `
    <div class="card">
      <h2 class="card-title mb-2">Practice Quiz Setup</h2>
      <p class="mb-3" style="color: var(--text-secondary);">Configure your practice session. Questions will be selected from all domains.</p>
      
      <div class="setup-form">
        <div class="form-group">
          <label>Number of Questions</label>
          <select id="practice-count">
            <option value="10">10 Questions</option>
            <option value="20" selected>20 Questions</option>
            <option value="30">30 Questions</option>
            <option value="50">50 Questions</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Show Explanations</label>
          <select id="practice-explanations">
            <option value="immediate" selected>After each answer</option>
            <option value="end">At the end</option>
            <option value="never">Never</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Timer</label>
          <select id="practice-timer">
            <option value="none" selected>No timer</option>
            <option value="10">10 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">60 minutes</option>
          </select>
        </div>
        
        <button class="btn btn-primary btn-lg" onclick="startPractice()">Start Practice Quiz</button>
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

// Exam Setup
function renderExamSetup() {
  const html = `
    <div class="card">
      <h2 class="card-title mb-2">Timed Exam Simulation</h2>
      <p class="mb-3" style="color: var(--text-secondary);">Simulate the real exam: 60 questions, 120 minutes, domain-weighted selection.</p>
      
      <div class="setup-form">
        <div class="form-group">
          <label>Number of Questions</label>
          <select id="exam-count">
            <option value="30">30 Questions (30 min)</option>
            <option value="60" selected>60 Questions (120 min)</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Time Limit</label>
          <select id="exam-time">
            <option value="60">60 minutes</option>
            <option value="120" selected>120 minutes</option>
          </select>
        </div>
        
        <button class="btn btn-primary btn-lg" onclick="startExam()">Start Exam Simulation</button>
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

// Domain Selection
function renderDomainSelection() {
  const html = `
    <div class="card">
      <h2 class="card-title mb-2">Select Domains to Study</h2>
      <p class="mb-3" style="color: var(--text-secondary);">Choose specific domains for focused study. Questions will be weighted by exam distribution.</p>
      
      <div class="domain-grid mb-3" id="domain-grid">
        ${AppState.allDomains.map(domain => `
          <div class="domain-card" data-domain="${domain.id}" onclick="toggleDomain(${domain.id})">
            <div class="domain-name">${domain.name}</div>
            <div class="domain-weight">${domain.weight}% weight</div>
            <div class="mt-1" style="font-size: 0.875rem; color: var(--text-muted);">${domain.questions.length} questions</div>
          </div>
        `).join('')}
      </div>
      
      <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
        <button class="btn btn-primary" onclick="startDomainStudy()">Start Study Session</button>
        <button class="btn btn-secondary" onclick="selectAllDomains()">Select All</button>
        <button class="btn btn-secondary" onclick="clearDomainSelection()">Clear</button>
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

function toggleDomain(domainId) {
  const card = document.querySelector(`[data-domain="${domainId}"]`);
  const index = AppState.selectedDomains.indexOf(domainId);
  
  if (index > -1) {
    AppState.selectedDomains.splice(index, 1);
    card.classList.remove('selected');
  } else {
    AppState.selectedDomains.push(domainId);
    card.classList.add('selected');
  }
}

function selectAllDomains() {
  AppState.selectedDomains = AppState.allDomains.map(d => d.id);
  document.querySelectorAll('.domain-card').forEach(card => {
    card.classList.add('selected');
  });
}

function clearDomainSelection() {
  AppState.selectedDomains = [];
  document.querySelectorAll('.domain-card').forEach(card => {
    card.classList.remove('selected');
  });
}

// Quiz Logic
function selectQuestions(count, domainIds = null, weighted = false) {
  let availableQuestions = [...AppState.questions];
  
  if (domainIds && domainIds.length > 0) {
    availableQuestions = availableQuestions.filter(q => domainIds.includes(q.domain));
  }
  
  if (weighted) {
    // Domain-weighted selection based on exam weights
    const targetPerDomain = {};
    const totalWeight = domainIds ? 
      domainIds.reduce((sum, id) => sum + AppState.domainWeights[id], 0) : 
      100;
    
    domainIds = domainIds || Object.keys(AppState.domainWeights).map(Number);
    
    domainIds.forEach(domainId => {
      const weight = AppState.domainWeights[domainId];
      targetPerDomain[domainId] = Math.round((weight / totalWeight) * count);
    });
    
    // Adjust for rounding
    let remaining = count - Object.values(targetPerDomain).reduce((a, b) => a + b, 0);
    while (remaining > 0) {
      const domainId = domainIds[remaining % domainIds.length];
      targetPerDomain[domainId]++;
      remaining--;
    }
    
    const selected = [];
    Object.entries(targetPerDomain).forEach(([domainId, num]) => {
      const domainQuestions = availableQuestions.filter(q => q.domain === parseInt(domainId));
      const shuffled = shuffleArray([...domainQuestions]);
      selected.push(...shuffled.slice(0, num));
    });
    
    return shuffleArray(selected);
  }
  
  // Random selection
  return shuffleArray(availableQuestions).slice(0, Math.min(count, availableQuestions.length));
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startPractice() {
  const count = parseInt(document.getElementById('practice-count').value);
  const showExplanations = document.getElementById('practice-explanations').value;
  const timer = document.getElementById('practice-timer').value;
  
  AppState.quizMode = 'practice';
  AppState.selectedQuestions = selectQuestions(count, null, false);
  AppState.currentQuestionIndex = 0;
  AppState.selectedAnswers = {};
  AppState.showExplanations = showExplanations;
  AppState.isAnswered = false;
  
  if (timer !== 'none') {
    startTimer(parseInt(timer) * 60);
  }
  
  renderQuiz();
}

function startExam() {
  const count = parseInt(document.getElementById('exam-count').value);
  const time = parseInt(document.getElementById('exam-time').value);
  
  AppState.quizMode = 'exam';
  AppState.selectedQuestions = selectQuestions(count, null, true);
  AppState.currentQuestionIndex = 0;
  AppState.selectedAnswers = {};
  AppState.showExplanations = 'end';
  AppState.isAnswered = false;
  AppState.quizStartTime = Date.now();
  
  startTimer(time * 60);
  
  renderQuiz();
}

function startDomainStudy() {
  if (AppState.selectedDomains.length === 0) {
    alert('Please select at least one domain');
    return;
  }
  
  const count = 20;
  
  AppState.quizMode = 'domain';
  AppState.selectedQuestions = selectQuestions(count, AppState.selectedDomains, true);
  AppState.currentQuestionIndex = 0;
  AppState.selectedAnswers = {};
  AppState.showExplanations = 'immediate';
  AppState.isAnswered = false;
  
  renderQuiz();
}

// Timer
function startTimer(seconds) {
  AppState.timeRemaining = seconds;
  
  if (AppState.timerInterval) {
    clearInterval(AppState.timerInterval);
  }
  
  AppState.timerInterval = setInterval(() => {
    AppState.timeRemaining--;
    
    if (AppState.timeRemaining <= 0) {
      clearInterval(AppState.timerInterval);
      finishQuiz();
    }
    
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const timerEl = document.getElementById('quiz-timer');
  if (!timerEl) return;
  
  const minutes = Math.floor(AppState.timeRemaining / 60);
  const seconds = AppState.timeRemaining % 60;
  timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  
  timerEl.classList.remove('warning', 'danger');
  if (AppState.timeRemaining < 300) {
    timerEl.classList.add('danger');
  } else if (AppState.timeRemaining < 600) {
    timerEl.classList.add('warning');
  }
}

// Quiz Rendering
function renderQuiz() {
  const question = AppState.selectedQuestions[AppState.currentQuestionIndex];
  const total = AppState.selectedQuestions.length;
  const domain = AppState.allDomains.find(d => d.id === question.domain);
  
  const html = `
    <div class="quiz-container">
      <div class="quiz-header">
        <div class="quiz-progress">
          <span>Question ${AppState.currentQuestionIndex + 1} of ${total}</span>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${((AppState.currentQuestionIndex + 1) / total) * 100}%"></div>
          </div>
        </div>
        ${AppState.timeRemaining !== null ? `
          <div class="quiz-timer" id="quiz-timer">
            ${Math.floor(AppState.timeRemaining / 60)}:${(AppState.timeRemaining % 60).toString().padStart(2, '0')}
          </div>
        ` : ''}
      </div>
      
      <div class="question-card">
        <span class="question-domain">${domain.name}</span>
        
        <div class="scenario-box">
          <h4>Scenario</h4>
          <p>${question.scenario}</p>
        </div>
        
        <p class="question-text">${question.question}</p>
        
        <div class="options-list">
          ${question.options.map((option, idx) => {
            const letters = ['A', 'B', 'C', 'D'];
            let className = 'option-btn';
            
            if (AppState.isAnswered) {
              if (idx === question.correct) {
                className += ' correct';
              } else if (idx === AppState.selectedAnswers[AppState.currentQuestionIndex]) {
                className += ' incorrect';
              }
            } else if (AppState.selectedAnswers[AppState.currentQuestionIndex] === idx) {
              className += ' selected';
            }
            
            return `
              <button class="${className}" onclick="selectAnswer(${idx})">
                <span class="option-letter">${letters[idx]}</span>
                <span class="option-text">${option}</span>
              </button>
            `;
          }).join('')}
        </div>
        
        ${AppState.isAnswered && (AppState.showExplanations === 'immediate') ? `
          <div class="explanation-box">
            <div class="explanation-title">Explanation</div>
            <div class="explanation-text">${question.explanation}</div>
          </div>
        ` : ''}
      </div>
      
      <div class="quiz-actions">
        <button class="btn btn-secondary" onclick="prevQuestion()" ${AppState.currentQuestionIndex === 0 ? 'disabled' : ''}>
          ← Previous
        </button>
        
        ${AppState.isAnswered ? `
          ${AppState.currentQuestionIndex < total - 1 ? `
            <button class="btn btn-primary" onclick="nextQuestion()">Next →</button>
          ` : `
            <button class="btn btn-primary" onclick="finishQuiz()">Finish Quiz</button>
          `}
        ` : `
          <button class="btn btn-primary" onclick="submitAnswer()" ${AppState.selectedAnswers[AppState.currentQuestionIndex] === undefined ? 'disabled' : ''}>
            Submit Answer
          </button>
        `}
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
  updateTimerDisplay();
}

function selectAnswer(idx) {
  if (AppState.isAnswered) return;
  
  AppState.selectedAnswers[AppState.currentQuestionIndex] = idx;
  renderQuiz();
}

function submitAnswer() {
  if (AppState.selectedAnswers[AppState.currentQuestionIndex] === undefined) return;
  
  AppState.isAnswered = true;
  
  // Save progress
  const question = AppState.selectedQuestions[AppState.currentQuestionIndex];
  const isCorrect = AppState.selectedAnswers[AppState.currentQuestionIndex] === question.correct;
  saveAnswer(question.domain, isCorrect);
  
  renderQuiz();
}

function nextQuestion() {
  if (AppState.currentQuestionIndex < AppState.selectedQuestions.length - 1) {
    AppState.currentQuestionIndex++;
    AppState.isAnswered = false;
    renderQuiz();
  }
}

function prevQuestion() {
  if (AppState.currentQuestionIndex > 0) {
    AppState.currentQuestionIndex--;
    AppState.isAnswered = AppState.selectedAnswers[AppState.currentQuestionIndex] !== undefined;
    renderQuiz();
  }
}

function finishQuiz() {
  if (AppState.timerInterval) {
    clearInterval(AppState.timerInterval);
  }
  
  // Calculate results
  let correct = 0;
  const domainScores = {};
  
  AppState.selectedQuestions.forEach((question, idx) => {
    const selected = AppState.selectedAnswers[idx];
    if (selected === question.correct) {
      correct++;
    }
    
    if (!domainScores[question.domain]) {
      domainScores[question.domain] = { correct: 0, total: 0 };
    }
    domainScores[question.domain].total++;
    if (selected === question.correct) {
      domainScores[question.domain].correct++;
    }
  });
  
  const total = AppState.selectedQuestions.length;
  const percentage = Math.round((correct / total) * 1000);
  
  // Save exam results
  if (AppState.quizMode === 'exam') {
    const progress = getProgress();
    if (!progress.bestScore || percentage > progress.bestScore) {
      progress.bestScore = percentage;
      saveProgress(progress);
    }
  }
  
  AppState.results = {
    correct,
    total,
    percentage,
    domainScores
  };
  
  // Show explanation for all questions if set to 'end'
  if (AppState.showExplanations === 'end') {
    AppState.isAnswered = true;
    renderResults();
  } else {
    switchView('results');
  }
}

// Results View
function renderResults() {
  const results = AppState.results;
  const passed = results.percentage >= 720;
  
  const domainMap = {};
  if (AppState.allDomains) {
    AppState.allDomains.forEach(d => {
      domainMap[d.id] = d.name;
    });
  }
  
  let html = `
    <div class="results-container">
      <div class="card">
        <h2 class="card-title mb-3">Quiz Complete!</h2>
        
        <div class="results-score">${results.percentage}/1000</div>
        <div class="results-grade ${passed ? 'pass' : 'fail'}">
          ${passed ? '🎉 PASSED' : '📚 Keep Practicing'}
        </div>
        
        <div class="stats-grid mb-3">
          <div class="stat-item">
            <div class="value">${results.correct}</div>
            <div class="label">Correct</div>
          </div>
          <div class="stat-item">
            <div class="value">${results.total - results.correct}</div>
            <div class="label">Incorrect</div>
          </div>
          <div class="stat-item">
            <div class="value">${Math.round((results.correct / results.total) * 100)}%</div>
            <div class="label">Accuracy</div>
          </div>
        </div>
        
        <h3 class="mb-2">Domain Breakdown</h3>
        <div class="results-details">
          ${Object.entries(results.domainScores).map(([domainId, data]) => `
            <div class="result-domain">
              <h4>${domainMap[domainId] || 'Domain ' + domainId}</h4>
              <div class="score" style="color: ${(data.correct / data.total) >= 0.7 ? 'var(--success)' : 'var(--error)'}">
                ${data.correct}/${data.total} (${Math.round((data.correct / data.total) * 100)}%)
              </div>
            </div>
          `).join('')}
        </div>
        
        ${AppState.showExplanations === 'end' ? `
          <div class="mt-3">
            <h3 class="mb-2">Review Answers</h3>
            ${AppState.selectedQuestions.map((q, idx) => `
              <div class="explanation-box mb-2">
                <div class="explanation-title">Q${idx + 1}: ${q.question.substring(0, 80)}...</div>
                <div class="explanation-text">
                  <strong>Your answer:</strong> ${q.options[AppState.selectedAnswers[idx]] || 'Not answered'}<br>
                  <strong>Correct:</strong> ${q.options[q.correct]}<br>
                  <em>${q.explanation}</em>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        
        <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="switchView('dashboard')">Back to Dashboard</button>
          <button class="btn btn-secondary" onclick="startPractice()">Try Again</button>
        </div>
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

// Flashcards View
let currentFlashcard = 0;

function renderFlashcards() {
  const flashcard = AppState.flashcards[currentFlashcard];
  
  const html = `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Flashcards</h2>
        <span>${currentFlashcard + 1} / ${AppState.flashcards.length}</span>
      </div>
      
      <div class="flashcard-container">
        <div class="flashcard" onclick="flipFlashcard()">
          <div class="flashcard-inner">
            <div class="flashcard-front">
              <div class="flashcard-label">Question</div>
              <div class="flashcard-content">${flashcard.front}</div>
            </div>
            <div class="flashcard-back">
              <div class="flashcard-label">Answer</div>
              <div class="flashcard-content">${flashcard.back}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="flashcard-controls">
        <button class="btn btn-secondary" onclick="prevFlashcard()" ${currentFlashcard === 0 ? 'disabled' : ''}>← Previous</button>
        <button class="btn btn-outline" onclick="shuffleFlashcards()">🔀 Shuffle</button>
        <button class="btn btn-secondary" onclick="nextFlashcard()" ${currentFlashcard === AppState.flashcards.length - 1 ? 'disabled' : ''}>Next →</button>
      </div>
      
      <p class="text-center mt-2" style="color: var(--text-muted);">Click card to flip</p>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

function flipFlashcard() {
  document.querySelector('.flashcard').classList.toggle('flipped');
}

function nextFlashcard() {
  if (currentFlashcard < AppState.flashcards.length - 1) {
    currentFlashcard++;
    renderFlashcards();
  }
}

function prevFlashcard() {
  if (currentFlashcard > 0) {
    currentFlashcard--;
    renderFlashcards();
  }
}

function shuffleFlashcards() {
  AppState.flashcards = shuffleArray([...AppState.flashcards]);
  currentFlashcard = 0;
  renderFlashcards();
}

// Cheatsheet View
function renderCheatsheet() {
  const cheatsheet = AppState.cheatsheet;
  
  const html = `
    <div class="card">
      <h2 class="card-title mb-2">CCA Exam Cheatsheet</h2>
      <p class="mb-3" style="color: var(--text-secondary);">Key concepts, anti-patterns, and exam tips for the CCA Foundations exam.</p>
      
      <div class="cheatsheet-section">
        <h3 class="cheatsheet-title">🎯 Key Concepts</h3>
        <div class="cheatsheet-list">
          ${cheatsheet.key_concepts.map(item => `
            <div class="cheatsheet-item">
              <h4>${item.concept}</h4>
              <p>${item.details}</p>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="cheatsheet-section">
        <h3 class="cheatsheet-title">🚫 Anti-Patterns to Avoid</h3>
        <div class="cheatsheet-list">
          ${cheatsheet.anti_patterns.map(item => `
            <div class="cheatsheet-item">
              <p>${item}</p>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="cheatsheet-section">
        <h3 class="cheatsheet-title">📝 Exam Tips</h3>
        <div class="cheatsheet-list">
          ${cheatsheet.exam_tips.map(tip => `
            <div class="cheatsheet-item">
              <p>${tip}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  DOM.mainContent.innerHTML = html;
}

// Progress Management
function getProgress() {
  const saved = localStorage.getItem('cca-progress');
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    totalAttempts: 0,
    correct: 0,
    bestScore: null,
    domainScores: {},
    domainProgress: {}
  };
}

function saveProgress(progress) {
  localStorage.setItem('cca-progress', JSON.stringify(progress));
}

function saveAnswer(domainId, isCorrect) {
  const progress = getProgress();
  
  progress.totalAttempts++;
  if (isCorrect) {
    progress.correct++;
  }
  
  if (!progress.domainScores[domainId]) {
    progress.domainScores[domainId] = { correct: 0, attempts: 0, accuracy: 0 };
  }
  
  progress.domainScores[domainId].attempts++;
  if (isCorrect) {
    progress.domainScores[domainId].correct++;
  }
  progress.domainScores[domainId].accuracy = 
    Math.round((progress.domainScores[domainId].correct / progress.domainScores[domainId].attempts) * 100);
  
  // Calculate progress per domain
  if (AppState.allDomains) {
    AppState.allDomains.forEach(d => {
      const attempted = progress.domainScores[d.id]?.attempts || 0;
      progress.domainProgress[d.id] = Math.min(100, attempted * 10);
    });
  }
  
  saveProgress(progress);
}

function loadProgress() {
  return getProgress();
}

// Utility Functions
function showError(message) {
  alert(message);
}

// Make functions available globally
window.switchView = switchView;
window.toggleTheme = toggleTheme;
window.toggleDomain = toggleDomain;
window.selectAllDomains = selectAllDomains;
window.clearDomainSelection = clearDomainSelection;
window.startPractice = startPractice;
window.startExam = startExam;
window.startDomainStudy = startDomainStudy;
window.selectAnswer = selectAnswer;
window.submitAnswer = submitAnswer;
window.nextQuestion = nextQuestion;
window.prevQuestion = prevQuestion;
window.finishQuiz = finishQuiz;
window.flipFlashcard = flipFlashcard;
window.nextFlashcard = nextFlashcard;
window.prevFlashcard = prevFlashcard;
window.shuffleFlashcards = shuffleFlashcards;
window.updateCourseStatus = updateCourseStatus;
window.saveCourseNotes = saveCourseNotes;
