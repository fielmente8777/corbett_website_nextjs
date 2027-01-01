import { Section } from "../sectionComponants";
import { LazyLoadedVideo } from "../Video";

interface Props {
  video: {
    src: string;
    poster: string;
  };
}

const VideoBanner: React.FC<Props> = ({ video }) => {
  return (
    <Section defaultPadding={false} className="lg:px-6 px-4">
      <div className="overflow-hidden rounded-2xl md:rounded-4xl md:aspect-4/1.75 aspect-video">
        <LazyLoadedVideo
          src={video.src}
          poster={video.poster}
          muted
          autoPlay
          loop
          priority
        />
      </div>
    </Section>
  );
};

export default VideoBanner;
