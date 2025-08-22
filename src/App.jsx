import "./App.css";
import { TwitterFollowCard } from "./TwitterFollowCard";

export function App() {
  const formatUsername = (username) => `@${username}`;
  return (
    <section className="App">
      <TwitterFollowCard username="midudev" formatUsername={formatUsername}>
        Miguel Duran
      </TwitterFollowCard>

      <TwitterFollowCard username="oheralb" formatUsername={formatUsername}>
        Pablo Hernandez
      </TwitterFollowCard>

      <TwitterFollowCard isFollowing formatUsername={formatUsername}>
        vandher
      </TwitterFollowCard>
    </section>
  );
}
