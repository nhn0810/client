# Plus Ultra Hub: Style Guide

## 1. Design Philosophy
**"Plus Ultra" Aesthetic:** 
-   **Vibe:** High-energy, comic-book inspired (My Hero Academia).
-   **Visuals:** Smash Red, -7° tilts, bold outlines, glassmorphism, dynamic animations.
-   **Interaction:** Interfaces should feel responsive and alive.

## 2. Color Palette (Tailwind v4)

### Core Brand Colors
| Name | Hex | Variable | Description |
| :--- | :--- | :--- | :--- |
| **Smash Red** | `#E62429` | `--color-plus-primary` | Main action color, "PLAY" button. |
| **All Might Yellow** | `#FBB03B` | `--color-plus-secondary` | Highlights, XP bars, accents. |
| **Villain Dark** | `#1A202C` | `--color-plus-bg` | Primary background (Dark Mode default). |

### Functional Colors
-   **Success/Online:** Green indicator (Friend Online).
-   **Warning/Away:** Yellow (Friend Away).
-   **In-Game:** Blue/Purple (Friend In-Game).
-   **Offline:** Grey.

## 3. Typography
*   **Font Family:** `system-ui, Avenir, Helvetica, Arial, sans-serif` (Current Default).
*   **Headings:** Bold, impact-heavy.
*   **Body:** Clean, legible sans-serif.

## 4. UI Component Specifications

### 4.1 Global Navigation
-   **"PLAY" Button:**
    -   **Default:** "Smash Red" background, bold white text.
    -   **Hover:** Scale 1.05x, Radial Gradient flash effect, "Charge up" SFX.
    -   **Click:** "Detroit Smash" impact animation (2px screen shake).
-   **Tabs:**
    -   **Transition:** Underline slides to active tab.
    -   **Content:** Fades in/out (`opacity: 0` -> `1` in 0.2s).

### 4.2 Frameless Window (Custom Titlebar)
-   **Height:** `32px`
-   **Drag Region:** Full bar except buttons (`-webkit-app-region: drag`).
-   **Control Buttons:**
    -   **Style:** Angled parallelograms.
    -   **Close:** Red hover state + "X" icon scales up.
-   **Z-Index:** `9999` (Always on top).

### 4.3 Profile (Hero License)
-   **Layout:** ID Card style.
-   **XP Bar:** Yellow/Green gradient energy bar with particle effects on fill.
-   **Tooltip:** Hover shows XP breakdown.

### 4.4 Social & Notifications
-   **Toasts:**
    -   **Style:** Comic speech bubble aesthetic.
    -   **Position:** Bottom-Right.
    -   **Behavior:** 5s auto-dismiss, hover to pause.
-   **Friend List:**
    -   Real-time status indicators (Online, Away, In-Game, Offline).

## 5. Animations & Effects
-   **Micro-animations:** Hover effects, scaling.
-   **Transitions:** Smooth page transitions.
-   **Special Effects:** CSS Radial Gradients, Screen Shakes (Impact).
