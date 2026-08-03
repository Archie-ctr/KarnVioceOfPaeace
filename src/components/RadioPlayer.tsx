import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Radio } from 'lucide-react';

export default function RadioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [nowPlaying, setNowPlaying] = useState('Karn Morning News');
  const [presenter, setPresenter] = useState('James Kollie');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://stream.zeno.fm/0r0xa792kwzuv');
      audioRef.current.volume = volume;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <div className="bg-[#0B4D2B] rounded-2xl p-6 text-white shadow-lg">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 live-dot" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">Live Now</span>
        </div>
        <Radio className="w-5 h-5 text-[#C9A227]" />
      </div>

      <div className="flex items-center gap-5">
        <button
          onClick={togglePlay}
          className="w-16 h-16 rounded-full bg-[#C9A227] hover:bg-[#d4ab32] flex items-center justify-center transition-colors shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-7 h-7 text-[#0B4D2B]" fill="currentColor" />
          ) : (
            <Play className="w-7 h-7 text-[#0B4D2B] ml-1" fill="currentColor" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="font-serif text-xl font-bold truncate">{nowPlaying}</div>
          <div className="text-sm text-white/60 mt-0.5">with {presenter}</div>
          <div className="flex items-end gap-1 h-6 mt-2">
            {[0,1,2,3,4].map((i) => (
              <div
                key={i}
                className={`wave-bar w-1 bg-[#C9A227] rounded-full ${isPlaying ? '' : 'opacity-30'}`}
                style={{ height: '100%', transformOrigin: 'bottom' }}
              />
            ))}
            <span className="text-xs text-white/50 ml-2">102.5 FM</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted(!muted)}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 accent-[#C9A227] hidden sm:block"
          />
        </div>
      </div>
    </div>
  );
}
