# Implementation Tasks: Plus Ultra Hub

## Step 1. Foundation (Infra & Setup)

### T1.1
- **Title**: Electron Main/Renderer IPC & Secure Store Setup
- **Dependencies**: None
- **Details**: 
  - Configure `main.js` webPreferences with `contextIsolation: true`, `nodeIntegration: false`.
  - Create `preload.js` to expose `window.electronAPI`.
  - Install `electron-store`.
  - Expose safe methods: `store.get`, `store.set`, `app.getVersion`.
- **DoD**: Renderer can successfully read/write a value to `electron-store` and log the app version via `window.electronAPI`.

### T1.2
- **Title**: Tailwind v4 Integration & MHA Theme Variables
- **Dependencies**: T1.1
- **Details**:
  - Install Tailwind v4 (vite plugin).
  - In `index.css`, use `@theme` block.
  - Define colors: `--color-plus-primary` (#E62429), `--color-plus-secondary` (#FBB03B), `--color-plus-bg` (#1A202C).
  - Define utils: `.skew-mha` (`transform: skew(-7deg)`).
- **DoD**: A test button with class `bg-plus-primary skew-mha` renders correctly with the specified color and tilt.

### T1.3
- **Title**: UserContext & Global State Initialization
- **Dependencies**: T1.1 (Store access)
- **Details**:
  - Create `src/context/UserContext.tsx`.
  - Properties: `user` (User | null), `isAuthenticated` (bool), `token` (string).
  - Methods: `login(mockCredentials)`, `logout()`.
  - Hardcode "Dummy Data" for initial development (Deku, Lvl 45).
- **DoD**: `App.jsx` wraps content in `UserProvider`. A child component displays "Logged in as: Deku" after initialization.

## Step 2. Layout Structure

### T2.1
- **Title**: Frameless Window & Custom Titlebar
- **Dependencies**: T1.2 (Theme)
- **Details**:
  - Main Process: `frame: false`, `titleBarStyle: 'hidden'`.
  - Component `TitleBar.jsx`:
    - Height: `32px`.
    - CSS: `-webkit-app-region: drag` for container.
    - CSS: `-webkit-app-region: no-drag` for buttons (Minimize, Close).
    - Close Button: Red background on hover.
    - IPC: Send `window-min`, `window-close` events.
- **DoD**: Application launches without OS chrome. Dragging top bar moves window. Close button quits app.

### T2.2
- **Title**: League-style Main Grid Layout
- **Dependencies**: T2.1 (Sits below Titlebar)
- **Details**:
  - `App.jsx` layout container.
  - CSS Grid:
    - Top: `60px` (Nav)
    - Right: `250px` (Social)
    - Center: `1fr` (Content)
  - Ensure `overflow-hidden` on body to prevent scrollbars on the window frame.
- **DoD**: Three colored rectangles (Nav, Main, Social) occupy the correct screen areas and resize responsively.

## Step 3. Core UI Components

### T3.1
- **Title**: 'MISSION START' (Play) Button
- **Dependencies**: T2.2 (Placement), T1.2 (Theme)
- **Details**:
  - Component `PlayButton.jsx` in Nav.
  - Style: `bg-plus-primary`, `text-white`, `font-black`, `uppercase`.
  - Transform: `skew(-10deg)`.
  - Hover: `scale(1.05)`, brighten background.
  - Animation: CSS keyframes for a slight "jolt" or "shake" on click.
- **DoD**: Button appears in Nav area. Hover effects trigger smoothly. Click logs "Initiating Match..." to console.

### T3.2
- **Title**: Hero License Profile Card
- **Dependencies**: T1.3 (Data), T1.2 (Theme)
- **Details**:
  - Component `ProfileCard.jsx`.
  - Consumes `UserContext`.
  - Layout: Left Image (Circle or Hexagon mask), Right Text (Name, Level).
  - XP Bar: `div` with `width: ${current/max}%` and gradient background.
- **DoD**: Component displays user "Deku" and Level 45. Manually changing context data updates the XP bar width.

### T3.3
- **Title**: Social List Sidebar
- **Dependencies**: T1.3 (Friends Data), T1.2 (Styles)
- **Details**:
  - Component `SocialList.jsx` in Right panel.
  - Header: "ALLIES" (Bold, MHA font).
  - List: Map through `dummyFriends` array.
  - Item: Avatar + Name + Status Dot (Green/Yellow/Grey).
- **DoD**: Sidebar renders a list of 3-5 dummy friends with correct status colors.

## Step 4. Logic & Bridge

### T4.1
- **Title**: SignalR Connectivity Service
- **Dependencies**: T1.1 (Env)
- **Details**:
  - Install `@microsoft/signalr`.
  - Create `services/SignalRService.ts`.
  - Implement `startConnection()`, `stopConnection()`.
  - Add listeners: `HubConnection.on("MatchFound", callback)`.
  - Handle auto-reconnect logic.
- **DoD**: App startup logs "SignalR Connected" (or "Mock SignalR Active"). Can manually trigger a mock "MatchFound" event affecting the console.

### T4.2
- **Title**: Matchmaking State Machine
- **Dependencies**: T4.1, T1.3
- **Details**:
  - Custom Hook `useMatchmaking`.
  - Local State: `status` ('IDLE' | 'SEARCHING' | 'FOUND' | 'ACCEPTED').
  - Trigger `SignalRService.invoke("FindMatch")` on Search.
  - Listen for "MatchFound" -> Transition to 'FOUND'.
- **DoD**: Clicking Play Button changes state to SEARCHING. Mock event changes to FOUND.

### T4.3
- **Title**: Unity Process Launcher Implementation
- **Dependencies**: T4.2 (Trigger), T1.1 (IPC)
- **Details**:
  - Main Process: `ipcMain.handle('launch-game', ...)`
  - Use `child_process.execFile` or `spawn`.
  - Path: Valid path to a dummy Unity executable or Notepad for testing.
  - Args: `--token [jwt]`.
- **DoD**: Triggering launch from client opens the target executable (e.g., Notepad) on the host machine.

---

```json
[
  { "id": "T1.1", "title": "Electron IPC Setup", "deps": "None" },
  { "id": "T1.2", "title": "Tailwind Theme", "deps": "T1.1" },
  { "id": "T1.3", "title": "UserContext", "deps": "T1.1" },
  { "id": "T2.1", "title": "Frameless Window", "deps": "T1.2" },
  { "id": "T2.2", "title": "Grid Layout", "deps": "T2.1" },
  { "id": "T3.1", "title": "Play Button", "deps": "T2.2" },
  { "id": "T3.2", "title": "Profile Card", "deps": "T1.3" },
  { "id": "T3.3", "title": "Social Sidebar", "deps": "T1.3" },
  { "id": "T4.1", "title": "SignalR Service", "deps": "T1.1" },
  { "id": "T4.2", "title": "Matchmaking Logic", "deps": "T4.1" },
  { "id": "T4.3", "title": "Unity Launcher", "deps": "T1.1" }
]
```
