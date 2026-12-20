// parts.ts, defines the parts of the creature, their urls, and their names
import head1Url from '../assets/head1.png';
import head2Url from '../assets/head2.png';
import head3Url from '../assets/head3.png';
import head4Url from '../assets/head4.png';
import arms1Url from '../assets/arms1.png';
import arms2Url from '../assets/arms2.png';
import legs1Url from '../assets/legs1.png';
import legs2Url from '../assets/legs2.png';

export const PARTS = [
    { src: head1Url, name: 'head1', anchor: 'head' },
    { src: head2Url, name: 'head2', anchor: 'head' },
    { src: head3Url, name: 'head3', anchor: 'head' },
    { src: head4Url, name: 'head4', anchor: 'head' },
    { src: legs1Url, name: 'legs1', anchor: 'legs' },
    { src: legs2Url, name: 'legs2', anchor: 'legs' },
    { src: arms1Url, name: 'arms1', anchor: 'arms' },
    { src: arms2Url, name: 'arms2', anchor: 'arms' }
] as const;