// Let TypeScript resolve React's JSX types when the factory is imported by name.
import type { JSX } from "react";

declare module "react" {
  namespace createElement {
    export { JSX };
  }
}
