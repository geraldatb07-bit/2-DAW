const scale = [261.63, 293.66, 349.23, 392, 440, 523.25];
const noteLength = 0.2;
const noteSpacing = 0.24;
const noteCount = 20;

export interface GeneratedTuneController {
    setVolume: (volume: number) => void;
    stop: () => void;
}

export function playGeneratedTune(initialVolume: number): GeneratedTuneController {
    const audioContext = new AudioContext();
    const masterVolume = audioContext.createGain();
    masterVolume.gain.setValueAtTime(initialVolume, audioContext.currentTime);
    masterVolume.connect(audioContext.destination);

    const phraseDuration = noteCount * noteSpacing;
    const playPhrase = () => {
        const startTime = audioContext.currentTime + 0.05;
        const notes = Array.from(
            { length: noteCount },
            () => scale[Math.floor(Math.random() * scale.length)]
        );

        notes.forEach((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const volume = audioContext.createGain();
            const noteStart = startTime + index * noteSpacing;

            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(frequency, noteStart);
            volume.gain.setValueAtTime(0.0001, noteStart);
            volume.gain.exponentialRampToValueAtTime(0.08, noteStart + 0.02);
            volume.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteLength);
            oscillator.connect(volume);
            volume.connect(masterVolume);
            oscillator.start(noteStart);
            oscillator.stop(noteStart + noteLength);
        });
    };

    playPhrase();
    const timer = window.setInterval(playPhrase, phraseDuration * 1000);

    let stopped = false;
    const stop = () => {
        if (stopped) {
            return;
        }

        stopped = true;
        window.clearInterval(timer);
        void audioContext.close();
    };

    return {
        setVolume(volume: number) {
            if (!stopped) {
                const normalizedVolume = Math.max(0, Math.min(1, volume));
                masterVolume.gain.setTargetAtTime(
                    normalizedVolume,
                    audioContext.currentTime,
                    0.03
                );
            }
        },
        stop
    };
}
