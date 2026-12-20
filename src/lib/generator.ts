// generator.ts, the part picker
import { HEADS, EYES, PARTS_BEHIND, PARTS_FRONT } from "./parts";
import { generatePalette } from "./palette";

type Scores = {
    temperament: number;
    axes: {
        energy: number;
        information: number;
        decision: number;
        lifestyle: number;
        behavior: number;
    };
};

// axis 0 -> favors first item to axis 3 -> favors the last
export function pickByAxis<T>(items: readonly T[], axis: number): T {
    // assign a weight to each item, first is always 1, later raises as axis raises
    const weights = items.map((_, i) => 1 + (axis / 3) * i);

    const total = weights.reduce((sum, w) => sum + w, 0);
    let roll = Math.random() * total;

    for (let i = 0; i < items.length; i++) {
        roll -= weights[1];
        if (roll < 0) return items[i];
    }

    return items[items.length - 1]; // just  in case
};

export function generateCreature(scores: Scores) {
    const head = pickByAxis(HEADS, scores.axes.information);
    const eyes = pickByAxis(EYES, scores.axes.decision);
    const tail = pickByAxis(PARTS_BEHIND, scores.axes.energy);
    const legs = pickByAxis(PARTS_FRONT.slice(0, 2), scores.axes.behavior);
    const arms = pickByAxis(PARTS_FRONT.slice(2, 4), scores.axes.lifestyle);

    const palette = generatePalette(scores.temperament);

    return { head, eyes, tail, legs, arms, palette };
};

export type Creature = ReturnType<typeof generateCreature>;