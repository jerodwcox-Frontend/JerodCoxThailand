import { useState } from 'react';
import { Link } from 'react-router-dom';
import Swoop from './Swoop';
import Celebration from './Celebration';

// The greeting takes itself down after January 15, 2027 (Bangkok time).
const SHOW_UNTIL = new Date('2027-01-16T00:00:00+07:00');
const d = (seconds) => ({ '--d': `${seconds}s` });

function Fields() {
  return (
    <svg className="ny-fields" viewBox="0 0 1440 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <path fill="#17463a" d="M0 120C180 60 330 80 500 112S830 50 1010 84s290 20 430-14v190H0z" />
      <path fill="#10352b" d="M0 168c240-40 470-14 720-4s500-34 720-6v102H0z" />
      <g fill="none" stroke="#2b6b55" strokeWidth="2.5" opacity=".75">
        <path d="M0 196c260-26 480-8 720-2s480-24 720-6" />
        <path d="M0 218c260-20 480-4 720 0s480-18 720-4" />
        <path d="M0 242c260-14 480 0 720 2s480-12 720-2" />
      </g>
      {/* A farmhouse on stilts with its lights on */}
      <g transform="translate(1130 74)">
        <path fill="#081813" d="M-14 48 62 0l76 48zM4 48h116v44H4zM12 92h7v32h-7zM58 92h7v32h-7zM105 92h7v32h-7z" />
        <path fill="#f6d67a" d="M20 58h22v22H20zM80 58h22v22H80z" />
      </g>
      {/* Sugar palms */}
      {[[1040, 0.95], [1320, 1.15], [760, 0.8]].map(([x, s]) => (
        <g key={x} transform={`translate(${x} 176) scale(${s})`} fill="#081813">
          <path d="M-3 0h7L2-112h-3z" />
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
            <path key={a} transform={`rotate(${a} 0 -116)`} d="M0-116l30-9-5 9 5 9z" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function NewYearGreeting() {
  const [run, setRun] = useState(0);
  if (new Date() >= SHOW_UNTIL) return null;

  return (
    <Swoop key={run} className="ny" aria-labelledby="ny-title">
      <Fields />
      <Celebration />
      <div className="container ny-grid">
        <div className="ny-copy">
          <h2 id="ny-title" aria-label="Happy New Year 2027!">
            {['Happy', 'New', 'Year!'].map((word, i) => (
              <span key={word} aria-hidden="true" data-swoop={i % 2 ? 'right' : 'left'} style={d(0.1 + i * 0.18)}>
                {word}
              </span>
            ))}
          </h2>
          <p className="ny-thai" data-swoop="left" style={d(0.75)}>
            <span lang="th">สวัสดีปีใหม่</span> from Thailand
          </p>
          <p data-swoop="left" style={d(1)}>
            You prayed. You gave. You wrote back. You passed my name along. Because of you, I'm
            starting another year in Thailand, learning the language and telling people about
            Y'shua. Thank you.
          </p>
          <p data-swoop="left" style={d(1.15)}>
            In 2027 I want to tell His story more often, in Thai: over coffee, after English
            lessons, and with my neighbors. I'm so glad I'm not walking into it alone.
          </p>
          <p className="ny-blessing" data-swoop="up" style={d(1.35)}>
            “The L-rd bless you and keep you.” <span>Numbers 6:24</span>
          </p>
          <div className="ny-sign" data-swoop="left" style={d(1.5)}>
            <img src="/images/jerod.jpg" alt="Jerod Cox" width="64" height="64" />
            <span>Jerod</span>
          </div>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/support" data-swoop="up" style={d(1.65)}>
              Pray and Partner With Me
            </Link>
            <Link className="btn btn-ghost" to="/comments" data-swoop="up" style={d(1.78)}>
              Send Me a Prayer Request
            </Link>
          </div>
        </div>
        <div className="ny-year" aria-hidden="true">
          {[...'2027'].map((digit, i) => (
            <span key={i} data-swoop={['down', 'right', 'left', 'up'][i]} style={d(0.5 + i * 0.16)}>
              {digit}
            </span>
          ))}
        </div>
      </div>
      <button className="ny-replay" type="button" onClick={() => setRun((n) => n + 1)}>
        Celebrate again
      </button>
    </Swoop>
  );
}
