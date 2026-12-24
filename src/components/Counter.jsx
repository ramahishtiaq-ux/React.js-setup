import { useState } from "react";

function TallyBox() {
  const [total, setTotal] = useState(0);

  const addOne = () => setTotal(total + 1);
  const removeOne = () => setTotal(total - 1);
  const startOver = () => setTotal(0);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold">Tally Tracker</h2>

      <h3 className="text-2xl my-4">Current Score: {total}</h3>

      <button
        onClick={removeOne}
        className="bg-red-500 text-white p-2 rounded mr-2"
      >
        Minus One
      </button>

      <button
        onClick={startOver}
        className="bg-gray-500 text-white p-2 rounded mr-2"
      >
        Start Over
      </button>

      <button
        onClick={addOne}
        className="bg-blue-500 text-white p-2 rounded"
      >
        Add One
      </button>
    </div>
  );
}

export default TallyBox;