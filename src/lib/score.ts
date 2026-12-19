// score.ts, calculates the temperament and axes of the quiz based on the user's picks
import { QUESTIONS } from './quiz';

export function scoreAnswers(picks: number[]) {
    const chosen = picks.map((pick, index) => QUESTIONS[index].options[pick]);

    // temperament
    const counts = [0, 0, 0, 0]; // set counts all to 0 to begin
    for (const option of chosen) { // tally
        counts[option.t] += 1;
    }

    // find biggest number in counts
    const max = Math.max(...counts);
    const winners = [0, 1, 2, 3].filter(h => counts[h] === max);

    // sort the chosen options in order of their appearance in the quiz
    const votes = chosen.map(option => option.t);

    // TIEBREAKER: if there's a tie, the winning humour is whichever of the tied options was chosen first in the quiz
    if (winners.length > 1) {
        winners.sort((a, b) =>
            votes.indexOf(a as (typeof votes)[number]) -
            votes.indexOf(b as (typeof votes)[number])
        );
    }

    // axes, round each axis question set to the nearest integer to get the final axis value
    const axes = {
        energy: Math.round((chosen[0].a + chosen[1].a) / 2),
        information: Math.round((chosen[2].a + chosen[3].a) / 2),
        decision: Math.round((chosen[4].a + chosen[5].a) / 2),
        lifestyle: Math.round((chosen[6].a + chosen[7].a) / 2),
        behavior: Math.round((chosen[8].a + chosen[9].a) / 2)
    };

    return {temperament: winners[0], axes};
}