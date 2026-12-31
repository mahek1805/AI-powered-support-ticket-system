
import { useState } from "react";

function App() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(10);
  const [people, setPeople] = useState("1");

  // Calculate values during render
  const billNum = Math.max(0, parseFloat(bill) || 0);
  const peopleNum = Math.max(1, parseInt(people) || 1);

  const tip = (billNum * tipPercent) / 100;
  const total = billNum + tip;
  const perPerson = total / peopleNum;

  const tipOptions = [5, 10, 15, 20];

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
          Tip Splitter
        </h1>

        <p className="text-center text-slate-500 mb-8">
          Split your restaurant bill easily!
        </p>

        {/* Bill Amount */}
        <label className="block font-semibold mb-2">
          Bill Amount (₹)
        </label>

        <input
          type="number"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="Enter bill amount"
          className="w-full border rounded-lg p-3 mb-6"
        />

        {/* Tip Percentage */}
        <label className="block font-semibold mb-3">
          Select Tip Percentage
        </label>

        <div className="grid grid-cols-4 gap-2 mb-6">
          {tipOptions.map((option) => (
            <button
              key={option}
              onClick={() => setTipPercent(option)}
              className={`py-3 rounded-lg font-semibold ${
                tipPercent === option
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {option}%
            </button>
          ))}
        </div>

        {/* Number of People */}
        <label className="block font-semibold mb-2">
          Number of People
        </label>

        <input
          type="number"
          min="1"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          className="w-full border rounded-lg p-3 mb-6"
        />

        {/* Results */}
        {billNum > 0 && (
          <div className="bg-blue-50 rounded-xl p-5 space-y-3">

            <h2 className="text-xl font-bold text-slate-800">
              Bill Summary
            </h2>

            <div className="flex justify-between">
              <span>Bill Amount:</span>
              <span>₹{billNum.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Tip ({tipPercent}%):</span>
              <span>₹{tip.toFixed(2)}</span>
            </div>

            <div className="flex justify-between font-semibold">
              <span>Total Bill:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <div className="border-t pt-3">
              <p className="text-slate-600">
                {peopleNum} {peopleNum === 1 ? "person" : "people"}
                {" "}will pay:
              </p>

              <p className="text-3xl font-bold text-blue-600">
                ₹{perPerson.toFixed(2)}
              </p>
              <p className="text-sm text-slate-500">
                Per Person
              </p>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}

export default App;
