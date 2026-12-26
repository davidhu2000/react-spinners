import { createFileRoute } from "@tanstack/react-router";
import * as Loaders from "esm/index";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: 40,
        padding: 40,
      }}
    >
      <div>
        <Loaders.BarLoader />
      </div>
      <div>
        <Loaders.BeatLoader />
      </div>
      <div>
        <Loaders.BounceLoader />
      </div>
      <div>
        <Loaders.BouncingBallLoader />
      </div>
      <div>
        <Loaders.CircleLoader />
      </div>
      <div>
        <Loaders.ClimbingBoxLoader />
      </div>
      <div>
        <Loaders.ClipLoader />
      </div>
      <div>
        <Loaders.ClockLoader />
      </div>
      <div>
        <Loaders.CradleLoader />
      </div>
      <div>
        <Loaders.DotLoader />
      </div>
      <div>
        <Loaders.FadeLoader />
      </div>
      <div>
        <Loaders.GridLoader />
      </div>
      <div>
        <Loaders.HashLoader />
      </div>
      <div>
        <Loaders.HeartbeatLoader />
      </div>
      <div>
        <Loaders.HourglassLoader />
      </div>
      <div>
        <Loaders.MoonLoader />
      </div>
      <div>
        <Loaders.PacmanLoader />
      </div>
      <div>
        <Loaders.PropagateLoader />
      </div>
      <div>
        <Loaders.PuffLoader />
      </div>
      <div>
        <Loaders.PulseLoader />
      </div>
      <div>
        <Loaders.RingLoader />
      </div>
      <div>
        <Loaders.RiseLoader />
      </div>
      <div>
        <Loaders.RotateLoader />
      </div>
      <div>
        <Loaders.ScaleLoader />
      </div>
      <div>
        <Loaders.SkewLoader />
      </div>
      <div>
        <Loaders.SlidingSquaresLoader />
      </div>
      <div>
        <Loaders.SquareLoader />
      </div>
      <div>
        <Loaders.SyncLoader />
      </div>
    </div>
  );
}
