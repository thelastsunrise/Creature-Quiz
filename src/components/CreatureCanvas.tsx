// CreatureCanvas.tsx, where the actual creature png is layered and rendered
import { useEffect, useRef } from 'react';
import { CANVAS, ANCHORS } from '../lib/body';
import bodyUrl from '../assets/body1.png';
import { DEBUG } from './CreatureApp';

export default function CreatureCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const bodyImage = new Image();
        bodyImage.src = typeof bodyUrl === 'string' ? bodyUrl : bodyUrl.src;

        bodyImage.onload = () => {
            ctx.clearRect(0, 0, CANVAS.width, CANVAS.height);
            ctx.drawImage(bodyImage, 0, 0, CANVAS.width, CANVAS.height);

            if (DEBUG === true) {
                ctx.fillStyle = 'red';
                ctx.font = '12px Arial';
                for (const [name, anchor] of Object.entries(ANCHORS)) {
                    ctx.beginPath();
                    ctx.arc(anchor.x, anchor.y, 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillText(name, anchor.x + 10, anchor.y);
                }
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            width={CANVAS.width}
            height={CANVAS.height}
        />
    );
}