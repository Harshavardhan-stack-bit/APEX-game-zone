# Apex Tech Team: Guess the Telugu Hit

A playful guessing game with Telugu movie, dialogue and song rounds, emoji picture clues and a shared leaderboard. Plain HTML, CSS and JavaScript, so it runs on GitHub Pages with no build step.

## 1. Connect the shared leaderboard (Firebase, free)

1. Go to https://console.firebase.google.com and create a project.
2. Open **Build > Firestore Database**, click **Create database**, and choose **Start in production mode**.
3. Open the **Rules** tab, paste the rules below and click **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /scores/{id} {
      allow read: if true;
      allow create: if request.resource.data.name is string
                    && request.resource.data.name.size() <= 20
                    && request.resource.data.score is int
                    && request.resource.data.score >= 0
                    && request.resource.data.score <= 500;
      allow update, delete: if false;
    }
  }
}
```

4. Go to **Project settings > General > Your apps**, click the web icon `</>`, register the app, and copy the `firebaseConfig` values.
5. Paste `apiKey`, `authDomain`, `projectId` and `appId` into `firebase-config.js`.

Until you do this, the site still works and keeps scores on the player's own device.

## 2. Push to GitHub

```
cd apex-guess-game
git init
git add .
git commit -m "Apex Tech Team guessing game"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/apex-guess-game.git
git push -u origin main
```

## 3. Publish with GitHub Pages

Open the repository on GitHub, go to **Settings > Pages**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then save. Your site goes live at `https://YOUR-USERNAME.github.io/apex-guess-game/` in a minute or two.

## Add your own questions

Open `app.js` and add a line to the `Q` list at the top:

```
["🎬🔥", "Answer", ["other spelling"], "Hint text"]
```

The first item is the emoji clue, then the answer, then other accepted spellings, then the hint. Small spelling mistakes are accepted automatically.

## Files

- `index.html`: intro screen, home, game and leaderboard
- `style.css`: purple and silver theme with the floating emoji background
- `app.js`: questions, game logic and leaderboard
- `firebase-config.js`: your Firebase settings
- `assets/logo.jpeg`: Apex Tech Team logo
