# CChIA - El Desafío IA - Code Decomposition

## Project Structure

This project has been decomposed into its root components for better organization and maintainability:

```
Infografia/
├── index.html          # Main HTML structure
├── styles.css          # All CSS styling
├── app.js             # JavaScript application logic
└── README.md          # This file
```

## File Descriptions

### 1. index.html
**Purpose**: Contains the complete HTML structure for all 11 screens of the application.

**Key Sections**:
- Screen 0: Idle/Attraction screen with rotating messages and ranking
- Screen 1: Player registration
- Screen 2: Game 1 - Sector selection
- Screen 3: Game 2 - Pain point selection
- Screen 4: Game 3 - Impact prioritizer (drag & drop)
- Screen 5: Game 4 - GenAI connector
- Screen 6: Game 5 - NLP ticket classifier
- Screen 7: Game 6 - Anomaly detector
- Screen 8: Game 7 - Data classifier
- Screen 9: Solutions roadmap with Gemini API integration
- Screen 10: Final CTA with QR, email draft, and TTS features
- Screen 11: Complete ranking table

**External Dependencies**:
- Tailwind CSS (CDN)
- Google Fonts (Inter font family)

---

### 2. styles.css
**Purpose**: Contains all custom CSS styling organized by component and game.

**Key Sections**:

#### Global Styles
- CSS variables for CChIA color palette
- Body and container layouts
- Animated background (plexus effect)

#### Component Styles
- `.btn` - Button styles (primary, secondary, disabled states)
- `.input-field` - Input field styles with focus states
- `.game-card` - Card component with hover and selected states
- `.ranking-table` - Table styling for rankings
- `.loader` - Loading animation
- `.gemini-output-box` - Output container for AI responses

#### Game-Specific Styles
- **Game 3 (Prioritizer)**: Matrix grid, drag zones, draggable items
- **Game 4 (GenAI Connector)**: Connector items, SVG lines
- **Game 5 (NLP)**: Timer bar, ticket cards, animations
- **Game 6 (Anomaly)**: Image grid, anomaly indicators
- **Game 7 (Data Classifier)**: Data cards, status indicators

#### Animations
- `@keyframes plexus` - Background animation
- `@keyframes rotation` - Loader spinning
- `@keyframes pulse-green` - Success feedback
- `@keyframes shake-red` - Error feedback

---

### 3. app.js
**Purpose**: Contains all JavaScript application logic.

**Main Structure**:

#### Global State Management
```javascript
// Player lead score data
const LEAD_SCORE_TEMPLATE = {
    alias, displayName, sector, painPoints,
    scores: { ls_sector, ls_dolor, ls_alias, ls_demo },
    validatedInterests: { security, efficiency, nlp, vision, data },
    impactGameResults: {}
};

// Game scoring
const GAME_SCORE_TEMPLATE = {
    game1, game2, game3, game4, game5, game6, game7, total
};

// Ranking database (simulated)
let rankingData = [...];
```

#### Data Structures

**Solution Matrix**:
- Maps sectors to pain points to specific solutions
- Used in Screen 9 for dynamic solution display

**Game Data**:
- `USE_CASE_MATRIX` - Use cases for Game 3 by sector
- `GENAI_GAME_DATA` - Tasks and models for Game 4
- `NLP_GAME_DATA` - Customer tickets for Game 5
- `ANOMALY_GAME_DATA` - Image sets for Game 6
- `DATA_CLASSIFIER_GAME_DATA` - Data cards for Game 7

#### Core Functions by Screen

**Screen 0 (Idle)**:
- `startIdleSwitcher()` - Alternates between messages and ranking
- `stopIdleSwitcher()` - Stops the alternation
- `updateIdleRanking()` - Updates the top 10 ranking display

**Screen 1 (Registration)**:
- `registerPlayer()` - Validates and stores player alias
- Calculates `LS_Alias` (Lead Score based on alias keywords)

**Screen 2 (Game 1 - Sector)**:
- `selectSector()` - Stores sector and calculates `LS_Sector`

**Screen 3 (Game 2 - Pain Points)**:
- `togglePainPoint()` - Handles selection/deselection (max 3)
- `confirmPainPoints()` - Stores points and calculates `LS_Dolor`

**Screen 4 (Game 3 - Prioritizer)**:
- `setupImpactGame()` - Initializes matrix and use cases
- `addDragDropListeners()` - Sets up drag & drop functionality
- `confirmImpactGame()` - Scores placement and updates `LS_Demo`

**Screen 5 (Game 4 - GenAI)**:
- `setupGenAIGame()` - Populates tasks and models
- `handleGenAIGameClick()` - Manages selection logic
- `connectGenAIItems()` - Validates connections
- `drawSVGLine()` - Draws connection lines
- `showGenAISummary()` - Displays results

**Screen 6 (Game 5 - NLP)**:
- `setupNLPGame()` - Initializes ticket deck
- `nextNLPRound()` - Displays next ticket
- `startNlpTimer()` - Manages 20-second countdown
- `handleNLPClassification()` - Validates classification
- `showNLPSummary()` - Shows final score

**Screen 7 (Game 6 - Anomaly)**:
- `setupAnomalyGame()` - Initializes game rounds
- `nextAnomalyRound()` - Generates image grid
- `startAnomalyTimer()` - 5-second countdown per round
- `handleAnomalyClick()` - Validates selection
- `showAnomalySummary()` - Shows final score

**Screen 8 (Game 7 - Data Classifier)**:
- `setupDataGame()` - Initializes data rounds
- `nextDataRound()` - Generates data grid
- `startDataTimer()` - 8-second countdown
- `handleDataClick()` - Validates good/bad data selection
- `showDataSummary()` - Shows final score

**Screen 9 (Solutions Roadmap)**:
- `showRoadmapScreen()` - Dynamically generates solutions based on sector/pain points
- `generateGeminiIdeas()` - Calls Gemini API for AI project ideas

**Screen 10 (Final CTA)**:
- `showFinalCTAScreen()` - Updates ranking and displays QR
- `generateGeminiEmail()` - Generates email draft via Gemini API
- `copyEmailToClipboard()` - Copies email to clipboard
- `generateGeminiTTS()` - Generates audio summary via Gemini TTS API
- `base64ToArrayBuffer()` - Audio data conversion
- `pcmToWav()` - Converts PCM to WAV format

**Screen 11 (Ranking)**:
- `showRankingScreen()` - Displays complete ranking table

#### Gemini API Integration

**API Endpoints**:
```javascript
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=';
const TTS_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=';
```

**Functions**:
- `fetchWithRetry()` - Handles API calls with exponential backoff
- `generateGeminiIdeas()` - Generates 3 AI project ideas
- `generateGeminiEmail()` - Creates email draft with JSON schema
- `generateGeminiTTS()` - Creates audio summary with TTS

#### Lead Scoring System

**Hidden Lead Score Components**:
- `LS_Sector` (0-50 points): Based on business sector
- `LS_Dolor` (0-50 points): Based on selected pain points
- `LS_Alias` (0-40 points): Based on alias keywords (title indicators)
- `LS_Demo` (0-100+ points): Based on game performance

**Tier System**:
- **Tier 1 Sectors** (50 pts): Minería, Finanzas, Retail, Logística
- **Tier 2 Sectors** (20 pts): Salud, Agronegocios, Manufactura
- **Tier 1 Pain Points** (20 pts each): Optimizar, Reducir Fuga, Riesgo
- **Tier 2 Pain Points** (10 pts each): Predecir Demanda, Automatizar

#### Utility Functions
- `showScreen()` - Navigation between screens
- `goHome()` - Resets game state
- `shuffleArray()` - Array randomization
- `updateTotalGameScore()` - Calculates total game points
- `submitLeadData()` - Sends lead data to backend (simulated)

#### Event Listeners
- `addEventListeners()` - Sets up all click and interaction handlers
- `addDragDropListeners()` - Sets up drag & drop for Game 3

#### Initialization
```javascript
document.addEventListener('DOMContentLoaded', () => {
    updateIdleRanking();
    startIdleSwitcher();
    addEventListeners();
    addDragDropListeners();
});
```

---

## Key Features

### 1. Gamification System
- 7 interactive games testing different AI concepts
- Real-time scoring and feedback
- Competitive ranking system

### 2. Lead Qualification
- Hidden lead scoring system (0-240+ points)
- Behavior-based interest validation
- Sector and pain point tracking

### 3. AI Integration
- Google Gemini API for content generation
- Text generation for project ideas
- JSON-structured email drafts
- Text-to-Speech for audio summaries

### 4. Interactive Elements
- Drag & drop interface (Game 3)
- Click-to-connect matching (Game 4)
- Timed classification challenges (Games 5-7)
- Real-time timers with visual feedback

### 5. Responsive Design
- Tailwind CSS utility classes
- Custom responsive breakpoints
- Mobile-optimized layouts

---

## Data Flow

1. **User Registration** → Stores alias, calculates LS_Alias
2. **Sector Selection** → Stores sector, calculates LS_Sector
3. **Pain Point Selection** → Stores pain points, calculates LS_Dolor
4. **Games 3-7** → Accumulate game scores, validate interests, calculate LS_Demo
5. **Solutions Screen** → Dynamically generates personalized solutions
6. **Final Screen** → Submits complete lead data, displays ranking

---

## API Integration Notes

### Gemini API Usage

**Ideas Generation**:
- Model: gemini-2.5-flash-preview-09-2025
- Input: User's sector and pain points
- Output: 3 Quick-Win AI project ideas

**Email Draft**:
- Model: gemini-2.5-flash-preview-09-2025
- Response Format: JSON (subject, body)
- Input: User profile and game score

**TTS Audio**:
- Model: gemini-2.5-flash-preview-tts
- Voice: "Kore" (professional tone)
- Output Format: PCM audio converted to WAV

**Error Handling**:
- Retry logic with exponential backoff
- Rate limit handling (429 status)
- Graceful degradation on API failures

---

## Performance Considerations

### Optimizations
- Event delegation for dynamic elements
- Single event listener per grid/container
- Minimal DOM manipulation
- CSS transitions instead of JS animations
- Debounced timer updates

### Browser Compatibility
- Modern ES6+ JavaScript
- CSS Grid and Flexbox
- SVG for dynamic graphics
- Web Audio API for TTS playback

---

## Future Enhancements

Potential improvements:
1. Backend integration for persistent data storage
2. Real-time multiplayer features
3. Extended game difficulty levels
4. Advanced analytics dashboard
5. Multi-language support
6. Accessibility improvements (ARIA labels, keyboard navigation)

---

## Development Notes

### Testing Checklist
- [ ] All 11 screens navigate correctly
- [ ] Lead scoring calculates accurately
- [ ] Games provide proper feedback
- [ ] Timers function correctly
- [ ] API calls handle errors gracefully
- [ ] Ranking updates properly
- [ ] Responsive on mobile devices
- [ ] Cross-browser compatibility

### Known Limitations
- API keys should be environment variables (not hardcoded)
- Ranking data is client-side only (no persistence)
- QR code is placeholder (needs real implementation)
- Mock backend endpoint (needs real integration)

---

## License & Credits

**Project**: CChIA - El Desafío IA
**Purpose**: Interactive lead qualification and AI education tool
**Technology Stack**: HTML5, CSS3, JavaScript (ES6+), Tailwind CSS, Google Gemini API
