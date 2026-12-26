import * as Spinners from "react-spinners";

const { SpinnersProvider: _, ...loaders } = Spinners;

export default function Home() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: 40,
        padding: 40,
      }}
    >
      {Object.entries(loaders).map(([name, Loader]) => (
        <div key={name}>
          <p>{name}</p>
          <Loader />
        </div>
      ))}
    </div>
  );
}
