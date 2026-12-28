import { podcast } from '../data';

// Spotify and Pocket Casts buttons shown under the audio player on every update and lesson.
export default function ListenLinks({ spotifyUrl }) {
  if (!spotifyUrl) return null;
  return (
    <>
      <a className="spotify-link" href={spotifyUrl} target="_blank" rel="noopener noreferrer">
        Listen on Spotify ↗
      </a>
      <a className="pocketcasts-link" href={podcast.pocketCastsUrl} target="_blank" rel="noopener noreferrer">
        Pocket Casts ↗
      </a>
    </>
  );
}
