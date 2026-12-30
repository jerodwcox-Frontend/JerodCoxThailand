import { Link } from 'react-router-dom';
import Swoop from './Swoop';

export default function Hero() {
  return (
    <Swoop className="hero" id="home">
      <div className="hero-media" />
      <div className="container">
        <div className="hero-content">
          <span className="eyebrow" data-swoop="down">Isan, Thailand</span>
          <h1 data-swoop="left">
            Carrying the Good News <em>Farther Inland</em>
          </h1>
          <p className="lede" data-swoop="right" style={{ '--d': '0.15s' }}>
            Learning the language, sitting in the villages, and looking for where G-d is already
            at work — mission updates and lessons from Jerod Cox, serving in Thailand in
            partnership with Congregation Roeh Israel.
          </p>

          <div className="hero-actions" data-swoop="up" style={{ '--d': '0.35s' }}>
            <Link className="btn btn-primary" to="/updates">
              Read the Latest Update
            </Link>
            <Link className="btn btn-ghost" to="/support">
              Support the Mission
            </Link>
            <Link className="btn btn-ghost" to="/comments">
              Make a Comment or Leave a Prayer Request
            </Link>
          </div>
        </div>
      </div>
    </Swoop>
  );
}
