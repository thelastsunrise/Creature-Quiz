// CreatureCanvas.tsx, where the actual creature png is layered and rendered
import { useEffect, useRef } from 'react';
import { DEBUG } from './CreatureApp';
import { CANVAS, ANCHORS } from '../lib/body';
import bodyUrl from '../assets/body1.png';
import { PARTS_FRONT, PARTS_BEHIND, HEADS, EYES } from '../lib/parts';
import { generatePalette } from '../lib/palette';
import { generateCreature } from '../lib/generator';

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

// swap multiple colours in one pass
function tintMulti(
    img: HTMLImageElement,
    map: { from: string; to: string }[]
): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext('2d');
    if (!ctx) return c;

    ctx.drawImage(img, 0, 0);

    const data = ctx.getImageData(0, 0, c.width, c.height);
    const px = data.data;

    const pairs = map.map(m => ({ from: toRgb(m.from), to: toRgb(m.to) }));

    for (let i = 0; i < px.length; i += 4) {
        for (const p of pairs) {
            if (px[i] === p.from[0] && px[i+1] === p.from[1] && px[i+2] === p.from[2]) {
                px[i]   = p.to[0];
                px[i+1] = p.to[1];
                px[i+2] = p.to[2];
                break;   // stop after the first match
            }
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

            const scores = { // FAKE SCORES CGANGE LATER
                temperament: 0,
                axes: { energy: 3, information: 1, decision: 2, lifestyle: 0, behavior: 3 }
            };
            const creature = generateCreature(scores);
            const palette = creature.palette;
            
            // 1. tail - behind
            const tailImg = await loadImage(creature.tail.src.src);
            const tailAnchor = ANCHORS[creature.tail.anchor];
            ctx.drawImage(
                tintMulti(tailImg, [
                    { from: '#4D4D4D', to: palette.pelt },
                    { from: '#7F7F7F', to: palette.secondary },
                    { from: '#C3C3C3', to: palette.tertiary },
                    { from: "#2C2C2C", to: palette.eye},
                ]),
                tailAnchor.x - tailImg.naturalWidth / 2,
                tailAnchor.y - tailImg.naturalHeight / 2,
            );
            // 2. body
            const body = await loadImage(bodyUrl.src);
            ctx.drawImage(
                tintMulti(body, [
                    { from: '#4D4D4D', to: palette.pelt },
                    { from: '#7F7F7F', to: palette.secondary },
                ]),
                0, 0
            );

            // 3. limbs - front
            for (const part of [creature.legs, creature.arms]) {
                const img = await loadImage(part.src.src);
                const anchor = ANCHORS[part.anchor];
                ctx.drawImage(
                    tintMulti(img, [
                        { from: '#4D4D4D', to: palette.pelt },
                        { from: '#7F7F7F', to: palette.secondary },
                        { from: '#C3C3C3', to: palette.tertiary },
                    ]),
                    anchor.x - img.naturalWidth / 2,
                    anchor.y - img.naturalHeight / 2,
                );
            };

            // 4. head
            const headImg = await loadImage(creature.head.src.src);
            const headAnchor = ANCHORS[creature.head.anchor];
            ctx.drawImage(
                tintMulti(headImg, [
                    { from: '#4D4D4D', to: palette.pelt },
                    { from: '#7F7F7F', to: palette.secondary },
                    { from: '#C3C3C3', to: palette.tertiary },
                ]),
                headAnchor.x - headImg.naturalWidth / 2,
                headAnchor.y - headImg.naturalHeight / 2,
            );

            // 4. eyes
            const eyeImg = await loadImage(creature.eyes.src.src);
            ctx.drawImage(
                tintByColor(eyeImg, "#2C2C2C", palette.eye),
                headAnchor.x + creature.head.eyeOffset.x - headImg.naturalWidth / 2,
                headAnchor.y + creature.head.eyeOffset.y - headImg.naturalHeight / 2
            );

            if (DEBUG) {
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