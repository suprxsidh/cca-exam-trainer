# CCA Exam Trainer

A modern, dark-themed web application to help you prepare for the Claude Certified Architect (CCA) Foundations exam.

![CCA Exam Trainer](https://img.shields.io/badge/CCA-Foundations-purple?style=flat-square)

## About

This application provides comprehensive practice and study tools for the Claude Certified Architect exam. It includes practice quizzes, timed exam simulations, flashcards, study resources with progress tracking, and a cheatsheet covering all exam domains.

## Features

### 🎯 Practice Quiz
- Select number of questions (10, 20, 30, or 50)
- Configurable explanations (immediate, at end, or never)
- Optional timer for practice sessions

### ⏱️ Timed Exam Simulation
- Simulates the real exam format
- 60 questions with 120-minute time limit
- Domain-weighted question selection matching actual exam distribution
- Comprehensive results with domain breakdown

### 📚 Domain Study
- Focus on specific domains to strengthen weak areas
- Questions weighted by exam importance
- Track progress across all 5 domains

### 🃏 Flashcards
- 15 key concept flashcards
- Flip to reveal answers
- Shuffle for randomized review

### 📋 Cheatsheet
- Key concepts summary
- Anti-patterns to avoid
- Exam tips and tricks

### 📚 Study Resources
- Free courses from Anthropic Academy
- Progress tracking (Not Started, In Progress, Completed)
- Personal notes for each course
- Links to 5 curated courses:
  - Claude 101
  - AI Fluency: Framework & Foundations
  - Building with the Claude API
  - Claude Code in Action
  - Introduction to Model Context Protocol

### 📊 Combined Progress Dashboard
- Quiz progress (attempts, accuracy, best score)
- Course completion status
- Weak domain alerts with recommended courses

### 🔄 Full Progress Tracking
- Tracks quiz scores and domain performance
- Records course completion status
- Stores personal notes per course
- Identifies weak domains (>50% missed)
- Provides course recommendations for weak areas
- All data persisted in localStorage

### 🌓 Dark-First Theme
- Dark mode as default with Claude-themed purple/violet colors
- Light mode toggle available
- Smooth animations and transitions
- Works offline (file:// protocol)

## Exam Details

| Attribute | Value |
|-----------|-------|
| Format | 60 multiple choice questions, scenario-based |
| Duration | 120 minutes |
| Passing Score | 720/1000 |
| Questions per Exam | 4 of 6 scenarios randomly selected |

### Exam Domains

| Domain | Weight |
|--------|--------|
| 1. Agentic Architecture & Orchestration | 27% |
| 2. Tool Design & MCP Integration | 18% |
| 3. Claude Code Configuration & Workflows | 20% |
| 4. Prompt Engineering & Structured Output | 20% |
| 5. Context Management & Reliability | 15% |

## Quick Start

Simply open `index.html` in any modern web browser. No build process or server required - works offline!

```bash
# Open in default browser (macOS)
open index.html

# Or serve locally
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## Project Structure

```
cca-exam-trainer/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Dark-first styling with Claude theme
├── js/
│   ├── app.js          # Application logic
│   └── questions.js    # Question bank (embedded)
├── data/
│   └── questions.json  # Question data (fallback)
└── README.md           # This file
```

## Technology Stack

- Pure HTML/CSS/JavaScript
- No external dependencies
- localStorage for data persistence
- Works offline (file:// protocol)
- Dark-first design with Claude-themed purple/violet accents

## Color Scheme

The app uses a Claude-themed color palette:
- Primary: `#8B5CF6` (Violet)
- Secondary: `#6366F1` (Indigo)
- Accent: `#A78BFA` (Light Violet)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- No IE11 support

## License

MIT License - Feel free to use and modify for your studies.

## Contributing

Improvements welcome! Please submit a pull request or open an issue for suggestions.

---

*This is an unofficial study tool. The official exam content is provided by Anthropic.*
