import { Composition } from "remotion";
import { EarthStopVideo, EARTHSTOP_FRAMES } from "./EarthStopVideo";
import { MoonVideo, MOON_FRAMES } from "./MoonVideo";
import { ThumbEarthStop, ThumbMoon } from "./ThumbsDay3";
export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="EarthStopVideo" component={EarthStopVideo} fps={30} durationInFrames={EARTHSTOP_FRAMES} width={1920} height={1080} />
  <Composition id="MoonVideo" component={MoonVideo} fps={30} durationInFrames={MOON_FRAMES} width={1920} height={1080} />
  <Composition id="ThumbEarthStop" component={ThumbEarthStop} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="ThumbMoon" component={ThumbMoon} fps={30} durationInFrames={1} width={1920} height={1080} />
  </>
);
