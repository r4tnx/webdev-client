"use client";

import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op = operation) => {
    setError("");
    setResult("");
    const response = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`,
    );
    const data = await response.json();
    if (!response.ok) {
      setError(data.error);
      return;
    }
    setResult(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
  };

  return (
    <div id="wd-calculator">
      <h3>Calculator (Next.js Web API)</h3>
      <label htmlFor="wd-calculator-a" className="me-2">
        A:
      </label>
      <input
        id="wd-calculator-a"
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
        className="mb-2 me-3 rounded border border-neutral-300 px-3 py-1.5"
      />
      <label htmlFor="wd-calculator-b" className="me-2">
        B:
      </label>
      <input
        id="wd-calculator-b"
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
        className="mb-2 me-3 rounded border border-neutral-300 px-3 py-1.5"
      />
      <label htmlFor="wd-calculator-operation" className="me-2">
        Operation:
      </label>
      <select
        id="wd-calculator-operation"
        value={operation}
        onChange={(e) => {
          setOperation(e.target.value);
          calculate(e.target.value);
        }}
        className="mb-2 me-3 rounded border border-neutral-300 bg-white px-3 py-1.5"
      >
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="multiply">×</option>
        <option value="divide">÷</option>
      </select>
      <button
        type="button"
        onClick={() => calculate()}
        id="wd-calculator-click"
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Calculate
      </button>
      <input
        id="wd-calculator-result"
        readOnly
        value={result}
        className="mb-2 block w-full max-w-sm rounded border border-neutral-300 bg-neutral-50 px-3 py-1.5"
      />
      {error && (
        <p id="wd-calculator-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
      <hr />
    </div>
  );
}
