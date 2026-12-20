// CreatureCanvas.tsx, where the actual creature png is layered and rendered
import { useEffect, useRef } from 'react';
import { DEBUG } from './CreatureApp';
import { CANVAS, ANCHORS } from '../lib/body';
import bodyUrl from '../assets/body1.png';
import { PARTS_FRONT, PARTS_BEHIND, HEADS, EYES } from '../lib/parts';

export default function CreatureCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    function loadImage(src: string): Promise<HTMLImageElement> {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.src = src;
        });
    }

    useEffect(() => {
        async function draw() {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            ctx.clearRect(0, 0, CANVAS.width, CANVAS.height);
            
            for (const part of PARTS_BEHIND) {
                const img = await loadImage(part.src.src);
                const anchor = ANCHORS[part.anchor];
                ctx.drawImage( // anchor for each part is the center of the image
                    img,
                    anchor.x - img.naturalWidth / 2,
                    anchor.y - img.naturalHeight / 2
                )
            }

            const body = await loadImage(bodyUrl.src);
            ctx.drawImage(body, 0, 0);

            for (const part of PARTS_FRONT) {
                const img = await loadImage(part.src.src);
                const anchor = ANCHORS[part.anchor];

                ctx.drawImage( // anchor for each part is the center of the image
                    img,
                    anchor.x - img.naturalWidth / 2,
                    anchor.y - img.naturalHeight / 2
                )
            }

            for (const head of HEADS) {
                const headImg = await loadImage(head.src.src);
                const headAnchor = ANCHORS[head.anchor];
                ctx.drawImage( // anchor for each part is the center of the image
                    headImg,
                    headAnchor.x - headImg.naturalWidth / 2,
                    headAnchor.y - headImg.naturalHeight / 2
                );

                for (const eye of EYES) {
                const eyeImg = await loadImage(eye.src.src);
                const eyeAnchor = ANCHORS[eye.anchor];
                ctx.drawImage( // anchor for each part is the center of the image
                    eyeImg,
                    eyeAnchor.x + head.eyeOffset.x - eyeImg.naturalWidth / 2,
                    eyeAnchor.y + head.eyeOffset.y - eyeImg.naturalHeight / 2
                );
            }
            }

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
        }

        draw();
    }, []);

    return (
        <canvas
            ref={canvasRef}
            width={CANVAS.width}
            height={CANVAS.height}
        />
    );
}