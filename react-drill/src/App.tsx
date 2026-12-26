
import LikeButton from "./components/LikeButton";
import Counter from "./components/Counter";
import NameSwapper from "./components/NameSwapper";

function App() {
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

      </div>
    </div>
  );
}

export default App;
