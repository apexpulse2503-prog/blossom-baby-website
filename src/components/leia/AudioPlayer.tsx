import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { tr } from '../../localization/runtime';
import { trackMediaEvent } from '../../media/analytics';

type AudioPlayerProps = {
  episodeId?: string;
  audioUrl?: string;
};

export default function AudioPlayer({ episodeId = 'preview', audioUrl }: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const available = Boolean(audioUrl);

  return (
    <div className="card-base p-6 flex items-center gap-4">
      <button
        type="button"
        disabled={!available}
        aria-label={tr('media.podcast.player')}
        onClick={() => {
          setPlaying((value) => !value);
          if (!playing) trackMediaEvent({ name: 'podcast_play', contentId: episodeId });
        }}
        className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-35"
      >
        {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
      </button>
      <div>
        <p className="font-semibold text-text-primary">{tr('media.podcast.player')}</p>
        <p className="text-sm text-text-secondary">
          {available ? tr('media.podcast.ready') : tr('media.podcast.awaitingEpisode')}
        </p>
      </div>
    </div>
  );
}
