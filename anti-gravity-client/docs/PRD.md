# Plus Ultra Hub: Technical Product Requirements Document (PRD)

**Version:** 1.0.0  
**Status:** Draft  
**Target Platform:** Windows (Electron)  
**Tech Stack:** Electron, React, Vite, Tailwind CSS v4, SignalR  

## 0. Project Context
**Core Concept:** A MOBA lobby client combining the proven UX of League of Legends with the high-energy, comic-book aesthetic of *My Hero Academia* (Smash Red, -7° tilts, bold outlines).  
**Architecture:** Monorepo (`client-web` root), communicating with a Unity Engine game process via a local Protocol Bridge.

---

## 1. Functional Requirements (Functional Specs)

### 1.1 User Authentication (UserContext)
**Goal:** Secure, persistent session management with seamless re-authentication.

*   **Logic:**
    *   Initialize `UserContext` on application launch.
    *   Check for stored `refreshToken` in `secure-electron-store` (or `localStorage` if dev).
    *   **Auto-Login:** If token exists -> Verify with API -> hydrate User State.
    *   **Manual Login:** POST `/api/auth/login` -> Receive `{ accessToken, refreshToken, userProfile }`.
    *   **Token Refresh:** Axios interceptor to catch `401 Unauthorized`. Attempt refresh using `refreshToken`. If fail -> Redirect to Login Screen.
    *   **Logout:** Clear tokens, reset `UserContext`, redirect to Login.

*   **Exception Handling:**
    *   *Network Error:* Show "Plus Ultra Connection Retry" overlay.
    *   *Version Mismatch:* Compare client version with server. Force update lock if outdated.

> **Technical Notes:**
> *   Avoid storing sensitive tokens in Redux/Zustand if possible; prefer React Context for Auth state to minimize boilerplate.
> *   Ensure `ipcRenderer` is used for secure secure storage calls if available.

### 1.2 Matchmaking Flow
**Goal:** A smooth transition from Queue to Game Launch.

*   **States (Enum: `MatchmakingState`):**
    1.  `IDLE`: Default state.
    2.  `SEARCHING`: Queue timer active. "Finding Opponents..." animation.
    3.  `FOUND`: Match found popup appears (10s countdown).
    4.  `ACCEPTED`: User clicked "Plus Ultra!" (Accept). Waiting for others.
    5.  `CHAMP_SELECT` (Lobby): Mock or Real draft phase UI.
    6.  `LAUNCHING`: Unity Protocol Bridge triggered.
    7.  `IN_GAME`: Client minimizes to tray.

*   **Flow Detail:**
    *   **Queue Start:** `POST /api/matchmaking/queue`. SignalR subscribes to `QueueGroup`.
    *   **Pop:** SignalR event `MatchFound(sessionId)`. Triggers Global Overlay.
    *   **Response:** User clicks Accept -> `POST /api/matchmaking/accept`.
    *   **Launch:** When all accepted -> SignalR `MatchStarted(gameServerIp, token)`.
    *   **Unity Handoff:** Electron spawns Unity process with arguments: `--server [ip] --token [token]`.

> **Technical Notes:**
> *   Implement a "CheckIn" heartbeat via SignalR every 30s to prevent ghost queues.
> *   Unity process spawning should use `child_process.spawn` within the Main Process, exposed via ContextBridge.

### 1.3 Social System
**Goal:** Real-time social engagement and presence.

*   **Friend Status Logic:**
    *   **Online:** Green indicator.
    *   **Away:** Yellow (Auto-set after 15m idle).
    *   **In-Game:** Blue/Purple. Shows "Playing - [HeroName]".
    *   **Offline:** Grey.

*   **Real-time Notifications (Toasts):**
    *   Position: Bottom-Right (above system tray).
    *   Style: Comic speech bubble aesthetic.
    *   Types: "Friend Request", "Game Invite", "Message".
    *   Duration: 5s auto-dismiss. Hover to pause.

> **Technical Notes:**
> *   Use a mapped `Map<UserId, Status>` in a separate `SocialContext` or Store to avoid re-rendering the entire app on one friend's status change.
> *   SignalR: `ReceiveFriendStatus(userId, status)` and `ReceiveNotification(type, payload)`.

---

## 2. UI/UX Component Specifications

### 2.1 Global Navigation (Global Nav)
*   **Design:** Top bar, permanent visibility.
*   **"PLAY" Button:**
    *   **Idle:** Standard "Smash Red" background, bold white text.
    *   **Hover:**
        *   Scale: 1.05x.
        *   Effect: CSS Radial Gradient flashes (Concentrated lines/Speed lines effect).
        *   Sound: Subtle "Charge up" SFX.
    *   **Click:** "Detroit Smash" impact animation (screen shake 2px).
*   **Tabs:** Home, Collection, Profile, Store.
    *   **Transition:** Underline slides to active tab. Content fades in/out (`opacity: 0` -> `1` in 0.2s).

### 2.2 Profile Module ('Hero License')
*   **Concept:** Modeled after the "Pro Hero License" ID card.
*   **Layout:**
    *   **Left:** 3D Avatars or 2D Art of Main Hero.
    *   **Right:** Stats (Win/Loss, Rank).
*   **XP Bar:**
    *   Visual: Yellow/Green gradient energy bar.
    *   Interaction: Hovering over the bar shows "XP Breakdown" tooltip (e.g., +150 Daily, +50 Match).
    *   Animation: On match end, bar fills up with particle effects.

### 2.3 Frameless Window (Custom Titlebar)
*   **Specs:**
    *   **Height:** 32px.
    *   **Regions:**
        *   `app-drag-region`: CSS `-webkit-app-region: drag` applied to the full bar *except* buttons.
        *   `interaction-region`: `-webkit-app-region: no-drag` applied to buttons (Min, Max, Close).
*   **Control Buttons:**
    *   Style: Angled parallelograms.
    *   **Close:** Red hover state + "X" icon scales up.

> **Technical Notes:**
> *   Ensure `zIndex` of the Titlebar is highest (9999) to prevent content overlapping.
> *   Double-click on drag region should maximize/restore window (standard OS behavior support).

---

## 3. Data & API Interfaces

### 3.1 JSON Schemas

**User Profile:**
```json
{
  "userId": "uuid-v4",
  "summonerName": "DekuSmash",
  "level": 45,
  "currentXp": 1200,
  "nextLevelXp": 2500,
  "profileIconId": 101,
  "rankTier": "GOLD_2",
  "preferredPositions": ["MID", "TOP"]
}
```

**Friend Item:**
```json
{
  "userId": "uuid-v4",
  "displayName": "Dynamight",
  "status": "IN_GAME", // ONLINE, OFFLINE, AWAY, IN_GAME
  "activity": {
    "mode": "RANKED_SOLO",
    "championId": "bakugo_01",
    "timestamp": 1709230000
  }
}
```

### 3.2 SignalR Interface

**Hub:** `LobbyHub`

**Client -> Server (Invoke):**
*   `JoinQueue(queueId: string)`
*   `AcceptMatch(matchId: string)`
*   `SetStatus(status: UserStatus)`

**Server -> Client (On):**
*   `MatchFound(matchPayload: MatchDTO)`
*   `MatchCancelled(reason: string)`
*   `FriendStatusUpdated(userId: string, status: UserStatus)`
*   `ReceiveInvite(fromUserId: string, lobbyId: string)`

> **Technical Notes:**
> *   All DTOs should be generated from C# classes if possible (using TypeWriter or similar) to keep TypeScript interfaces in sync.

---

## 4. Non-Functional Requirements

### 4.1 Optimization
*   **Electron Memory:**
    *   Enforce a strict `BrowserWindow` count (Main + Overlay only). Do not spawn hidden windows unnecessarily.
    *   Use `contextBridge` to expose only safe APIs; avoid `remote` module (deprecated/slow).
*   **Lazy Loading:**
    *   Hero Assets (Splash arts) are large. Use `IntersectionObserver` to load images only when scrolled into view in Collection/ChampSelect.
    *   React `Suspense` for heavy routes (e.g., `Store` page).

### 4.2 Theming (Tailwind v4)
*   **@theme Config:**
    *   Define semantic colors, not just hex codes.
    *   `--color-plus-primary`: `#E62429` (Smash Red)
    *   `--color-plus-secondary`: `#FBB03B` (All Might Yellow)
    *   `--color-plus-bg`: `#1A202C` (Dark Blue/Grey)
*   **Mode Support:**
    *   Primary is "Dark Mode" by default (Villain/Vigilante vibe).
    *   Light Mode optional for strictly "School" theme (U.A. High style), toggled via CSS class on `body`.

> **Technical Notes:**
> *   Tailwind v4 uses native CSS variables. Ensure `postcss` is configured correctly to watch for config changes.

---

## 5. Priority Roadmap

### Week 1: Foundation & Auth
*   [ ] Set up Electron + Vite + Tailwind v4 Monorepo.
*   [ ] Implement Custom Titlebar (Frameless).
*   [ ] Implement Login Screen & `UserContext`.
*   [ ] Connect to Mock API / Swagger.

### Week 2: Core Loop (Matchmaking)
*   [ ] Build "Home" Dashboard Layout.
*   [ ] Implement SignalR connection lifecycle.
*   [ ] Create "Play" Button & Queue Timer UI.
*   [ ] Implement Match Found Accept/Decline Popups.

### Week 3: Social & Profile
*   [ ] Build Friend List Sidebar (Right Dock).
*   [ ] Implement Real-time Status updates.
*   [ ] Create Profile "License" Card Component.

### Week 4: Polish & Integration
*   [ ] Unity Protocol Bridge (Node.js child_process).
*   [ ] Animations (Framer Motion or CSS Keyframes).
*   [ ] Memory Profiling & Asset Optimization.
