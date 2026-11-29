import Phaser from "phaser";
import { SoundManager } from "./SoundManager.ts";

export class BossMusic {
    private music?: Phaser.Sound.BaseSound;

    // Set up the boss music.
    constructor(private scene: Phaser.Scene) {}

    // Start the boss music.
    start(): void {
        this.scene.sound.getAll("backgroundMusic").forEach(sound => {
            sound.stop();
        });

        if (!this.scene.cache.audio.exists("bossMusic")) return;

        this.stop();

        this.music = SoundManager.createLoop(this.scene, "bossMusic");
        this.music?.play();
        
    }

    // Stop the boss music.
    stop(): void {
        if (this.music) {
            this.music.stop();
            this.music.destroy();
            this.music = undefined;
        }
    }
}
