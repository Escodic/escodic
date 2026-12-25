// Row of phone screenshots with captions.
export default function Screens({ dir, screens, app }) {
  return (
    <div className={`phones${screens.length > 5 ? ' six' : ''}`}>
      {screens.map(([img, caption]) => (
        <figure key={img}>
          <div className="phone">
            <img src={dir + img} alt={`${app}: ${caption}`} loading="lazy" />
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
