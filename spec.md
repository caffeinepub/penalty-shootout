# Specification

## Summary
**Goal:** Build a 3D penalty shootout football game with character selection, progressive levels, sound effects, and a global leaderboard.

**Planned changes:**
- **Character Selection Screen:** Two-step flow — pick a striker (Messi or Ronaldo) then a goalkeeper (Courtois or Manuel Neuer). Each option is a stylized card showing the player's illustrated body with their name above it, and a glow/highlight on hover and selection.
- **3D Game Scene:** Render a football pitch with goal using React Three Fiber. Show the selected striker's 3D-style body with name label above, an animated goalkeeper body with name label, a stadium crowd in the stands, and stadium floodlighting.
- **Shooting Mechanic:** Hold mouse/touch to make a directional power arrow oscillate up and down; release to fire. Hold duration and arrow position at release determine shot power and direction. Arrow indicator is visible during hold.
- **Alternating Shoot/Save Gameplay:** Each level has 10 rounds — 5 player shots alternating with 5 opponent shots. Player saves by clicking a directional input (left/center/right) to dive. Striker and goalkeeper body animations play on each action. Score is tracked and displayed.
- **Progressive Level System:** Minimum 500 levels with scaling difficulty (AI goalkeeper reaction speed and AI striker accuracy increase per level). Current level is displayed; completing a level unlocks the next. Highest level reached is tracked per session.
- **Sound Effects:** Web Audio API / HTML5 Audio for: ambient crowd loop, ball-kick sound, goal cheer, miss/save groan, goalkeeper dive sound, and level-complete celebration.
- **Global Leaderboard (backend + frontend):** Motoko backend stores entries (nickname, striker, goalkeeper, highest level, total goals). Leaderboard screen shows top 20 sorted by highest level then goals. After a session ends, the player is prompted to submit their nickname and score. Leaderboard accessible from main menu.
- **Visual Theme:** Dark stadium aesthetic, bright green pitch, kit-accurate player colors (Messi in Argentina blue/white, Ronaldo in Portugal red, Courtois in yellow/orange, Neuer in red/black). Bold sports-broadcast typography applied consistently across all screens.

**User-visible outcome:** Players can select their striker and goalkeeper, play a 3D penalty shootout game with hold-to-shoot and directional-save mechanics across hundreds of progressively harder levels, hear stadium audio, and compete on a global leaderboard by submitting their nickname and score.
