export type Palette = {
    pelt: string;
    secondary: string;
    tertiary: string;
    eye: string;
};

const BANDS = [
    { hue: [340, 380], sat: [55, 80], light: [55, 90] },  // 0 sanguine  — warm reds/pinks
    { hue: [180, 230], sat: [45, 70], light: [50, 90] },  // 1 choleric  — cool blues
    { hue: [240, 290], sat: [35, 60], light: [42, 90] },  // 2 melancholic — cool purples
    { hue: [35, 70],   sat: [40, 65], light: [60, 90] },  // 3 phlegmatic — warm yellows
];

function rand(min: number, max: number): number {
    return min + Math.random() * (max - min);
};

function hsl(h: number, s: number, l: number): string {
    return `hsl(${h}, ${s}%, ${l}%)`;
};

export function generatePalette(temperament: number): Palette {
    const band = BANDS[temperament];

    const h = rand(band.hue[0], band.hue[1]);
    const s = rand(band.sat[0], band.sat[1]);
    const l = rand(band.light[0], band.light[1]);

    return {
        pelt: hsl(h, s, l),
        secondary: hsl(h + 25, s - 20, l + 22), // lighter, lower sat & hue shifted
        eye: hsl(h + 180, 80, 45), // opposite hue
        tertiary: hsl(h - 40, s - 30, l - 20) // adjacent hue, lower sat and darker
    }
}