import { useState } from "react";
import LikeButton from "./components/LikeButton";
import Counter from "./components/Counter";
import NameSwapper from "./components/NameSwapper";

function App() {
  const [count, setCount] = useState(0);
const [open, setOpen] = useState(false);
const [openFaq2, setOpenFaq2] = useState(false);
const [openFaq3, setOpenFaq3] = useState(false);
function handleReset() {
  setCount(0);
}
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-3xl font-bold text-center mb-8">
        React useState Practice
      </h1>

      <div className="space-y-8">

        <section>
          <h2 className="text-xl font-bold mb-3">
            Like Button
          </h2>
          <LikeButton />
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">
            Counter
          </h2>
          <Counter />
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">
            Name Swapper
          </h2>
          <NameSwapper />
        </section>
        <section>
  <h2>Event Object Drill</h2>

  <button
    onClick={(event) => {
      console.log(event.type, event.clientX);
    }}
  >
    Click Me
  </button>
</section>

<section>
  <h2>Functional Update Counter</h2>

  <h3>Count: {count}</h3>

  <button
    onClick={() => {
      setCount((c) => c + 1);
      setCount((c) => c + 1);
    }}
  >
    Add +2
  </button>

  <button onClick={() => setCount(0)}>
    Reset
  </button>
</section>
<section>
  <h2>Frequently Asked Questions</h2>

  <div>
    <button onClick={() => setOpen((o) => !o)}>
      What is React? {open ? "▲" : "▼"}
    </button>

    {open && <p>React is a JavaScript library.</p>}
  </div>

  <div>
    <button onClick={() => setOpenFaq2((o) => !o)}>
      What is JSX? {openFaq2 ? "▲" : "▼"}
    </button>

    {openFaq2 && <p>JSX is a syntax extension for JavaScript.</p>}
  </div>

  <div>
    <button onClick={() => setOpenFaq3((o) => !o)}>
      What is useState? {openFaq3 ? "▲" : "▼"}
    </button>

    {openFaq3 && <p>useState is a React Hook.</p>}
  </div>
</section>

      </div>
    </div>
  );
}

export default App;
