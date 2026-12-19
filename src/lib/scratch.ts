import { QUESTIONS } from './quiz';

const picks = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1]; // user choices in order
const counts = [0, 0, 0, 0]; // counts for each option (0-3);

// map picks to the corresponding question sets (picks[0] to questions[0])
const chosen = picks.map((pick, index) => QUESTIONS[index].options[pick]);

for (const option of chosen) {
    counts[option.t] += 1;
}

console.log(counts);