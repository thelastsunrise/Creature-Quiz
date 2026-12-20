// parts.ts, defines the parts of the creature, their urls, and their names
import head1Url from '../assets/head1.png';
import head2Url from '../assets/head2.png';
import head3Url from '../assets/head3.png';
import head4Url from '../assets/head4.png';
import arms1Url from '../assets/arms1.png';
import arms2Url from '../assets/arms2.png';
import legs1Url from '../assets/legs1.png';
import legs2Url from '../assets/legs2.png';
import tail1Url from '../assets/tail1.png';
import tail2Url from '../assets/tail2.png';
import tail3Url from '../assets/tail3.png';
import tail4Url from '../assets/tail4.png';
import eyes1Url from '../assets/eyes1.png';
import eyes2Url from '../assets/eyes2.png';
import eyes3Url from '../assets/eyes3.png';
import eyes4Url from '../assets/eyes4.png';

export const PARTS_BEHIND = [
    { src: tail1Url, name: 'tail1', anchor: 'tail' },
    { src: tail2Url, name: 'tail2', anchor: 'tail' },
    { src: tail3Url, name: 'tail3', anchor: 'tail' },
    { src: tail4Url, name: 'tail4', anchor: 'tail' },
] as const;

export const PARTS_FRONT = [
    { src: legs1Url, name: 'legs1', anchor: 'legs' },
    { src: legs2Url, name: 'legs2', anchor: 'legs' },
    { src: arms1Url, name: 'arms1', anchor: 'arms' },
    { src: arms2Url, name: 'arms2', anchor: 'arms' },
] as const;

export const HEADS = [
    { src: head1Url, name: 'head1', anchor: 'head', eyeOffset: { x: 0, y: 0 } },
    { src: head2Url, name: 'head2', anchor: 'head', eyeOffset: { x: -2, y: -4 } },
    { src: head3Url, name: 'head3', anchor: 'head', eyeOffset: { x: 15, y: 0 } },
    { src: head4Url, name: 'head4', anchor: 'head', eyeOffset: { x: 25, y: 10 } }
] as const;

export const EYES = [
    { src: eyes1Url, name: 'eyes1', anchor: 'eyes' },
    { src: eyes2Url, name: 'eyes2', anchor: 'eyes' },
    { src: eyes3Url, name: 'eyes3', anchor: 'eyes' },
    { src: eyes4Url, name: 'eyes4', anchor: 'eyes' }
] as const;