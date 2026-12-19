// quiz.ts, contains the questions and options for the quiz, as well as the definitions for the axes and humours
export type AxisId = 'energy' | 'information' | 'decision' | 'lifestyle' | 'behavior';

export type Axis = {
    id: AxisId;
    low: string;
    high: string;
}

export const AXES: Record<AxisId, Axis> = {
    energy: {id: 'energy', low: 'introverted', high: 'extraverted'},
    information: {id: 'information', low: 'sensing', high: 'intuitive'},
    decision: {id: 'decision', low: 'thinking', high: 'feeling'},
    lifestyle: {id: 'lifestyle', low: 'perceiving', high: 'judging'},
    behavior: {id: 'behavior', low: 'assertive', high: 'turbulent'}
}

export type Humour = 0 | 1 | 2 | 3;
export type AxisValue = 0 | 1 | 2 | 3;

export type Option = {
    text: string;
    t: Humour;
    a: AxisValue;
}

export type Question = {
    id: number;
    prompt: string;
    axis: AxisId;
    options: [Option, Option, Option, Option];
}

export const QUESTIONS: Question[] = [
    {
        id: 1,
        prompt: "You finally arrive at the location of the fortune telling appointment. You climb the creaky stairs, and reach the door to the chambers.",
        axis: "energy",
        options: [
            { text: "I poke the door open and say hello to whoever's waiting for me!", t: 0, a: 3 },
            { text: "Knock on the door, loudly. I want them to know I'm here before I enter!", t: 1, a: 2 },
            { text: "Knock on the door politely, and wait for someone to let me in.", t: 2, a: 0 },
            { text: "I'm already inside, I didn't even think about my entrance, honestly.", t: 3, a: 1 }
        ]
    },
    {
        id: 2,
        prompt: "Strange, after you're in, there's no one waiting for you. You wait for a moment, before a steam surrounds you, coming from a basin in the center of the room. Where are you standing as this happens?",
        axis: "energy",
        options: [
            { text: "Right at the edge of the basin, leaning over it. I want to see what's going on in there.", t: 0, a: 3 },
            { text: "Between the basin and the door. I'm curious, but not curious enough to be in the crossfire if something goes wrong.", t: 1, a: 2 },
            { text: "Back against the wall, as far away from the steam as possible.", t: 2, a: 0 },
            { text: "I'm more focused on the basin than where I'm standing. Somewhere in the room, probably.", t: 3, a: 1 }
        ]
    },
    {
        id: 3,
        prompt: "You get ahold of yourself and approach the basin. The water stills, what do you notice first?",
        axis: "information",
        options: [
            { text: "A shape... it could be a face? Or maybe a fish? I don't really think it's anything yet, but it's neat to watch.", t: 0, a: 3 },
            { text: "Nothing that has to do with my fortune, that's for sure!", t: 1, a: 1 },
            { text: "A detail on the basin itself. A crack on the wooden rim, and someone put a coin at the bottom like this is a wishing fountain?", t: 2, a: 0 },
            { text: "That it's water in a basin. In a room. And I'm standing over it, eyes keen for something fortune-related.", t: 3, a: 2 }
        ]
    },
    {
        id: 4,
        prompt: "Something else takes shape in the water, you don't really know what that shape is yet. What do you do?",
        axis: "information",
        options: [
            { text: "Say what it looks like out loud. And then what it turns into, also out loud. And again. In case this is a Rorschach test.", t: 0, a: 3 },
            { text: "I think it looks like a weird amorphus blob, and I wonder what this might have to do with anything.", t: 1, a: 1 },
            { text: "I just sit and watch it. What is it made of? Why is it morphing? How will this tell my fortune?", t: 2, a: 0 },
            { text: "I sit down and wait by the basin as it does its thing. I'm sure it'll show itself when it's ready.", t: 3, a: 2 }
        ]
    },
    {
        id: 5,
        prompt: "The shape morphs upwards into the steam around you, a human figure, a face you can't quite see. The figure is holding something out to you, hands shaking. What do you do?",
        axis: "decision",
        options: [
            { text: "Ask the figure what's wrong, maybe it can hear me?", t: 0, a: 0 },
            { text: "I take the something from its hands, since it's being offered.", t: 1, a: 3 },
            { text: "I look at its hands, and try to think what the something could be, why they're strained.", t: 2, a: 1 },
            { text: "I wait, I want to see what else it does.", t: 3, a: 2 }
        ]
    },
    {
        id: 6,
        prompt: "The scene in the steam disappears, the something too. You hear another something, a voice from inside your head. 'You came for a fortune. Tell me what you deserve to hear.' What do you say?",
        axis: "decision",
        options: [
            { text: "Something good. It's been a long week, and I want to know what I have to look forward to.", t: 0, a: 0 },
            { text: "The truth. I don't care what it costs, I can take it.", t: 1, a: 3 },
            { text: "Something bad. What do I need to prepare for?, ", t: 2, a: 1 },
            { text: "Whatever you've got. What's the most pressing thing in my future?", t: 3, a: 2 }
        ]
    },
    {
        id: 7,
        prompt: "The voice tells you what you wish to hear. What do you immediately do about it, or plan to do later?",
        axis: "lifestyle",
        options: [
            { text: "I think about how this information might help or hinder. I'm just glad I know now.", t: 0, a: 0 },
            { text: "I'm going to do everything I can about it. This is the hand I've been dealt.", t: 1, a: 3 },
            { text: "I'll write it down. Everything. I want to make sure I don't get anything mixed up as I think about what to do next.", t: 2, a: 2 },
            { text: "Nothing yet, I trust I'll know what to do when it's relevant.", t: 3, a: 1 }
        ]
    },
    {
        id: 8,
        prompt: "Apparently, that was it. The water clears, the steam dissipates and the candles flicker out. What do you think happened?",
        axis: "lifestyle",
        options: [
            { text: "It went pretty great! I got what I needed, and now I'm done.", t: 0, a: 0 },
            { text: "It's finished. It did what a scrying ritual was supposed to do.", t: 1, a: 3 },
            { text: "I think it went wrong... Something wasn't working the way it was meant to, I know it.", t: 2, a: 2 },
            { text: "It ended. Whether that was it or it ended abruptly, that told me what I needed to know.", t: 3, a: 1 }
        ]
    },
    {
        id: 9,
        prompt: "Nothing to do but leave, what do you think as you head out?",
        axis: "behavior",
        options: [
            { text: "Definitely the highlight of my month.", t: 0, a: 0 },
            { text: "I feel a little scammed, I wish there was a person. But I got a fortune.", t: 1, a: 1 },
            { text: "I'll be mulling over that fortune for a while... I wonder what it could mean.", t: 2, a: 3 },
            { text: "It was fine. I got a fortune and a weird story out of it!", t: 3, a: 2 }
        ]
    },
    {
        id: 10,
        prompt: "You walk out of the chamber. As you exit the building, a person stands and smiles at you, a box covered with cloth in their arms, 'Did you find what you needed?' What do you say?",
        axis: "behavior",
        options: [
            { text: "No, but that's alright.", t: 0, a: 0 },
            { text: "I think the easiest way to explain is just tell you what happened-", t: 1, a: 1 },
            { text: "I'll know next week.", t: 2, a: 3 },
            { text: "Yeah, I feel better now.", t: 3, a: 2 }
        ]
    }
];