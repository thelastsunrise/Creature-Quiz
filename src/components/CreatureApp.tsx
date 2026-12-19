// CreatureApp.tsx, the main component for the Creature Quiz app
import CreatureCanvas from './CreatureCanvas';

export default function CreatureApp() {
  return (
    <main className="container">
      <h1>Creature Quiz!</h1>
      <p>We're so freaking scaffolded</p>
      <CreatureCanvas />
    </main>
  );
}