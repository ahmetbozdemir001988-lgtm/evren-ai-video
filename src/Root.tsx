import {Composition} from "remotion";
import {EvrenAIPromo} from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EvrenAI"
        component={EvrenAIPromo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "EVREN AI",
          subtitle: "Yapay Zekânın Yeni Evreni",
          accentFrom: "#22d3ee",
          accentTo: "#8b5cf6",
        }}
      />
    </>
  );
};
