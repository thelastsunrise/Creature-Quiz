// parts.ts, defines the parts of the creature, their urls, and their names
import head1Url from '../assets/head1.png';
import head2Url from '../assets/head2.png';
import head3Url from '../assets/head3.png';
import head4Url from '../assets/head4.png';
import arms1Url from '../assets/arms1.png';
import arms2Url from '../assets/arms2.png';

export const PARTS = [
    { src: head1Url, name: 'head1', anchor: 'head' },
    { src: head2Url, name: 'head2', anchor: 'head' },
    { src: head3Url, name: 'head3', anchor: 'head' },
    { src: head4Url, name: 'head4', anchor: 'head' },
    { src: arms1Url, name: 'arms1', anchor: 'arms' },
    { src: arms2Url, name: 'arms2', anchor: 'arms' }
] as const;