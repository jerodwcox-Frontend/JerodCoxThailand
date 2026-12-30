import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import NewYearGreeting from '../components/NewYearGreeting';
import Swoop from '../components/Swoop';
import MessageBox from '../components/MessageBox';
import { updates, lessons } from '../data';
import { BookIcon, HeartIcon, HandsIcon } from '../components/icons';

const quickLinks = [
  { icon: BookIcon, label: 'Updates', desc: 'Weekly mission updates from the field', href: '/updates' },
  { icon: HandsIcon, label: 'About', desc: 'The calling and the work in Thailand', href: '/about' },
  { icon: HeartIcon, label: 'Support', desc: 'Prayer and financial partnership', href: '/support' },
];

export default function Home() {
  const latest = updates[0];
  const lesson = lessons[0];

  return (
    <>
      <NewYearGreeting />

      <Hero />

      {latest && (
        <Swoop className="latest-update">
          <div className="container">
            <div className="section-head" data-swoop="left">
              <span className="eyebrow">Latest from the field</span>
              <h2>{latest.label ?? `Week ${latest.week}`}: {latest.title}</h2>
              <p>{latest.excerpt}</p>
            </div>
            <Link
              className="btn btn-primary"
              to={`/updates/${latest.slug}`}
              data-swoop="right"
              style={{ '--d': '0.2s' }}
            >
              Read the Full Update
            </Link>
          </div>
        </Swoop>
      )}

      {lesson && (
        <Swoop className="latest-lesson">
          <div className="container">
            <div className="section-head" data-swoop="left">
              <span className="eyebrow">This week's study</span>
              <h2>{lesson.title}</h2>
              {lesson.subtitle && <p className="latest-lesson-sub">{lesson.subtitle}</p>}
              <p>{lesson.excerpt}</p>
            </div>
            <div className="latest-lesson-actions" data-swoop="right" style={{ '--d': '0.2s' }}>
              <Link className="btn btn-primary" to={`/lessons/${lesson.slug}`}>
                Read the Study
              </Link>
              <Link className="btn btn-outline" to="/lessons">
                All Lessons
              </Link>
            </div>
          </div>
        </Swoop>
      )}

      <Swoop className="explore">
        <div className="container">
          <div className="explore-grid">
            {quickLinks.map(({ icon: Icon, label, desc, href }, i) => (
              <Link
                className="explore-card"
                to={href}
                key={href}
                data-swoop={['left', 'up', 'right'][i]}
                style={{ '--d': `${i * 0.12}s` }}
              >
                <span className="explore-icon">
                  <Icon />
                </span>
                <h3>{label}</h3>
                <p>{desc}</p>
                <span className="explore-more">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </Swoop>

      <Swoop as="div" className="swoop-card">
        <MessageBox />
      </Swoop>
    </>
  );
}
