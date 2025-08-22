import { useState } from "react";

export function TwitterFollowCard({
  username = "unknown",
  children,
  formatUsername,
}) {
  const [isFollowing, setIsFollowing] = useState(false);
  const handleClick = () => {
    setIsFollowing(!isFollowing);
  };

  const imgSrc = `https://unavatar.io/${username}`;
  const text = isFollowing ? "Siguiendo" : "Seguir";
  const buttonClassName = isFollowing
    ? "tw-followCard-button is-following"
    : "tw-followCard-button";

  return (
    <article className="tw-followCard">
      <header className="tw-followCard-header">
        <img
          className="tw-followCard-avatar"
          alt="El Avatar de Niyi"
          src={imgSrc}
        />
        <div className="tw-followCard-info">
          <strong>{children}</strong>
          <span className="stw-followCard-username">
            👋{formatUsername(username)}
          </span>
        </div>
      </header>
      <aside>
        <button className={buttonClassName} onClick={handleClick}>
          {text}
        </button>
      </aside>
    </article>
  );
}

/**src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGvwe_sPcDSf1W36nTX9XF4MdRzUeB2WbMYQ&s" */
