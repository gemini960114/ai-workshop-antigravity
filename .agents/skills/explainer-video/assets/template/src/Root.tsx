import { Composition, Still } from "remotion";
import { BackdropLive } from "./ui";
import { ExplainerVideo, totalFrames } from "./Video";

export const RemotionRoot: React.FC = () => (
  <>
    {/* Render once: node node_modules/@remotion/cli/remotion-cli.js still Backdrop public/img/backdrop.png */}
    <Still id="Backdrop" component={BackdropLive} width={1920} height={1080} />
    <Composition id="Explainer" component={ExplainerVideo} durationInFrames={totalFrames(30)} fps={30} width={1920} height={1080} />
  </>
);
