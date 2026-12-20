// CreatureApp.tsx, the main component for the Creature Quiz app
import CreatureCanvas from './CreatureCanvas';

export const DEBUG = false; // set to true to enable debug mode, false to disable

export default function CreatureApp() {
  return (
    <main className="container">
      <h1>Creature Quiz!</h1>
      <p>We're so freaking scaffolded</p>
      <CreatureCanvas />
    </main>
  );
}