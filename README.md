# Monster Quiz Game - README

## Overview

The **Monster Quiz Game** is an interactive, child-friendly quiz application designed with engaging UI/UX principles. It uses smooth animations, playful visuals, and a responsive layout to ensure a fun and accessible learning experience for kids. The game leverages **real-time quiz data** from an external API, making each session fresh and unique.

## Features

* **Child-Friendly UI**: The design uses bright colors, large buttons, and a friendly monster character to make the interface inviting.
* **Smooth Interactions**: Page transitions and question displays are animated to keep the gameplay dynamic and enjoyable.
* **Animated Buttons**: Option buttons have a gradient background, hover effects, and scale animations to provide visual feedback.
* **Appropriate Font Selection**: Fonts are playful yet readable, making them appealing for kids without sacrificing clarity.
* **Responsive Height & Layout**: The design adapts to different screen sizes while maintaining proper spacing and touch-friendly button sizing.
* **Live Score Tracking**: The game keeps track of the player’s score in real time.
* **Game Over Functionality**: If a wrong answer is selected, the game ends immediately with the final score displayed.
* **Dynamic Questions via API**: Every question set is fetched in real time, ensuring new content for every playthrough.

## Quiz API

We have integrated the [Open Trivia Database API](https://opentdb.com/api.php) to fetch quiz questions dynamically:

```
https://opentdb.com/api.php?amount=10&type=multiple
```

* **amount=10** → 10 questions per game session.
* **type=multiple** → Multiple-choice questions for better engagement.

This API integration ensures that:

* Players never get bored with repetitive questions.
* Difficulty and topics can be adjusted by changing API parameters.
* The game stays relevant and educational with an ever-changing question set.

## How It Works

1. The game starts with a friendly monster splash screen and a “Play” button.
2. Upon starting, the game fetches 10 multiple-choice questions from the API.
3. Each round shows a question with multiple answer options.
4. If the player selects the correct answer, the score increases and the next question appears.
5. If the player selects a wrong answer, the game ends and displays the score.
6. All transitions between questions are smooth and visually engaging.

## Technologies Used

* **HTML** for structure.
* **CSS** for styling, animations, and responsive layout.
* **JavaScript** for quiz logic, score tracking, and API integration.

## Highlights

* Child-safe color palette.
* Fun animations to keep players engaged.
* Clear feedback on right and wrong answers.
* Dynamic API-powered questions for freshness.
* Score counter for motivation and progress tracking.
