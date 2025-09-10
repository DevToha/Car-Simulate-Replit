import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "ready" | "playing" | "ended";

interface GameState {
  phase: GamePhase;
  score: number;
  collectedCheckpoints: Set<number>;
  totalCheckpoints: number;
  
  // Actions
  start: () => void;
  restart: () => void;
  end: () => void;
  collectCheckpoint: (checkpointId: number) => void;
  incrementScore: (points: number) => void;
}

export const useGame = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    phase: "ready",
    score: 0,
    collectedCheckpoints: new Set(),
    totalCheckpoints: 5,
    
    start: () => {
      set((state) => {
        // Only transition from ready to playing
        if (state.phase === "ready") {
          return { phase: "playing" };
        }
        return {};
      });
    },
    
    restart: () => {
      set(() => ({ 
        phase: "ready", 
        score: 0, 
        collectedCheckpoints: new Set() 
      }));
    },
    
    end: () => {
      set((state) => {
        // Only transition from playing to ended
        if (state.phase === "playing") {
          return { phase: "ended" };
        }
        return {};
      });
    },
    
    collectCheckpoint: (checkpointId: number) => {
      const { collectedCheckpoints } = get();
      if (!collectedCheckpoints.has(checkpointId)) {
        const newCollectedCheckpoints = new Set(collectedCheckpoints);
        newCollectedCheckpoints.add(checkpointId);
        
        set((state) => ({ 
          collectedCheckpoints: newCollectedCheckpoints,
          score: state.score + 100 // 100 points per checkpoint
        }));
        
        // Auto-complete game if all checkpoints collected
        if (newCollectedCheckpoints.size >= get().totalCheckpoints) {
          setTimeout(() => {
            set({ phase: "ended" });
          }, 1000);
        }
      }
    },
    
    incrementScore: (points: number) => {
      set((state) => ({ score: state.score + points }));
    }
  }))
);
