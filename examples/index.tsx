import { useEffect, useState, type ComponentType, type JSX } from "react";
import { createRoot } from "react-dom/client";

import {
  ControlValues,
  Controls,
  InstallCommand,
  LoaderViewer,
  SpinnerCard,
  ThemeToggle,
} from "./components";
import * as Spinners from "../src/loaders";
import "./styles.css";

const loaders = Object.entries(Spinners) as [string, ComponentType<any>][];

const names = loaders.map(([name]) => name);

/** The loader named in the URL, such as `#ClipLoader`. */
function readSelected() {
  const selected = location.hash.slice(1).toLowerCase();

  return loaders.find(([name]) => name.toLowerCase() === selected);
}

const DEFAULTS: ControlValues = { query: "", color: "#36d7b7", scale: 1, speed: 1 };

/** The controls and the spinner grid. Everything around them is static HTML. */
function Gallery() {
  const [values, setValues] = useState(DEFAULTS);
  const [selected, setSelected] = useState(readSelected);
  const { query, color } = values;

  // The chosen spinner color doubles as the page accent.
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", color);
  }, [color]);

  useEffect(() => {
    const handleHashChange = () => setSelected(readSelected());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function closeViewer() {
    // Setting an empty hash would scroll to the top.
    history.replaceState(null, "", location.pathname + location.search);
    setSelected(undefined);
  }

  const needle = query.trim().toLowerCase();
  const results = loaders.filter(([name]) => name.toLowerCase().includes(needle));

  function update(partial: Partial<ControlValues>) {
    setValues((current) => ({ ...current, ...partial }));
  }

  return (
    <>
      <Controls
        values={values}
        onChange={update}
        onReset={() => setValues(DEFAULTS)}
        resultCount={results.length}
        totalCount={loaders.length}
      />

      {results.length > 0 ? (
        <div className="grid">
          {results.map(([name, Spinner]) => (
            <SpinnerCard key={name} name={name} Spinner={Spinner} settings={values} />
          ))}
        </div>
      ) : (
        <p className="empty">
          No spinner matches “{query}”.{" "}
          <button type="button" className="link-button" onClick={() => update({ query: "" })}>
            Clear search
          </button>
        </p>
      )}

      {selected && (
        <LoaderViewer
          key={selected[0]}
          name={selected[0]}
          Spinner={selected[1]}
          names={names}
          settings={values}
          onChange={update}
          onClose={closeViewer}
        />
      )}
    </>
  );
}

function mount(id: string, element: JSX.Element) {
  const node = document.getElementById(id);

  if (node) {
    createRoot(node).render(element);
  }
}

mount("theme-toggle", <ThemeToggle />);
mount("install", <InstallCommand />);
mount("root", <Gallery />);
