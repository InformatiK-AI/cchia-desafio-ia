# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CChIA - El Desafío IA is an interactive gamified web application for lead qualification and AI education. It features 7 mini-games that test different AI concepts while collecting lead scoring data.

## Project Structure

```
src/
├── index.html    # All 11 screens (HTML structure)
├── styles.css    # Custom CSS with CChIA brand colors
└── app.js        # Application logic and game mechanics
```

## Running the Project

Open `src/index.html` directly in a browser. No build process required.

The project uses:
- Tailwind CSS via CDN
- Google Fonts (Inter)
- Google Gemini API for content generation and TTS

## Architecture

### Screen Flow
The app has 11 screens navigated via `showScreen(screenId)`:
- Screen 0: Idle/Attraction with ranking display
- Screen 1: Player registration
- Screens 2-3: Games 1-2 (Sector/Pain Point selection)
- Screens 4-8: Games 3-7 (Interactive AI games)
- Screen 9: Personalized solutions roadmap with Gemini AI
- Screen 10: Final CTA with QR, email draft, TTS
- Screen 11: Complete ranking table

### Difficulty System
Three difficulty modes (`easy`, `medium`, `hard`) that modify:
- Timer durations
- Number of items/tickets
- Game flow (which screens to include)

Configuration in `DIFFICULTY_SETTINGS` and `GAME_FLOW` objects.

### State Management
Two main state objects:
- `currentLeadScore`: Player profile, sector, pain points, lead scoring
- `currentGameScore`: Individual game scores (game1-game7) and total

### Lead Scoring System (Hidden)
Four components combined for qualification:
- `LS_Sector` (0-50): Based on selected business sector
- `LS_Dolor` (0-50): Based on selected pain points
- `LS_Alias` (0-40): Based on keywords in player alias
- `LS_Demo` (0-100+): Accumulated game performance

### Game Data Structures
Each game has its own data structure:
- `USE_CASE_MATRIX`: Sector-specific use cases for Game 3
- `GENAI_GAME_DATA`: Tasks and models for Game 4
- `NLP_GAME_DATA`: Customer tickets for Game 5
- `ANOMALY_GAME_DATA`: Image sets for Game 6
- `DATA_CLASSIFIER_GAME_DATA`: Data cards for Game 7

### Gemini API Integration
Three API endpoints used:
- `gemini-2.5-flash-preview-09-2025`: Text generation (ideas, emails)
- `gemini-2.5-flash-preview-tts`: Audio generation

Functions include retry logic with exponential backoff for rate limiting.

## CSS Organization

The `styles.css` file is organized by:
1. CSS variables (CChIA color palette)
2. Global styles (body, app-container, screen)
3. Component styles (buttons, inputs, cards, tables)
4. Game-specific styles (each game has its own section)
5. Animations (plexus, rotation, pulse-green, shake-red)
6. Responsive breakpoints (mobile, tablet, desktop, large screens)

## Key Patterns

### Event Delegation
Game interactions use event delegation on container elements rather than individual item listeners:
```javascript
document.getElementById('genai-game-ui').addEventListener('click', e => {
    const item = e.target.closest('.genai-item');
    if (item) handleGenAIGameClick(item);
});
```

### Screen Setup Pattern
Each game screen has a setup function called before display:
```javascript
const SCREEN_SETUP_MAP = {
    'screen-4': setupImpactGame,
    'screen-5': setupGenAIGame,
    // ...
};
```

### Timer Management
Games with timers use `setInterval` with progress bars that shrink via CSS transitions.

## Known Limitations

- API keys are hardcoded (should use environment variables)
- Ranking data is client-side only (no backend persistence)
- QR code is a placeholder
- Mock backend endpoint for lead submission
