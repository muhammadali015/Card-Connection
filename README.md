# Card Connection

A polished, production-quality 2-player card game built with React, TypeScript, and Framer Motion. This app focuses on meaningful conversations through thoughtfully designed prompts and exceptional UI/UX.

![Card Connection](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-blue) ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-purple)

## Product Overview

**Card Connection** is a conversation card game designed for two players to connect through meaningful dialogue. Players take turns drawing cards with prompts that encourage storytelling, reflection, and shared experiences.

### Key Features

- **Beautiful UI/UX**: Dark gradient theme with glassmorphism effects
- **Smooth Animations**: 3D card flips, fade transitions, and micro-interactions
- **Data-Driven**: 30 curated conversation prompts
- **Type-Safe**: Full TypeScript implementation
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Game Flow

### 1. Welcome Phase
- Enter player names
- Beautiful gradient title and glassmorphic form
- Form validation ensures both names are provided

### 2. Turn Phase
- Clear indication of active player (highlighted badge with glow)
- Visual deck with stacked card effect
- Remaining cards count display
- Only active player can draw

### 3. Card Reveal Phase
- Smooth 3D flip animation reveals the card
- Card prompt displayed prominently
- Response type indicator:
  - **Other Player Responds**: Only the non-active player responds
  - **Both Players Respond**: Both players share their answers
- "Continue" button to proceed

### 4. End Phase
- Celebration animation
- Game statistics (total cards played)
- "Play Again" option to restart

## UI/UX Design Decisions

### Visual Design Philosophy

1. **Dark Theme with Vibrant Accents**
   - Gradient background (slate-900 > purple-900)
   - Purple-to-pink gradients for primary elements
   - Creates a premium, modern aesthetic

2. **Glassmorphism**
   - Translucent panels with backdrop blur
   - Creates depth and layering
   - Enhances visual hierarchy

3. **Animation Strategy**
   - **Card Flip**: 3D rotate animation (0.6s ease-in-out)
   - **Screen Transitions**: Fade and slide effects with AnimatePresence
   - **Micro-interactions**: Hover scale on buttons, pulse on active player
   - **Purpose**: Animations guide attention and provide feedback

4. **Typography**
   - Inter font family for clean, professional appearance
   - Font weights: 300-800 for proper hierarchy
   - Gradient text for headlines

### Component Design Patterns

- **Button**: Primary/secondary variants with gradient backgrounds and hover effects
- **PlayerBadge**: Dynamic styling based on active state, includes pulsing indicator
- **Card**: 3D flip with preserve-3d transform style
- **Deck**: Stacked visual effect showing depth

## Tech Stack

### Core Technologies

- **React 18**: Functional components with hooks
- **TypeScript 5**: Full type safety
- **Vite**: Fast, modern build tool
- **Tailwind CSS 3**: Utility-first styling
- **Framer Motion 11**: Declarative animations

### Architecture Patterns

```
src/
├── components/ui/       # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Deck.tsx
│   └── PlayerBadge.tsx
├── screens/            # Game phase screens
│   ├── WelcomeScreen.tsx
│   ├── TurnScreen.tsx
│   ├── RevealScreen.tsx
│   └── EndScreen.tsx
├── hooks/              # Custom React hooks
│   └── useGameState.ts
├── data/               # Game content
│   └── deck.ts
├── types/              # TypeScript definitions
│   └── index.ts
├── App.tsx             # Main orchestrator
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Trade-offs and Constraints

### What We Built

- [x] **Exceptional UI/UX** - Focus on visual polish and smooth interactions  
- [x] **Clear State Management** - Single custom hook managing all game state  
- [x] **Component Reusability** - Clean separation of concerns  
- [x] **Full Type Safety** - Comprehensive TypeScript coverage  
- [x] **Responsive Design** - Mobile-first approach  

### What We Didn't Build (By Design)

- [ ] **Backend/Database** - Not needed for core experience  
- [ ] **Answer Validation** - Game is conversation-focused, not score-based  
- [ ] **Real-time Multiplayer** - Local 2-player experience by design  
- [ ] **Authentication** - No user accounts needed  
- [ ] **Card Deck Editing** - Fixed curated content for consistency  

### Technical Decisions

1. **State Management**: Custom hook instead of Redux/Zustand
   - *Why*: App state is simple and localized
   - *Trade-off*: Would need refactor for complex features

2. **Styling**: Tailwind CSS over CSS Modules
   - *Why*: Rapid development, consistent design system
   - *Trade-off*: Longer class strings in JSX

3. **Animation**: Framer Motion over CSS animations
   - *Why*: Declarative API, better React integration
   - *Trade-off*: Larger bundle size (~60KB)

4. **Deck Data**: Hardcoded array over CMS
   - *Why*: Simplicity, fast load times
   - *Trade-off*: Requires code change to update content

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will run at `http://localhost:5173` (default Vite port)

Hot module replacement is enabled - changes will reflect instantly

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Vercel auto-detects Vite configuration
4. Deploy with one click

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Build Output

```bash
npm run build
```

Production files will be in `dist/` directory

## Future Enhancements

If this were to evolve into a larger product:

- **Custom Decks**: Allow users to create themed card sets
- **Online Multiplayer**: Play remotely with friends
- **Card History**: Review past cards from the session
- **Dark/Light Mode Toggle**: Theme customization
- **Accessibility**: Screen reader support, keyboard navigation
- **Analytics**: Track which prompts generate best conversations
- **Internationalization**: Multi-language support

## License

MIT License - feel free to use this for learning or as a foundation for your own projects

## Acknowledgments

Built with intentionality and care to demonstrate:
- Clean React architecture
- Professional UI/UX design
- Modern frontend best practices
- Production-ready code quality

---

**Card Connection** - Bringing people together through meaningful conversations
