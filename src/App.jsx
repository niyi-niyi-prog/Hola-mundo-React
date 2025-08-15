import "./App.css";
import { TwitterFollowCard } from "./TwitterFollowCard";

export function App() {
  const formatUsername = (username) => `@${username}`;
  return (
    <section className="App">
      <TwitterFollowCard
        username="midudev"
        name="Miguel Duran"
        isFollowing={true}
        formatUsername={formatUsername}
      />
      ;
      <TwitterFollowCard
        username="oheralb"
        name="Pablo Hernandez"
        isFollowing={false}
        formatUsername={formatUsername}
      />
      ;
      <TwitterFollowCard
        username="vxnder"
        name="vandher"
        isFollowing
        formatUsername={formatUsername}
      />
      ;
    </section>
  );
}
