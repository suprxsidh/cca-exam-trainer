# CCA Exam Trainer

A local web application to help prepare for the Claude Certified Architect - Foundations exam.

![CCA Exam Trainer](https://img.shields.io/badge/CCA-Foundations-blue?style=flat-square)

## About

This application provides comprehensive practice and study tools for the Claude Certified Architect exam. It includes practice quizzes, timed exam simulations, flashcards, and a cheatsheet covering all exam domains.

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

### 🔄 Progress Tracking
- Tracks total attempts and accuracy
- Records best exam score
- Identifies weak areas for focused study
- Persisted in localStorage

### 🌓 Dark/Light Theme
- Toggle between dark and light modes
- Preference saved to localStorage

## Quick Start

Simply open `index.html` in any modern web browser. No build process or server required.

```bash
# Open in default browser (macOS)
open index.html

# Or serve locally
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## Key Concepts Covered

- **Agentic Loop**: stop_reason values (tool_use vs end_turn)
- **Hub-and-Spoke Orchestration**: Central coordinator pattern
- **CLAUDE.md Hierarchy**: Project and user configuration
- **tool_choice Options**: auto, any, forced
- **MCP Server Configuration**
- **Tool Design Best Practices**
- **Context Management Patterns**
- **Prompt Engineering Techniques**
- **Batch API**: 50% savings with 24h processing
- **Reliability Patterns**: Retries, circuit breakers, checkpointing

## Project Structure

```
cca-exam-trainer/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Styling with dark/light theme
├── js/
│   └── app.js          # Application logic
├── data/
│   └── questions.json  # Question bank, flashcards, cheatsheet
└── README.md           # This file
```

## Technology Stack

- Pure HTML/CSS/JavaScript
- No build process required
- localStorage for data persistence
- Works in all modern browsers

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
