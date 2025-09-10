import { useState, useEffect } from "react";

export default function GameUI() {
  const [showInstructions, setShowInstructions] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      color: 'white',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Instructions */}
      {showInstructions && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(0, 0, 0, 0.8)',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          pointerEvents: 'auto'
        }}>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '24px' }}>Car Driving Simulator</h2>
          <div style={{ fontSize: '16px', lineHeight: '1.5' }}>
            <p>🚗 Use <strong>WASD</strong> or <strong>Arrow Keys</strong> to drive</p>
            <p>⬆️ W/↑ - Forward</p>
            <p>⬇️ S/↓ - Backward</p>
            <p>⬅️ A/← - Turn Left</p>
            <p>➡️ D/→ - Turn Right</p>
            <p style={{ marginTop: '15px', fontSize: '14px', color: '#cccccc' }}>
              Avoid obstacles and stay within the boundaries!
            </p>
          </div>
          <button
            onClick={() => setShowInstructions(false)}
            style={{
              marginTop: '15px',
              padding: '8px 16px',
              background: '#ff4444',
              border: 'none',
              borderRadius: '5px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Start Driving
          </button>
        </div>
      )}
      
      {/* Game info */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        padding: '15px',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <div style={{ marginBottom: '5px' }}>🚗 3D Car Simulator</div>
        <div style={{ color: '#cccccc' }}>Navigate around obstacles</div>
      </div>
      
      {/* Controls reminder */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        padding: '10px',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#cccccc'
      }}>
        <div>WASD or Arrow Keys to drive</div>
      </div>
    </div>
  );
}
