import * as Loaders from "../../src/loaders";

// Sorted because the server and browser builds list exports in different orders.
const entries = Object.entries(Loaders).sort(([a], [b]) => a.localeCompare(b));

export const loaderCount = entries.length;

export function Gallery() {
  return (
    <main>
      {entries.map(([name, Loader]) => (
        <p key={name}>
          <Loader data-loader={name} /> {name}
        </p>
      ))}
    </main>
  );
}
