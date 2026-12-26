
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="space-x-3">
      <h2 className="text-xl font-bold">
        Count: {count}
      </h2>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        +
      </button>

      <button
        onClick={() => setCount(count > 0 ? count - 1 : 0)}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        -
      </button>

      <button
        onClick={() => setCount(0)}
        className="bg-gray-500 text-white px-4 py-2 rounded"
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;
