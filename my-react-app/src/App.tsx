import { useState } from "react";

function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Моё первое React + TypeScript приложение</h1>
      <p>Вы кликнули {clicks} раз</p>
      <button onClick={() => setClicks(clicks + 1)}>Кликни меня!</button>
    </div>
  );
}

export default App;
