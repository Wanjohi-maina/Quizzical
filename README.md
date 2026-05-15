# Quizzical

Quizzical is a React trivia quiz app built with Vite. It fetches five multiple-choice questions from the Open Trivia Database, shuffles the answer options, lets the player choose answers, and shows the final score with correct and incorrect answers highlighted.

## Features

- Start screen with a single action to begin the quiz
- Fetches fresh trivia questions from the Open Trivia Database
- Decodes HTML entities in questions and answers
- Shuffles correct and incorrect answers for each question
- Requires every question to be answered before checking results
- Highlights correct answers and selected incorrect answers
- Displays the final score and supports playing again
- Loading and error states for the API request
- Responsive styling for mobile and desktop screens

## Tech Stack

- React
- Vite
- CSS
- Open Trivia Database API
- `html-entities`

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  api.js                 Fetches and prepares quiz questions
  App.jsx                Manages quiz state and screen flow
  StartScreen.jsx        Intro screen and start button
  QuestionsScreen.jsx    Questions, answer choices, and results UI
  App.css                App styling and responsive layout
```

## How It Works

When the player starts the quiz, `App.jsx` calls `fetchQuestions()` from `src/api.js`. The API response is decoded, each question's answers are combined and shuffled, and the app stores the prepared questions in state.

The player selects one answer per question. Once every question has an answer, the "Check answers" button becomes available. The app compares selected answers against each question's `correct_answer`, calculates the score, and switches to the results view.


