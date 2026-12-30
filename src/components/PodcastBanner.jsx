import { Link } from 'react-router-dom';
import PuzzleImage from './PuzzleImage';
import { podcast } from '../data';

// The podcast box at the top of the Lessons and Updates pages.
// Pass `episode` ({ title, href, note, spotifyUrl }) to feature one episode.
export default function PodcastBanner({ episode }) {
  return (
    <div className="podcast-banner">
      <PuzzleImage src="/images/podcast-cover-puzzle.jpg" />
      <span className="podcast-banner-text">
        <span className="update-week">{episode ? 'Latest update on the podcast' : 'Podcast'}</span>
        <strong>{episode ? <Link to={episode.href}>{episode.title}</Link> : podcast.name}</strong>
        <span>
          {episode ? `${podcast.name} · ${episode.note}` : 'Listen to the weekly lessons on Spotify or Pocket Casts'}
        </span>
      </span>
      <span className="podcast-banner-links">
        <a
          className="podcast-banner-cta"
          href={episode?.spotifyUrl ?? podcast.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Listen on Spotify ↗
        </a>
        <a
          className="podcast-banner-cta podcast-banner-cta-pocketcasts"
          href={podcast.pocketCastsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Listen on Pocket Casts ↗
        </a>
      </span>
    </div>
  );
}
