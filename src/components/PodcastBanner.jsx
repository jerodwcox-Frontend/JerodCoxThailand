import { Link } from 'react-router-dom';
import PuzzleImage from './PuzzleImage';
import { podcast } from '../data';

// The podcast box at the top of the Lessons and Updates pages.
// Pass `episode` ({ title, href, note, src, spotifyUrl }) to feature one episode.
export default function PodcastBanner({ episode }) {
  return (
    <div className="podcast-banner">
      <PuzzleImage src="/images/podcast-cover-puzzle.jpg" />
      <span className="podcast-banner-text">
        <span className="update-week">{episode ? 'Listen to the latest update' : 'Podcast'}</span>
        <strong>{episode ? <Link to={episode.href}>{episode.title}</Link> : podcast.name}</strong>
        <span>
          {episode ? episode.note : 'Listen to the weekly lessons on Spotify or Pocket Casts'}
        </span>
        {episode && (
          <audio className="podcast-banner-player" controls preload="metadata" src={episode.src} aria-label={episode.title} />
        )}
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
