import { QUESTIONS } from './quiz';

const picks = [3, 1, 2, 3, 0, 1, 2, 0, 3, 1]; // user choices in order
const counts = [0, 0, 0, 0]; // counts for each option (0-3);

// map picks to the corresponding question sets (picks[0] to questions[0])
const chosen = picks.map((pick, index) => QUESTIONS[index].options[pick]);

for (const option of chosen) {
    counts[option.t] += 1;
}

// find biggest number in counts
const max = Math.max(...counts);
const winners = [0, 1, 2, 3].filter(h => counts[h] === max);

// sort the chosen options by their t value
const votes = chosen.map(option => option.t);

// print the winner of the quiz, or the average if there is a tie
if (winners.length === 1) {
    console.log("temperament:", winners[0]);
} else {
    console.log("tied:", winners);

    // the winning humour is whichever of the tied options was chosen first in the quiz
    winners.sort((a, b) =>
        votes.indexOf(a as (typeof votes)[number]) -
        votes.indexOf(b as (typeof votes)[number])
    );
    console.log("temperament:", winners[0]);
}