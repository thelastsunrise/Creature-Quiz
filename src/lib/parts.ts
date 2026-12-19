// parts.ts, defines the parts of the creature that can be customized, as well as their anchor points
import head1Url from '../assets/head1.png';
import head2Url from '../assets/head2.png';
import head3Url from '../assets/head3.png';
//import head4Url from '../assets/head4.png';

export const PARTS = [
    { src: head1Url, name: 'head1' },
    { src: head2Url, name: 'head2' },
    { src: head3Url, name: 'head3' }
] as const;