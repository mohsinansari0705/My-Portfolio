import { createRoot } from 'react-dom/client';
import { StrictMode, useEffect, useRef, useState } from 'react';

import './style.css';
import c from './content.json';


const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const commands = {
  help: () => 'about, medquel, projects, skills, contact, resume, clear',
  about: () => c.intro,
  skills: () => c.skills.join(', '),
  medquel: () => (go('medquel'), 'Opening MedQuel…'),
  projects: () => (go('projects'), 'Opening projects…'),
  contact: () => (go('contact'), c.email),
  resume: () => (window.open(c.resume, '_blank', 'noopener'), 'Opening resume…'),
};

function Terminal() {
  const [log, setLog] = useState([['whoami', `${c.name}, backend and mobile developer`]]);
  const [value, setValue] = useState('');
  const body = useRef(null);

  useEffect(() => {
    body.current.scrollTop = body.current.scrollHeight;
  }, [log]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setValue('');
    if (cmd === 'clear') return setLog([]);
    setLog((l) => [
      ...l,
      [cmd, commands[cmd]?.() ?? `${cmd}: not found. Try help`],
    ]);
  };

  return (
    <div className='term'>
      <div className='bar'>
        <i />
        <i />
        <i />
        <span>mohsin@graycode:~</span>
      </div>

      <div className='screen' ref={body} aria-live='polite'>
        {log.map(([cmd, out], i) => (
          <div key={i}>
            <b>$</b> {cmd}
            <p>{out}</p>
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
          }}
        >
          <b>$</b>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder='type help'
            aria-label='Terminal command'
            autoCapitalize='off'
          />
        </form>
      </div>

      <div className='chips'>
        {['about', 'medquel', 'projects', 'resume'].map((x) => (
          <button key={x} onClick={() => run(x)}>
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

function Repos() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch(`https://api.github.com/users/${c.github}/repos?sort=pushed&per_page=30`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => setRepos(d.filter((r) => !r.fork && r.name !== c.github).slice(0, 6)))
      .catch(() => {});
  }, []);
  if (!repos.length) return null;

  return (
    <section>
      <h2>Recently active on GitHub</h2>
      <div className='chips'>
        {repos.map((r) => (
          <a key={r.id} href={r.html_url}>
            {r.name}
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('');

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus('Sending…');

    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
      });
      if (!r.ok) throw new Error();

      form.reset();
      setStatus('Message sent.');
    } catch {
      setStatus(`Message not sent. Email ${c.email} instead.`);
    }
  };

  return (
    <section id='contact' className='card'>
      <h2>Let’s talk</h2>
      <a className='btn' href={`mailto:${c.email}`}>
        Email me
      </a>

      {c.web3formsKey && (
        <form className='mail' onSubmit={send}>
          <input type='hidden' name='access_key' value={c.web3formsKey} />
          <input
            name='name'
            placeholder='Your name'
            aria-label='Your name'
            required
          />
          <input
            name='email'
            type='email'
            placeholder='Your email'
            aria-label='Your email'
            required
          />
          <textarea
            name='message'
            rows='4'
            placeholder='Message'
            aria-label='Message'
            required
          />
          <button className='btn'>Send message</button>
          <p role='status'>{status}</p>
        </form>
      )}

      <p>
        <a href={`https://github.com/${c.github}`}>GitHub</a>{' | '}
        <a href={c.linkedin}>LinkedIn</a>{' | '}
        <a href={c.x}>X</a>
      </p>
    </section>
  );
}


function App() {
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  const m = c.medquel;

  return (
    <>
      <nav>
        <a href='#top'>~/mohsin</a>
        <div>
          <a href='#medquel'>MedQuel</a>
          <a href='#projects'>Projects</a>
          <a href='#contact'>Contact</a>
          <a href={c.resume}>Resume</a>
        </div>
      </nav>

      <main id='top'>
        <header className='hero'>
          <div>
            <h1>{c.headline}</h1>
            <p>{c.intro}</p>
            <a className='btn' href='#medquel'>
              See MedQuel
            </a>
          </div>
          <Terminal />
        </header>

        <section id='medquel' className='card'>
          <h2>MedQuel</h2>
          <p>{m.text}</p>
          <a href='https://medquel.com'>Visit medquel.com</a>{' | '}
          <a href={m.playStore}>View on Google Play</a>

          <ol className='flow'>
            {m.flow.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>

          <div className='grid three'>
            {m.decisions.map(([t, w]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{w}</p>
              </div>
            ))}
          </div>
        </section>

        <section id='projects'>
          <h2>Projects</h2>
          <div className='grid'>
            {c.projects.map((p) => (
              <article className='card' key={p.name} onMouseMove={glow}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className='tags'>
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <a href={p.code}>View code</a>{p.live && ' | '}
                {p.live && <a href={p.live}>Visit site</a>}
              </article>
            ))}
          </div>
        </section>

        <Repos />

        <section>
          <h2>Journey</h2>
          <ul className='time'>
            {c.experience.map(([w, r, o]) => (
              <li key={r}>
                <small>{w}</small>
                <h3>{r}</h3>
                {o}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Toolbox</h2>
          <div className='tags'>
            {c.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </section>

        <Contact />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
