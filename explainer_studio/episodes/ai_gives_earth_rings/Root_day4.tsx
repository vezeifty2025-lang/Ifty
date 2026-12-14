import { Composition } from "remotion";
import { ExplainerVideo16x9 } from "./ExplainerVideo16x9";
import { Thumbnail } from "./Thumbnail";
import { ISSVideo } from "./ISSVideo";
import { ThumbISS } from "./ThumbISS";
import { RingsVideo, RINGS_FRAMES } from "./RingsVideo";
import { GravityVideo, GRAV_FRAMES } from "./GravityVideo";
import { ThumbRings, ThumbGravity } from "./ThumbsDay4";
// durationInFrames = ceil(45.878 * 30) + 15
export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="ExplainerVideo16x9" component={ExplainerVideo16x9} fps={30} durationInFrames={1392} width={1920} height={1080} />
  <Composition id="Thumbnail16x9" component={Thumbnail} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="ISSVideo" component={ISSVideo} fps={30} durationInFrames={1236} width={1920} height={1080} />
  <Composition id="ThumbISS" component={ThumbISS} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="RingsVideo" component={RingsVideo} fps={30} durationInFrames={RINGS_FRAMES} width={1920} height={1080} />
  <Composition id="GravityVideo" component={GravityVideo} fps={30} durationInFrames={GRAV_FRAMES} width={1920} height={1080} />
  <Composition id="ThumbRings" component={ThumbRings} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="ThumbGravity" component={ThumbGravity} fps={30} durationInFrames={1} width={1920} height={1080} />
  </>
);
