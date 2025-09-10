import { create } from "zustand";

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  engineSound: HTMLAudioElement | null;
  isMuted: boolean;
  
  // Setter functions
  setBackgroundMusic: (music: HTMLAudioElement) => void;
  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;
  setEngineSound: (sound: HTMLAudioElement) => void;
  
  // Control functions
  toggleMute: () => void;
  playHit: () => void;
  playSuccess: () => void;
  updateEngineSound: (speed: number, isAccelerating: boolean) => void;
  stopEngineSound: () => void;
}

export const useAudio = create<AudioState>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  engineSound: null,
  isMuted: true, // Start muted by default
  
  setBackgroundMusic: (music) => set({ backgroundMusic: music }),
  setHitSound: (sound) => set({ hitSound: sound }),
  setSuccessSound: (sound) => set({ successSound: sound }),
  setEngineSound: (sound) => set({ engineSound: sound }),
  
  toggleMute: () => {
    const { isMuted, engineSound } = get();
    const newMutedState = !isMuted;
    
    // Update muted state and handle engine sound
    if (newMutedState) {
      // Mute - pause engine sound
      if (engineSound && !engineSound.paused) {
        engineSound.pause();
      }
    } else {
      // Unmute - engine will resume on next updateEngineSound call
    }
    
    set({ isMuted: newMutedState });
    
    // Log the change
    console.log(`Sound ${newMutedState ? 'muted' : 'unmuted'}`);
  },
  
  playHit: () => {
    const { hitSound, isMuted } = get();
    if (hitSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Hit sound skipped (muted)");
        return;
      }
      
      // Clone the sound to allow overlapping playback
      const soundClone = hitSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      soundClone.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccess: () => {
    const { successSound, isMuted } = get();
    if (successSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Success sound skipped (muted)");
        return;
      }
      
      successSound.currentTime = 0;
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  },
  
  updateEngineSound: (speed: number, isAccelerating: boolean) => {
    const { engineSound, isMuted } = get();
    if (engineSound && !isMuted) {
      const absSpeed = Math.abs(speed);
      
      // Start the engine sound if it's not playing
      if (engineSound.paused || engineSound.ended) {
        engineSound.loop = true;
        engineSound.volume = 0.1;
        engineSound.play().catch(error => {
          console.log("Engine sound play prevented:", error);
        });
      }
      
      // Adjust volume and pitch based on speed and acceleration
      const baseVolume = 0.1;
      const maxVolume = 0.4;
      const speedVolume = Math.min(absSpeed * 2, 1); // Speed contribution to volume
      const accelerationBoost = isAccelerating ? 0.2 : 0;
      
      engineSound.volume = Math.min(baseVolume + (speedVolume * 0.3) + accelerationBoost, maxVolume);
      
      // Adjust playback rate for pitch (engine RPM simulation)
      const basePitch = 0.8;
      const maxPitch = 1.5;
      const speedPitch = Math.min(absSpeed * 2, 1);
      engineSound.playbackRate = basePitch + (speedPitch * (maxPitch - basePitch));
    }
  },
  
  stopEngineSound: () => {
    const { engineSound } = get();
    if (engineSound && !engineSound.paused) {
      engineSound.pause();
      engineSound.currentTime = 0;
    }
  }
}));
