# Atomic Implementation Tasks: Plus Ultra Hub

## Step 1. Foundation (Infra & Setup)

### T1.1: Environment & IPC Core
- **Title**: Configure API & Main Process Basics
- **Dependencies**: None
- **Details**: 
  - Modify `main.js`: Set `webPreferences: { preload: ..., contextIsolation: true, nodeIntegration: false }`.
  - Create `preload.js` (empty for now, just linked).
  - Verify console launch without errors.
- **DoD**: App runs, `window.electronAPI` is undefined (safe), DevTools opens.

### T1.2: ContextBridge & Security
- **Title**: Expose Secure API via Preload
- **Dependencies**: T1.1
- **Details**: 
  - In `preload.js`: Use `contextBridge.exposeInMainWorld('electronAPI', { ... })`.
  - Add `getAppVersion()` method referencing `process.env.npm_package_version`.
- **DoD**: `console.log(window.electronAPI.getAppVersion())` prints version in Renderer.

### T1.3: Electron Store Persistence
- **Title**: Integrate electron-store
- **Dependencies**: T1.2
- **Details**: 
  - Install `electron-store`.
  - IPC Main: Listen for `storage-get`, `storage-set`.
  - Preload: Expose `store: { get: ..., set: ... }`.
- **DoD**: Value saved in Component A persists after app restart and is readable in Component B.

### T1.4: Tailwind v4 Setup
- **Title**: Install & Configure Tailwind v4
- **Dependencies**: T1.1
- **Details**: 
  - Install `@tailwindcss/vite` plugin.
  - Update `vite.config.js`.
  - Reset `index.css` with `@import "tailwindcss";`.
- **DoD**: `<div class="bg-red-500">` renders red background.

### T1.5: MHA Theme Definition
- **Title**: Global Theme Variables
- **Dependencies**: T1.4
- **Details**: 
  - `index.css` `@theme` block.
  - `--color-plus-primary: #E62429`.
  - `--color-plus-secondary: #FBB03B`.
  - `--color-plus-bg: #1A202C`.
  - Custom utility: `.skew-mha { transform: skew(-7deg); }`.
- **DoD**: Element with `bg-plus-primary skew-mha` renders correct color and tilt.

### T1.6: UserContext Scaffold
- **Title**: Create UserContext
- **Dependencies**: T1.1
- **Details**: 
  - `src/context/UserContext.jsx`.
  - `createContext`, `UserProvider`.
  - State: `user` (null).
- **DoD**: App wraps `UserProvider`. React DevTools shows Context Provider.

### T1.7: Mock Auth Logic
- **Title**: Implement Dummy Login
- **Dependencies**: T1.6, T1.3
- **Details**: 
  - `login()` method in Context.
  - Sets dummy user `{ name: "Deku", level: 45 }`.
  - Persist token/user to `electron-store` (via T1.3).
- **DoD**: Refreshing page maintains "One for All" user session.

## Step 2. Layout Structure

### T2.1: Main Window Config
- **Title**: Enable Frameless Window
- **Dependencies**: T1.1
- **Details**: 
  - `main.js`: `titleBarStyle: 'hidden'`, `frame: false`.
  - `webPreferences`: `transparent: true` (optional, keep false for performance if not needed, stick to bg color).
- **DoD**: Standard OS title bar is gone.

### T2.2: Titlebar Layout
- **Title**: Custom Titlebar HTML/CSS
- **Dependencies**: T2.1, T1.5
- **Details**: 
  - Component `TitleBar.jsx`.
  - Height `32px`, `bg-plus-bg`.
  - Flexbox layout.
- **DoD**: Dark bar appears at top of app.

### T2.3: Window Drag Implementation
- **Title**: Drag Region Logic
- **Dependencies**: T2.2
- **Details**: 
  - CSS: `.drag-region { -webkit-app-region: drag; }`.
  - Apply to Titlebar container.
- **DoD**: Window can be moved by dragging the custom bar.

### T2.4: Window Controls
- **Title**: Minimize & Close Buttons
- **Dependencies**: T2.3, T1.2 (IPC)
- **Details**: 
  - IPC: `window-min`, `window-close`.
  - Buttons in Titlebar: `-webkit-app-region: no-drag`.
  - Hover effects (Red for close).
- **DoD**: Close button terminates app. Minimize works. Buttons are clickable (not draggable).

### T2.5: App Shell Grid
- **Title**: Global Grid Layout
- **Dependencies**: T2.1, T1.5
- **Details**: 
  - `App.jsx` container: `h-screen`, `overflow-hidden`.
  - CSS Grid: `grid-template-areas: "nav" "main" "social"`. (Or Flex row/col structure).
  - Top `60px`, Right `250px`.
- **DoD**: 3 distinct border-boxed regions (Nav, Main, Social) cover 100% viewport.

## Step 3. Core UI Components

### T3.1: Play Button Structure
- **Title**: Play Button Component
- **Dependencies**: T2.5, T1.5
- **Details**: 
  - `PlayButton.jsx`.
  - `bg-plus-primary`, `text-white`.
  - Positioned in Nav area.
- **DoD**: Red "PLAY" button visible in top-left or top-center.

### T3.2: Play Button Interaction
- **Title**: Play Button Animations
- **Dependencies**: T3.1
- **Details**: 
  - Hover: Scale 1.05.
  - Active: Scale 0.95.
  - Sound: (Optional log "Click").
- **DoD**: Button feels responsive.

### T3.3: Profile Card Layout
- **Title**: Hero License Container
- **Dependencies**: T2.5
- **Details**: 
  - `ProfileCard.jsx`.
  - Fixed size card (e.g., 200x120px) in Nav or Social area.
  - Styles: Rounded corners vs Sharp corners (MHA uses both, stick to sharp/angled).
- **DoD**: Empty card container rendered.

### T3.4: Profile Data Binding
- **Title**: Bind UserContext to Profile
- **Dependencies**: T3.3, T1.6
- **Details**: 
  - Consume `UserContext`.
  - Display `user.name`, `user.level`.
  - XP Bar visual width calculation.
- **DoD**: "Deku" and Level 45 displayed on card.

### T3.5: Social List Layout
- **Title**: Social Sidebar Structure
- **Dependencies**: T2.5
- **Details**: 
  - `SocialSidebar.jsx`.
  - Header "ALLIES".
  - Scrollable container.
- **DoD**: Right panel has header and empty scroll area.

### T3.6: Friend List Rendering
- **Title**: Friend Item Component
- **Dependencies**: T3.5
- **Details**: 
  - `FriendItem.jsx`.
  - Props: `name`, `status`, `avatar`.
  - Visual: Status indicator color (Green/Yellow).
- **DoD**: Hardcoded list of 3 friends renders correctly.

## Step 4. Logic & Bridge

### T4.1: SignalR Setup
- **Title**: Install & Connect SignalR
- **Dependencies**: T1.1
- **Details**: 
  - `npm install @microsoft/signalr`.
  - `services/signalr.js`.
  - `connection.start()`.
- **DoD**: Connection success log in console.

### T4.2: Matchmaking Store
- **Title**: Matchmaking State Management
- **Dependencies**: T4.1
- **Details**: 
  - `MatchmakingContext` or `useMatchmaking` hook.
  - States: `Idle`, `Queue`, `Found`.
- **DoD**: State variable changes when methods are called.

### T4.3: Matchmaking Logic Flow
- **Title**: Queue Interaction
- **Dependencies**: T4.2
- **Details**: 
  - Wiring Play Button -> `Matchmaking.findMatch()`.
  - SignalR `.on('MatchFound')` -> Set State `Found`.
- **DoD**: Click Play -> Wait -> Simulate Event -> UI shows "Match Found".

### T4.4: Unity Protocol Handler
- **Title**: URI Scheme Registration
- **Dependencies**: T1.1
- **Details**: 
  - Main Process: `app.setAsDefaultProtocolClient('plusultra')`.
  - Handle `open-url` event.
- **DoD**: Distinguish if app was opened via `plusultra://`.

### T4.5: Unity Launcher
- **Title**: Spawn Game Process
- **Dependencies**: T4.4
- **Details**: 
  - `child_process.spawn`.
  - Args: `--token xyz`.
- **DoD**: Launch notepad.exe (dummy) from client with arguments.

---

```json
[
  { "id": "T1.1", "title": "Environment & IPC Core", "deps": "None" },
  { "id": "T1.2", "title": "ContextBridge & Security", "deps": "T1.1" },
  { "id": "T1.3", "title": "Electron Store Persistence", "deps": "T1.2" },
  { "id": "T1.4", "title": "Tailwind v4 Setup", "deps": "T1.1" },
  { "id": "T1.5", "title": "Theme Variables", "deps": "T1.4" },
  { "id": "T1.6", "title": "UserContext Scaffold", "deps": "T1.1" },
  { "id": "T1.7", "title": "Mock Auth Logic", "deps": "T1.6, T1.3" },
  { "id": "T2.1", "title": "Main Window Config", "deps": "T1.1" },
  { "id": "T2.2", "title": "Titlebar Layout", "deps": "T2.1, T1.5" },
  { "id": "T2.3", "title": "Window Drag", "deps": "T2.2" },
  { "id": "T2.4", "title": "Window Controls", "deps": "T2.3, T1.2" },
  { "id": "T2.5", "title": "App Shell Grid", "deps": "T2.1, T1.5" },
  { "id": "T3.1", "title": "Play Button Structure", "deps": "T2.5, T1.5" },
  { "id": "T3.2", "title": "Play Button Interaction", "deps": "T3.1" },
  { "id": "T3.3", "title": "Profile Card Layout", "deps": "T2.5" },
  { "id": "T3.4", "title": "Profile Data Binding", "deps": "T3.3, T1.6" },
  { "id": "T3.5", "title": "Social List Layout", "deps": "T2.5" },
  { "id": "T3.6", "title": "Friend List Rendering", "deps": "T3.5" },
  { "id": "T4.1", "title": "SignalR Setup", "deps": "T1.1" },
  { "id": "T4.2", "title": "Matchmaking Store", "deps": "T4.1" },
  { "id": "T4.3", "title": "Matchmaking Logic Flow", "deps": "T4.2" },
  { "id": "T4.4", "title": "Unity Protocol Handler", "deps": "T1.1" },
  { "id": "T4.5", "title": "Unity Launcher", "deps": "T4.4" }
]
```
