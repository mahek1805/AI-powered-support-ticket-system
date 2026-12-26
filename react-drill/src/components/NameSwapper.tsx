
import { useState } from "react";

function NameSwapper() {
  const [name, setName] = useState("Aisha");

  return (
    <div>
      <h2 className="text-xl font-bold">
        Name: {name}
      </h2>

      <button
        onClick={() =>
          setName(name === "Aisha" ? "Rohit" : "Aisha")
        }
        className="bg-purple-500 text-white px-4 py-2 rounded"
      >
        Swap Name
      </button>
    </div>
  );
}

export default NameSwapper;
