(() => {
  'use strict';

  let audioContext = null;
  let musicTimer = null;
  let noteIndex = 0;
  const melody = [659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25, 587.33];

  function playNote(frequency) {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.24);
  }

  async function toggleMusic() {
    if (musicTimer) {
      window.clearInterval(musicTimer);
      musicTimer = null;
      musicButton.textContent = '♫ Music: OFF';
      musicButton.setAttribute('aria-pressed', 'false');
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      musicButton.textContent = '♫ Audio unavailable';
      return;
    }

    try {
      audioContext = audioContext || new AudioContextClass();
      if (audioContext.state === 'suspended') await audioContext.resume();
      playNote(melody[noteIndex % melody.length]);
      noteIndex += 1;
      musicTimer = window.setInterval(() => {
        playNote(melody[noteIndex % melody.length]);
        noteIndex += 1;
      }, 270);
      musicButton.textContent = '♫ Music: ON';
      musicButton.setAttribute('aria-pressed', 'true');
    } catch (error) {
      console.error('Could not start the optional chiptune:', error);
      musicButton.textContent = '♫ Try music again';
    }
  }
  musicButton.addEventListener('click', toggleMusic);
})();
