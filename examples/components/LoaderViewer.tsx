import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from "react";

import ColorPicker from "./ColorPicker";
import type { ControlValues } from "./Controls";
import { CheckIcon, CopyIcon } from "./Icons";
import { buildSnippet, sizeProps } from "../loaderProps";
import { useCopied } from "../useCopied";

interface LoaderViewerProps {
  name: string;
  Spinner: ComponentType<any>;
  names: string[];
  settings: ControlValues;
  onChange: (values: Partial<ControlValues>) => void;
  onClose: () => void;
}

/** Colors a snippet from `buildSnippet`: strings, numbers, keywords, loader names and props. */
function highlight(code: string) {
  return code.split(/("[^"]*"|\b[\d.]+\b|\w+)/).map((token, index) => {
    let type = "";
    if (token.startsWith('"')) type = "string";
    else if (/^\d/.test(token)) type = "number";
    else if (/^(import|from)$/.test(token)) type = "keyword";
    else if (/^[A-Z]/.test(token)) type = "component";
    else if (/^\w/.test(token)) type = "prop";

    return type ? (
      <span key={index} className={`token-${type}`}>
        {token}
      </span>
    ) : (
      token
    );
  });
}

/** A full-screen view of one loader, with a control for each of its props. */
function LoaderViewer({ name, Spinner, names, settings, onChange, onClose }: LoaderViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sizes, setSizes] = useState(() => sizeProps(name, settings.scale));
  const [copied, copy] = useCopied();
  const snippet = buildSnippet(name, settings, sizes);
  const index = names.indexOf(name);

  useEffect(() => dialogRef.current?.showModal(), []);

  // Replaces the history entry, so Back returns to the grid.
  function go(offset: number) {
    location.replace(`#${names.at((index + offset) % names.length)}`);
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Arrow keys move the sliders and the text cursor.
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  }

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-label={name}
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <header className="viewer-header">
        <h2>{name}</h2>
        <span className="search-count">
          {index + 1}/{names.length}
        </span>
        <button type="button" className="reset" onClick={() => dialogRef.current?.close()}>
          Close
        </button>
      </header>

      <div className="card-stage viewer-stage">
        <Spinner color={settings.color} speedMultiplier={settings.speed} {...sizes} />
      </div>

      <div className="viewer-panel">
        <div className="control">
          <span className="control-label">color</span>
          <ColorPicker color={settings.color} onChange={(color) => onChange({ color })} />
        </div>

        {Object.entries(sizeProps(name, 1)).map(([prop, initial]) => (
          <label className="control" key={prop}>
            <span className="control-label">
              {prop} <span className="control-value">{sizes[prop]}</span>
            </span>
            <input
              type="range"
              min={1}
              max={Math.max(20, initial * 3)}
              value={sizes[prop]}
              onChange={(event) => setSizes({ ...sizes, [prop]: Number(event.target.value) })}
            />
          </label>
        ))}

        <label className="control">
          <span className="control-label">
            speedMultiplier <span className="control-value">{settings.speed.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0.25}
            max={3}
            step={0.05}
            value={settings.speed}
            onChange={(event) => onChange({ speed: Number(event.target.value) })}
          />
        </label>

        <div className="viewer-code">
          <pre>{highlight(snippet)}</pre>
          <button
            type="button"
            className={`icon-button${copied ? " is-copied" : ""}`}
            onClick={() => copy(snippet)}
            aria-label={`Copy ${name} JSX`}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>

        <div className="viewer-nav">
          <button type="button" className="reset" onClick={() => go(-1)}>
            ← Previous
          </button>
          <button type="button" className="reset" onClick={() => go(1)}>
            Next →
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default LoaderViewer;
