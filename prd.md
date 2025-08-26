PRD: Poker Buy-in Tracker
1. Overview
A lightweight, browser-based tool that helps poker players track buy-ins, chip values, and settlements. The app eliminates the need for manual notes and calculations by providing a structured interface to:
Onboard players with names.
Define buy-in rules (chip denomination vs. real money value).
Track additional buy-ins with timestamps.
Calculate final balances at the end of the game.
No login/sign-up required. All data is session-based (reset on page refresh).
2. Objectives
Reduce friction in tracking multiple buy-ins during casual poker games.
Automate chip-to-cash conversion and settlement calculation.
Provide a simple, intuitive interface usable on a laptop or phone.
3. Key Features
3.1 Player Setup
Inputs:
Player names (minimum 2, no max cap).
Initial buy-in amount (e.g., ₹250, ₹500).
Chips received per buy-in (e.g., 1000 chips).
Real money value per buy-in (e.g., ₹500 = 1000 chips → 1 chip = 0.5).
Validation:
No duplicate player names.
Buy-in value and chip value must be positive integers.
3.2 Buy-in Tracking
For each player, a buy-in counter button.
Each click = +1 buy-in for that player.
System records:
Player name.
Buy-in number (1st, 2nd, etc.).
Timestamp.
Live display of each player’s total invested amount.
3.3 Session Storage
All data stored in browser session storage.
Data persists until:
User explicitly ends session.
Browser/tab is closed.
3.4 Settlement Calculation
At the end of the game:
Input each player’s remaining chips (manual entry).
System calculates:
Real-world value of remaining chips.
Net gain/loss = (remaining value – total buy-ins).
Final settlement table:
Shows how much each player owes/is owed.
Optional: simple "settlement suggestion" (who pays whom).
3.5 Export / View Options
Ability to:
View summary in browser.
Copy results to clipboard (formatted text).
Reset session for a new game.
4. User Flows
4.1 New Session
Open app → landing page.
Add player names.
Enter chip rules & buy-in value.
Click Start Game.
4.2 During Game
When someone buys in, host clicks + Buy-in for that player.
System updates count and timestamp.
4.3 End Game
Click Finish Game.
Enter each player’s remaining chips.
System calculates:
Total invested.
Chip-to-money conversion.
Final settlement amounts.
Display results & option to copy/share.
5. UI / UX
5.1 Pages
Home / Setup Page:
Form for player names, buy-in value, chip value.
Add/remove player buttons.
Start button.
Game Page:
List of players with:
Name.
Current buy-in count & total invested.
+ Buy-in button.
Session log (latest buy-ins with timestamp).
Finish Game button.
Settlement Page:
Table of players.
Columns: Name | Buy-ins | Total Invested | Chips Remaining | Final Value | Net ±
Settlement summary (who pays whom).
Buttons: Copy / Reset.
6. Non-Functional Requirements
No authentication.
Lightweight & responsive (works on mobile + desktop).
Performance: Should handle up to 20 players without lag.
Storage: Only browser session storage, cleared on reset/close.
7. Tech Stack (Proposed)
Frontend: React (Next.js optional but not needed).
Storage: Browser Session Storage (sessionStorage).
UI Framework: TailwindCSS for fast UI.