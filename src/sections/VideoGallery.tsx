
import PageSection from '../components/PageSection';
import SectionHeader, { titleId } from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import VideoPlayer from '../components/VideoPlayer';
import videosData from '../content/videos.json';

type VideoItem = {
  id: string;
  title: string;
  video?: string;
  googleDriveUrl?: string;
};

const videos = videosData as VideoItem[];

function getGoogleDriveEmbedUrl(url: string): string | null {
  try {
    const parsedUrl = new URL(url);

    if (
      parsedUrl.hostname !== 'drive.google.com' ||
      parsedUrl.protocol !== 'https:'
    ) {
      return null;
    }

    const match = parsedUrl.pathname.match(
      /\/file\/d\/([a-zA-Z0-9_-]+)/
    );

    if (!match) return null;

    const fileId = match[1];

    return `https://drive.google.com/file/d/${fileId}/preview`;
  } catch {
    return null;
  }
}

export default function VideoGallery() {
  return (
    <PageSection
      id="project-videos"
      labelledBy={titleId('Project Videos')}
      tone="alt"
    >
      <SectionHeader
        no="10"
        eyebrow="Project Videos"
        title="Visuals in motion."
      />

      <div className="space-y-10">
        {videos.length > 0 ? (
          videos.map((item, index) => {
            const driveEmbedUrl = item.googleDriveUrl
              ? getGoogleDriveEmbedUrl(item.googleDriveUrl)
              : null;

            return (
              <Reveal key={item.id} delay={index * 0.08}>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-ink">
                    {item.title}
                  </h3>

                  {item.video ? (
                    <VideoPlayer
                      src={item.video}
                      title={item.title}
                    />
                  ) : driveEmbedUrl ? (
                    <div className="aspect-video overflow-hidden rounded-xl border border-line bg-black">
                      <iframe
                        src={driveEmbedUrl}
                        title={item.title}
                        className="h-full w-full"
                        allow="autoplay"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <p className="text-muted">
                      Video is not available. Please check the video link.
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })
        ) : (
          <p className="text-muted">
            Project videos will be added here soon.
          </p>
        )}
      </div>
    </PageSection>
  );
}
