# Wedding Hotel Manager

A simple **mobile-friendly app** to plan where your wedding guests stay across two hotels and 58 rooms. You can see room status at a glance (green = empty, orange = partial, red = full), assign guests by **drag and drop**, and track extra mattresses.

---

## What this app does

- **Two hotels**: Hotel Royal Palace (48 rooms) and Hotel Grand View (10 rooms). Room numbers: 101–148 and 201–210.
- **Color-coded rooms**: Green = empty, Orange = partially full, Red = full (based on room size you set).
- **Drag and drop**: Drag a guest from the list into a room, or from one room to another, or back to “unassigned” to remove them from a room.
- **Room settings**: Tap the gear icon on a room to set **room size** (max guests) and **extra mattress** (on/off).
- **Data saved on your device**: Everything is stored in your browser (no account or server needed). If you clear browser data, you’ll lose it—so you can export/backup later if we add that feature.

---

## How to run the app on your computer

1. **Install Node.js** (if you don’t have it):  
   Go to [https://nodejs.org](https://nodejs.org) and download the “LTS” version. Install it, then close and reopen any terminal/command prompt.

2. **Open a terminal** in this project folder:
   - In Windows: open the folder in File Explorer, type `cmd` in the address bar and press Enter, or right‑click the folder and choose “Open in Terminal”.
   - Or in VS Code / Cursor: open this folder and use the built-in terminal (Terminal → New Terminal).

3. **Install dependencies** (one time):
   ```bash
   npm install
   ```

4. **Start the app**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:  
   You’ll see a line like `Local: http://localhost:5173/`. Click that link or type it in your browser. The app will open and work on your computer.

---

## How to use the app on your phone

**Option A – Same Wi‑Fi (easiest for testing)**  
1. Run the app on your computer with `npm run dev` (see above).  
2. Find your computer’s IP address (e.g. in Windows: run `ipconfig` and look for “IPv4 Address” under your Wi‑Fi adapter).  
3. On your phone (connected to the **same Wi‑Fi**), open the browser and go to:  
   `http://YOUR_COMPUTER_IP:5173`  
   Example: `http://192.168.1.5:5173`  
4. Use the app on your phone. You can also **Add to Home Screen** (in the browser menu) so it opens like an app.

**Option B – Deploy online (use from anywhere)**  
- You can later put the app on a free host (e.g. Vercel, Netlify) so you get a link like `https://your-wedding-planner.vercel.app`. Then you can open that link on your phone from anywhere and add it to the home screen. If you want, we can add steps for that in a later update.

---

## Pushing this project to GitHub

1. **Create the repo on GitHub** (if you haven’t):  
   Go to [https://github.com/GargeeSaxena/Wedding-Hotel-Planner](https://github.com/GargeeSaxena/Wedding-Hotel-Planner). If the repo is empty, you’re good.

2. **Open a terminal in this project folder** and run:

   ```bash
   git init
   git add .
   git commit -m "Wedding Hotel Manager - initial app"
   git branch -M main
   git remote add origin https://github.com/GargeeSaxena/Wedding-Hotel-Planner.git
   git push -u origin main
   ```

   If `git init` says “reinit” or you already have commits, you can skip `git init` and just run the rest.  
   You may be asked to sign in to GitHub (or use a personal access token instead of a password).

3. **After this**, your code will be on GitHub. For future updates:
   ```bash
   git add .
   git commit -m "Short description of what you changed"
   git push
   ```

---

## Tech used

- **React** + **Vite** for the app
- **@hello-pangea/dnd** for drag and drop
- **Tailwind CSS** for styling
- **localStorage** for saving data on your device

---

## Changing hotel names or room counts

Hotel names and room numbers are set in `src/utils/dataManager.js`. You can edit that file to change hotel names or add/remove rooms (e.g. change the loop that creates rooms 101–148 and 201–210). If you tell me the exact names and room ranges you want, I can give you the exact code to paste in.

---

Enjoy planning your wedding stays.
