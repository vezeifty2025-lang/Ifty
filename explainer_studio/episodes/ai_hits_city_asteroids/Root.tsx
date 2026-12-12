import { Composition } from "remotion";
import { StomachVideo, STOMACH_FRAMES } from "./StomachVideo";
import { AsteroidVideo, ASTEROID_FRAMES } from "./AsteroidVideo";
import { ThumbStomach, ThumbAsteroid } from "./ThumbsWhatIf";
export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="StomachVideo" component={StomachVideo} fps={30} durationInFrames={STOMACH_FRAMES} width={1920} height={1080} />
  <Composition id="AsteroidVideo" component={AsteroidVideo} fps={30} durationInFrames={ASTEROID_FRAMES} width={1920} height={1080} />
  <Composition id="ThumbStomach" component={ThumbStomach} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="ThumbAsteroid" component={ThumbAsteroid} fps={30} durationInFrames={1} width={1920} height={1080} />
  </>
);
