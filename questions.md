# Questions to implement + some guidelines 

## Cheatsheet
**Sanguine** - social, playful, carefree, playful - someone who makes plans
**Choleric** - excitable, egocentric, impulsive, active - someone who makes the plans happen
**Melancholic** - anxious, worried, serious, thoughtful - someone who spots the details of the plan
**Phlegmatic** - calm, reasonable, controlled, persistent - someone who's just happy to go with the flow

## Data Structure
type AxisId = energy, information, decision, lifestyle, behavior

type Axis = {
    id: AxisId
    low: integer (0)
    high: integer (4)
}

const AXES: Record<AxisId, Axis> = {
    energy: {id: energy, low: introverted, high: extraverted},
    information {id: information, low: sensing, high: intuitive},
    decision: {id: decision, low: thinking, high: feeling},
    lifestyle: {id: lifestyle, low: percieving, high: judging}
    behavior: {id: behavior, low: assertive, high: turbulent}
}

type Humour = 0 sanguine,  1 choleric,  2 melancholic,  3 phlegmatic
type AxisValue = 0 energy, 1 information, 2 decision, 3 lifestyle, 4 behavior

type Option = {
    text: string
    t: Humour
    a: AxisValue
}

type Question = {
    id: integer
    prompt: string
    axis: AxisId (energy, information, decision, lifestyle, behavior (MBTI-5))
    options: [Option 1-4]
}