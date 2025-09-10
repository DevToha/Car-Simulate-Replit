import { Suspense } from "react";
import CarSimulator from "./components/CarSimulator";
import "@fontsource/inter";

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Suspense fallback={
        <div className="flex items-center justify-center w-full h-full bg-gray-900 text-white">
          <div className="text-xl">Loading Car Simulator...</div>
        </div>
      }>
        <CarSimulator />
      </Suspense>
    </div>
  );
}

export default App;
