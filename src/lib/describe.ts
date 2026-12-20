import { AXES, type AxisId } from "./quiz";

export const HUMOUR_NAMES = ["Sanguine", "Choleric", "Melancholic", "Phlegmatic"] as const;

export const HUMOUR_BLURBS = [
    "Sociable, talkative, easy-going and carefree",
    "Active, excitable, aggressive and impulsive",
    "Moody, rigid, pessimistic and quiet",
    "Passive, even-tempered, controlled"
] as const;

export function axisWord(axis: AxisId, value: number): string {
    return value <= 1 ? AXES[axis].low : AXES[axis].high;
}