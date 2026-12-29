import React from 'react';
import { Tooltip } from '../../../../components/ui';
import { AudioIcon } from '../../../../lib/icons';

interface DownloadFormatConfigIndicatorProps {
  audioFormat: string | null | undefined;
}

const DownloadFormatConfigIndicator: React.FC<DownloadFormatConfigIndicatorProps> = ({
  audioFormat,
}) => {
  // Show audio icon only when extra/audio-only downloads are enabled:
  // - null or undefined: video only (default, no extra indicator)
  // - 'video_mp3': both video and mp3 → show audio icon
  // - 'mp3_only': mp3 only → show audio icon
  // - 'native_audio': audio only without conversion → show audio icon
  const showAudio = audioFormat === 'video_mp3' || audioFormat === 'mp3_only' || audioFormat === 'native_audio';

  if (!showAudio) return null;

  const label = audioFormat === 'mp3_only'
    ? 'MP3 only downloads'
    : audioFormat === 'native_audio'
      ? 'Audio only downloads (no conversion)'
      : 'Video + MP3 downloads';

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
      }}
      data-testid="download-format-config-indicator"
      role="img"
      aria-label={label}
    >
      <Tooltip title={label} arrow placement="top" enterTouchDelay={0}>
        <AudioIcon
          data-testid="audio-format-icon"
          size={16}
          style={{ color: 'var(--muted-foreground)' }}
        />
      </Tooltip>
    </div>
  );
};

export default DownloadFormatConfigIndicator;
