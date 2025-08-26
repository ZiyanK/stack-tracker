# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Poker Buy-in Tracker - a React-based web application that helps poker players track buy-ins, chip values, and settlements during casual games. The app uses session storage for data persistence and consists of three main pages: Setup, Game tracking, and Settlement calculation.

## Development Commands

The project is built with Create React App and uses standard npm scripts:

- `npm start` - Start development server (opens http://localhost:3000)
- `npm run build` - Build for production 
- `npm test` - Run tests in interactive watch mode
- `npm run eject` - Eject from Create React App (one-way operation)

## Architecture

### State Management
- Uses React hooks (useState, useEffect) for state management
- No external state management library - state flows through props
- Three main app states: 'setup' | 'game' | 'settlement'

### Data Flow
1. **Setup Phase**: Users configure players, buy-in amounts, and chip values
2. **Game Phase**: Track buy-ins with timestamps, stored in session storage
3. **Settlement Phase**: Calculate final balances based on remaining chips

### Key Components
- `App.tsx` - Main app component managing overall state and routing between pages
- `SetupPage.tsx` - Player configuration and game initialization
- `GamePage.tsx` - Active game tracking with buy-in buttons
- `SettlementPage.tsx` - End-game calculations and settlement summary

### Data Models (src/types/index.ts)
- `GameSession` - Main session containing players, config, and metadata
- `Player` - Individual player with buy-ins and total invested
- `BuyIn` - Single buy-in record with timestamp and amounts
- `GameConfig` - Buy-in rules and chip-to-money conversion ratio
- `Settlement` - Final calculation results per player

### Storage
- Uses browser `sessionStorage` for data persistence
- Data cleared on browser close/refresh
- Utility functions in `src/utils/sessionStorage.ts` handle save/load operations

### UI Framework
- **TailwindCSS** for styling
- **Radix UI** components (Button, Card, Input) via shadcn/ui pattern
- **Lucide React** for icons
- Responsive design for both desktop and mobile

## Working Directory

The main application code is in the `poker-stack-tracker/` subdirectory. Always ensure you're working within this directory when making changes to the React application.