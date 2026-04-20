# Roster

A daily structure and group meal planning app for hostel students. Designed with a calm, grounded, and off-white/forest green notebook aesthetic.

## Features
- **Group Meal Planner**: Share daily meal decisions with hostel mates. Real-time updates via Firestore.
- **Spend Tracker**: Keep track of a monthly food budget and log expenses individually.
- **Day Skeleton**: A fixed 6-anchor daily spine. No notifications or reminders. Just a visual plan.
- **Workout Log**: A daily toggle to track your streak, visually mapped on a 30-day dot grid.
- **Month Recap**: A snapshot summary available after the 25th of the month.

## Tech Stack
- Client framework: Vite with React
- Router: React Router v6
- Styling: Tailwind CSS
- Data & Auth: Firebase Authentication + Firestore

## Firebase Setup
1. Go to your [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Enable **Authentication** and activate the Email/Password sign-in method.
3. Enable **Firestore Database** and start it in test mode (for local testing) or set up proper rules.
4. Go to Project Settings and add a Web App.
5. In your local codebase, duplicate the `.env.example` into a `.env.local` file and plug in your Firebase keys.

## Development

Install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

Build the purely client-side version (Vercel/Netlify ready):
```bash
npm run build
```
