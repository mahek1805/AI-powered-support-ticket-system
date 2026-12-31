
import { useEffect, useState } from "react";

// Live Clock Component
function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    console.log("Clock started");

    const id = setInterval(() => {
      setNow(new Date());
      console.log("Clock tick");
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(id);
      console.log("Clock stopped");
    };
  }, []);

  return (
    <p className="text-3xl font-bold text-blue-600">
      {now.toLocaleTimeString()}
    </p>
  );
}

// Main App Component
function App() {
  const [text, setText] = useState("");
  const [showClock, setShowClock] = useState(true);

  // Browser tab title follows input
  useEffect(() => {
    document.title =
      text.trim() === "" ? "React Drill" : text;
  }, [text]);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6 text-center">
          React useEffect Practice
        </h1>

        {/* Live Clock */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            1. Live Clock
          </h2>

          <button
            onClick={() => setShowClock(!showClock)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg mb-4"
          >
            {showClock ? "Hide Clock" : "Show Clock"}
          </button>

          {showClock && <Clock />}
        </section>

        <hr className="my-6" />

        {/* Title Follower */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            2. Title Follower
          </h2>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something here..."
            className="w-full border border-gray-300 rounded-lg p-3"
          />

          <p className="mt-3 text-gray-600">
            Browser title:{" "}
            <strong>
              {text.trim() === "" ? "React Drill" : text}
            </strong>
          </p>
        </section>

        <hr className="my-6" />

        {/* Dependency Information */}
        <section>
          <h2 className="text-xl font-semibold mb-3">
            3. useEffect Information
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              Empty dependency array [] runs once after mounting.
            </li>
            <li>
              [text] runs when text changes.
            </li>
            <li>
              Cleanup stops the interval when Clock unmounts.
            </li>
          </ul>
        </section>

      </div>
    </main>
  );
}

export default App;
