
import { useState } from "react";

function FAQCard({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen((o) => !o)}>
        {question} {open ? "▲" : "▼"}
      </button>

      {open && <p>{answer}</p>}
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);

  function handleReset() {
    setCount(0);
  }

  return (
    <main>
      <h1>React Week 2 - Events and State</h1>

      <section>
        <h2>1. Event Object Drill</h2>

        <button
          onClick={(event) => {
            console.log(event);
            console.log(event.type);
            console.log(event.clientX, event.clientY);
          }}
        >
          Click Me
        </button>
      </section>

      <section>
        <h2>2. Functional State Update</h2>

        <h3>Count: {count}</h3>

        {/* Functional updates use the latest state.
            Both updates work, so one click adds 2. */}
        <button
          onClick={() => {
            setCount((c) => c + 1);
            setCount((c) => c + 1);
          }}
        >
          Add +2
        </button>

        <button onClick={handleReset}>
          Reset Count
        </button>
      </section>

      <section>
        <h2>3. Frequently Asked Questions</h2>

        <FAQCard
          question="What is React?"
          answer="React is a JavaScript library."
        />

        <FAQCard
          question="What is JSX?"
          answer="JSX is a syntax extension for JavaScript."
        />

        <FAQCard
          question="What is useState?"
          answer="useState is a React Hook."
        />
      </section>
    </main>
  );
}

export default App;
