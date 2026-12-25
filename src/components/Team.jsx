const TEAM = [
  {
    name: 'Muneeb Ur Rehman',
    role: 'Software Engineer',
    photo: '/team/muneeb.webp',
    linkedin: 'https://www.linkedin.com/in/muneeb-ur-rehman-736859236/',
  },
  {
    name: 'Anam Khalid',
    role: 'Software Engineer',
    photo: '', // empty: shows initials instead of a photo
    blur: true, // blur the photo when one is added
    linkedin: 'https://www.linkedin.com/in/anam-khalid-161297190/',
  },
];

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.38-.03-3.16-1.93-3.16-1.93 0-2.22 1.5-2.22 3.06V21H9z" />
    </svg>
  );
}

export default function Team() {
  return (
    <section id="team">
      <div className="wrap">
        <div className="reveal">
          <span className="label">// our team</span>
          <h2>The people behind Escodic</h2>
        </div>
        <div className="team">
          {TEAM.map((m) => (
            <a className="member reveal" key={m.name} href={m.linkedin} target="_blank" rel="noopener">
              <div className={`avatar${m.photo && m.blur ? ' blurred' : ''}`}>
                {m.photo ? <img src={m.photo} alt="" loading="lazy" /> : <span>{initials(m.name)}</span>}
              </div>
              <h3>{m.name}</h3>
              <p className="role">{m.role}</p>
              <span className="li">
                <LinkedInIcon /> LinkedIn
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
