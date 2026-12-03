
import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Rewind,
  FastForward,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  title: string;
}

export default function VideoPlayer({ src, title }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        document.fullscreenElement === playerRef.current
      );
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      );
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = Math.max(
      0,
      Math.min(video.duration || 0, video.currentTime + seconds)
    );
  };

  const changeProgress = (value: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = value;
    setCurrentTime(value);
  };

  const changeVolume = (value: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = value;
    setVolume(value);
  };

  const toggleFullscreen = async () => {
    const player = playerRef.current;
    if (!player) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await player.requestFullscreen();
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return '0:00';

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div
      ref={playerRef}
      className={`flex flex-col overflow-hidden border border-line bg-ink ${
        isFullscreen
          ? 'h-screen w-screen rounded-none border-0'
          : 'rounded-xl'
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        aria-label={title}
        className={`w-full bg-black object-contain ${
          isFullscreen
            ? 'min-h-0 flex-1'
            : 'aspect-video'
        }`}
        style={{
          height: isFullscreen ? '100%' : undefined,
          flex: isFullscreen ? '1 1 0%' : undefined,
        }}
        preload="metadata"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration)
        }
        onEnded={() => setIsPlaying(false)}
      >
        Your browser does not support HTML video.
      </video>

      <div className="shrink-0 space-y-3 bg-ink p-4 text-paper">
        <div className="flex items-center gap-3 text-xs">
          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) =>
              changeProgress(Number(event.target.value))
            }
            aria-label="Video progress"
            className="min-w-0 flex-1 accent-white"
          />

          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => seek(-10)}
              aria-label="Rewind 10 seconds"
              title="Rewind 10 seconds"
            >
              <Rewind size={20} />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>

            <button
              type="button"
              onClick={() => seek(10)}
              aria-label="Forward 10 seconds"
              title="Forward 10 seconds"
            >
              <FastForward size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(event) =>
                changeVolume(Number(event.target.value))
              }
              aria-label="Volume"
              className="w-20 accent-white"
            />

            <button
              type="button"
              onClick={() => changeVolume(volume > 0 ? 0 : 1)}
              aria-label={volume > 0 ? 'Mute' : 'Unmute'}
            >
              {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize size={19} />
              ) : (
                <Maximize size={19} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
