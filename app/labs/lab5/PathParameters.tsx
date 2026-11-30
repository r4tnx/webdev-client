"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const link =
  "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline";

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-path-parameters">
      <h3>Path Parameters</h3>
      <input
        className="mb-2 me-2 rounded border border-neutral-300 px-3 py-1.5"
        value={a}
        onChange={(e) => setA(e.target.value)}
        id="wd-path-parameter-a"
      />
      <input
        className="mb-2 rounded border border-neutral-300 px-3 py-1.5"
        value={b}
        onChange={(e) => setB(e.target.value)}
        id="wd-path-parameter-b"
      />
      <div className="flex flex-wrap gap-2">
        <a id="wd-path-parameter-add" className={link} href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-path-parameter-subtract" className={link} href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-path-parameter-multiply" className={link} href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
          Multiply {a} × {b}
        </a>
        <a id="wd-path-parameter-divide" className={link} href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
          Divide {a} ÷ {b}
        </a>
      </div>
      <hr />
    </div>
  );
}
