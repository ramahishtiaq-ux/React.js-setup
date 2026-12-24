import { useState } from "react";

function ThemeSwitcher() {
  const [isNight, setIsNight] = useState(false);

  const switchTheme = () => setIsNight((previous) => !previous);

  const cardStyle = isNight
    ? "bg-gray-900 text-white"
    : "bg-white text-black";

  return (
    <div className={`p-6 rounded-xl shadow ${cardStyle}`}>
      <h2 className="text-xl font-bold mb-4">
        {isNight ? "Night View Active" : "Day View Active"}
      </h2>

      <button
        onClick={switchTheme}
        className="bg-blue-500 text-white p-2 rounded"
      >
        {isNight ? "Switch to Day" : "Switch to Night"}
      </button>
    </div>
  );
}

export default ThemeSwitcher;