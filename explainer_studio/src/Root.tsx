import { Composition } from "remotion";
import { ExplainerVideo16x9 } from "./ExplainerVideo16x9";
import { Thumbnail } from "./Thumbnail";
import { ISSVideo } from "./ISSVideo";
import { ThumbISS } from "./ThumbISS";
// durationInFrames = ceil(45.878 * 30) + 15
export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="ExplainerVideo16x9" component={ExplainerVideo16x9} fps={30} durationInFrames={1392} width={1920} height={1080} />
  <Composition id="Thumbnail16x9" component={Thumbnail} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="ISSVideo" component={ISSVideo} fps={30} durationInFrames={1236} width={1920} height={1080} />
  <Composition id="ThumbISS" component={ThumbISS} fps={30} durationInFrames={1} width={1920} height={1080} />
  </>
);
