// CreatureCanvas.tsx, where the actual creature png is layered and rendered
import { useEffect, useRef } from 'react';
import { CANVAS, ANCHORS } from '../lib/body';
import bodyUrl from '../assets/body1.png';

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