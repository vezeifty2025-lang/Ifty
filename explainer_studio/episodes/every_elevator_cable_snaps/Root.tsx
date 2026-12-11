import { Composition } from "remotion";
import { ElevatorVideo } from "./ElevatorVideo";
import { LightningVideo } from "./LightningVideo";
import { ThumbElevator, ThumbLightning } from "./Thumbs3";
// elevator: VO 47.6 s + end card -> 51.0 s ; lightning: VO 48.7 s + end card -> 52.0 s
export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="ElevatorVideo" component={ElevatorVideo} fps={30} durationInFrames={1530} width={1920} height={1080} />
  <Composition id="LightningVideo" component={LightningVideo} fps={30} durationInFrames={1560} width={1920} height={1080} />
  <Composition id="ThumbElevator" component={ThumbElevator} fps={30} durationInFrames={1} width={1920} height={1080} />
  <Composition id="ThumbLightning" component={ThumbLightning} fps={30} durationInFrames={1} width={1920} height={1080} />
  </>
);
