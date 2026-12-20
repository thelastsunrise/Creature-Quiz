// CreatureCanvas.tsx, where the actual creature png is layered and rendered
import { useEffect, useRef } from 'react';
import { DEBUG } from './CreatureApp';
import { CANVAS, ANCHORS } from '../lib/body';
import bodyUrl from '../assets/body1.png';
import { PARTS_FRONT, PARTS_BEHIND, HEADS, EYES } from '../lib/parts';
import { generatePalette } from '../lib/palette';

// read any CSS color string (hex, hsl, named) as r,g,b numbers
function toRgb(color: string): [number, number, number] {
    const c = document.createElement('canvas');
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext('2d');
    if (!ctx) return [0, 0, 0];

    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);

    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
}

// swap one exact color for another
function tintByColor(img: HTMLImageElement, from: string, to: string): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext('2d');
    if (!ctx) return c;

    ctx.drawImage(img, 0, 0);

    const data = ctx.getImageData(0, 0, c.width, c.height);
    const px = data.data; // flat array

    const [fr, fg, fb] = toRgb(from);
    const [tr, tg, tb] = toRgb(to);

    for (let i = 0; i < px.length; i += 4) { // step by 4 = one pixel
        if (px[i] === fr && px[i+1] === fg && px[i+2] === fb) {
            px[i]   = tr;
            px[i+1] = tg;
            px[i+2] = tb;
            // px[i+3] is alpha
        }
    }

    ctx.putImageData(data, 0, 0);
    return c;
}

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

            const palette = generatePalette(0); // sanguine for now
            
            for (const part of PARTS_BEHIND) {
                const img = await loadImage(part.src.src);
                const anchor = ANCHORS[part.anchor];
                const tintedPart = tintByColor(img, '#4D4D4D', palette.pelt);
                ctx.drawImage( // anchor for each part is the center of the image
                    tintedPart,
                    anchor.x - img.naturalWidth / 2,
                    anchor.y - img.naturalHeight / 2
                )
            }

            const body = await loadImage(bodyUrl.src);
            const tintedBody = tintByColor(body, '#4D4D4D', palette.pelt); // example tint color
            ctx.drawImage(tintedBody, 0, 0);

            for (const part of PARTS_FRONT) {
                const img = await loadImage(part.src.src);
                const anchor = ANCHORS[part.anchor];
                const tintedPart = tintByColor(img, '#4D4D4D', palette.pelt);
                ctx.drawImage( // anchor for each part is the center of the image
                    tintedPart,
                    anchor.x - img.naturalWidth / 2,
                    anchor.y - img.naturalHeight / 2
                )
            }

            for (const head of HEADS) {
                const headImg = await loadImage(head.src.src);
                const headAnchor = ANCHORS[head.anchor];
                const tintedHead = tintByColor(headImg, '#4D4D4D', palette.pelt);
                ctx.drawImage( // anchor for each part is the center of the image
                    tintedHead,
                    headAnchor.x - headImg.naturalWidth / 2,
                    headAnchor.y - headImg.naturalHeight / 2
                );

                for (const eye of EYES) {
                const eyeImg = await loadImage(eye.src.src);
                const eyeAnchor = ANCHORS[eye.anchor];
                const tintedEye = tintByColor(eyeImg, '#2C2C2C', palette.eye);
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