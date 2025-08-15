export function TwitterFollowCard({
  username,
  name,
  isFollowing,
  formatUsername,
}) {
  console.log("🚀 ~ TwitterFollowCard ~ isFollowing:", isFollowing);
  const imgSrc = `https://unavatar.io/${username}`;

  return (
    <article className="tw-followCard">
      <header className="tw-followCard-header">
        <img
          className="tw-followCard-avatar"
          alt="El Avatar de Niyi"
          src={imgSrc}
        />
        <div className="tw-followCard-info">
          <strong>
            {name}
            <span className="stw-followCard-username">
              👋{formatUsername(username)}
            </span>
          </strong>
        </div>
      </header>
      <aside>
        <button className="tw-followCard-button">Seguir</button>
      </aside>
    </article>
  );
}

/**src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGvwe_sPcDSf1W36nTX9XF4MdRzUeB2WbMYQ&s" */
