import { QUESTIONS } from './quiz';

// user picked first option on every question
const picks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// map picks to the corresponding question sets (picks[0] to questions[0])
const chosen = picks.map((pick, index) => QUESTIONS[index].options[pick]);

console.log(chosen);