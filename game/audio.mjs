// audio.mjs - WebAudio generated sounds and music

export class Audio {
    constructor() {
        this.ctx = null;
        this.musicPlaying = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playTone(frequency, duration, type = 'sine', volume = 0.1) {
        if (!this.ctx) {
            this.init();
        }

        const oscillator = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, this.ctx.currentTime);

        gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        oscillator.start(this.ctx.currentTime);
        oscillator.stop(this.ctx.currentTime + duration);
    }

    playHarvestSound() {
        this.playTone(400, 0.1, 'square', 0.05);
        setTimeout(() => this.playTone(600, 0.1, 'square', 0.05), 50);
    }

    playCraftSound() {
        this.playTone(300, 0.15, 'sine', 0.08);
        setTimeout(() => this.playTone(500, 0.15, 'sine', 0.08), 100);
    }

    playDamageSound() {
        this.playTone(150, 0.3, 'sawtooth', 0.1);
    }

    playEatSound() {
        this.playTone(800, 0.05, 'sine', 0.03);
    }

    playAmbientMusic() {
        if (this.musicPlaying || !this.ctx) {
            return;
        }

        this.musicPlaying = true;
        const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];
        let noteIndex = 0;

        const playNextNote = () => {
            if (!this.musicPlaying) {
                return;
            }

            const note = notes[noteIndex % notes.length];
            this.playTone(note, 0.5, 'sine', 0.05);

            noteIndex++;
            setTimeout(playNextNote, 500);
        };

        playNextNote();
    }

    stopAmbientMusic() {
        this.musicPlaying = false;
    }

    update(deltaTime) {
        // Update audio if needed
    }
}
