// CreatureApp.tsx, the main component for the Creature Quiz app
import { useState } from 'react';
import { QUESTIONS, type AxisId } from '../lib/quiz';
import { scoreAnswers } from '../lib/score';
import { generateCreature, type Creature } from '../lib/generator';
import CreatureCanvas from './CreatureCanvas';
import { axisWord, HUMOUR_BLURBS, HUMOUR_NAMES } from '../lib/describe';
import { shuffle } from '../lib/shuffle';

export const DEBUG = false; // set to true to enable debug mode, false to disable

export default function CreatureApp() {
    const [stage, setStage] = useState<"intro" | "quiz" | "result">("intro");
    const [picks, setPicks] = useState<number[]>([]);
    const [creature, setCreature] = useState<Creature | null>(null);
    const [optionOrder, setOptionOrder] = useState(() =>
        QUESTIONS.map(() => shuffle([0, 1, 2, 3]))
    );

    function answer(optionIndex: number) {
        const next = [...picks, optionIndex];
        setPicks(next);

        if (next.length === QUESTIONS.length) {
            const scores = scoreAnswers(next);
            setCreature(generateCreature(scores));
            setStage("result");
        }
    }

    function reset() {
        setOptionOrder(QUESTIONS.map(() => shuffle([0, 1, 2, 3])))
        setPicks([]);
        setCreature(null);
        setStage("intro")
    }

    function regenerate() {
        if (!scores) return;
        setCreature(generateCreature(scores));
    }

    function download() {
        const canvas = document.querySelector('canvas');
        if (!canvas) return;

        const link = document.createElement('a');
        link.download = 'creaturequiz.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }

    if (stage === "intro") {
        return (
            <main className="container py-5">
                <h1>Creature Quiz!</h1>
                <p>Do you seek a fortune teller?</p>
                <button className="btn btn-dark" onClick={() => setStage("quiz")}>
                    Approach the Atelier
                </button>
            </main>
        );
    }

    if (stage === "quiz") {
        const q = QUESTIONS[picks.length];
        const slots = optionOrder[picks.length];

        return (
            <main className="container py-5">
                <h1>Creature Quiz!</h1>
                <p className="text-muted">{picks.length + 1} / {QUESTIONS.length}</p>
                <h2 className="mb-4">{q.prompt}</h2>
                {slots.map((originalIndex) => (
                    <button
                        key={originalIndex}
                        className="btn btn-outline-dark d-block w-100 text-start mb-2"
                        onClick={() => answer(originalIndex)}
                    >
                        {q.options[originalIndex].text}
                    </button>
                ))}
            </main>
        );
    }

    const scores = scoreAnswers(picks);

    return (
        <main className="container py-5 text-center">
            <h1>Creature Quiz!</h1>
            <p>You're handed a...!</p>
            {creature && <CreatureCanvas creature={creature} />}
            <div className="mt-3">
                <button className="btn btn-dark me-2" onClick={download}>Download</button>
                <button className="btn btn-outline-primary me-2" onClick={regenerate}>Regenerate Creature</button>
                <button className="btn btn-outline-danger me-2" onClick={reset}>Retake Quiz</button>
            </div>

            <hr className="py-5"/>

            <h2>More About Your Results</h2>
            <p>Temperamentally, you're <b>{HUMOUR_NAMES[scores.temperament]}</b>.</p>
            <p>{HUMOUR_BLURBS[scores.temperament]}</p>

            <ul className="list-group">
                {(Object.entries(scores.axes) as [AxisId, number][]).map(([axis, value]) => (
                    <li className="list-group-item" key={axis}>
                        <b>{axis}</b>: {axisWord(axis, value)} ({value}/3)
                    </li>
                ))}
            </ul>
        </main>
    );
}