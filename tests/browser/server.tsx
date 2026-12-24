import { StrictMode, Suspense } from "react";
import ReactDOMServer from "react-dom/server";
import { Gallery } from "./Gallery";

const pending = new Promise(() => {});

function Pending(): never {
  throw pending;
}

export function renderGallery() {
  return ReactDOMServer.renderToString(
    <StrictMode>
      <Gallery />
    </StrictMode>
  );
}

export function streamFallback(response: NodeJS.WritableStream) {
  const stream = ReactDOMServer.renderToPipeableStream(
    <div>
      <Suspense fallback={<Gallery />}>
        <Pending />
      </Suspense>
    </div>,
    { onShellReady: () => stream.pipe(response), onError: () => {} }
  );
  return stream;
}
