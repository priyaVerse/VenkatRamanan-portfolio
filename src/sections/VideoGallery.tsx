
import PageSection from '../components/PageSection';
import SectionHeader, { titleId } from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import VideoPlayer from '../components/VideoPlayer';
import videosData from '../content/videos.json';

type VideoItem = {
  id: string;
  title: string;
  video: string;
};

const videos = videosData as VideoItem[];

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
          videos.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-ink">
                  {item.title}
                </h3>

                <VideoPlayer
                  src={item.video}
                  title={item.title}
                />
              </div>
            </Reveal>
          ))
        ) : (
          <p className="text-muted">
            Project videos will be added here soon.
          </p>
        )}
      </div>
    </PageSection>
  );
}
