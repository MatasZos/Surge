import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { Enemy } from "./Enemy.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

export class HijackerEnemy extends Enemy {
    private phase: "waiting" | "descending" | "grabbing" | "awaitingRemoval" | "ascending" | "escaped" = "waiting";
    private targetY = 0;
    private grabElapsedMs = 0;

    onGrabReady?: (hijacker: HijackerEnemy) => void;

    // Set up the hijacker enemy.
    constructor(scene: Phaser.Scene, x: number, y: number, health = SETTINGS.enemies.hijacker.health) {
        // Hijackers do not walk horizontally or deal melee damage.
        super(scene, x, y, "hijacker", health, 0, 0);
        this.setTint(0xbda7ad);

        if (!scene.anims.exists("enemy-hijacker-hover")) {
            scene.anims.create({
                key: "enemy-hijacker-hover",
                frames: scene.anims.generateFrameNumbers("hijacker", { start: 0, end: 3 }),
                frameRate: 12,
                repeat: -1,
            });
        }
        this.play("enemy-hijacker-hover");
    }

    // Start descending towards the selected defender
    startDescent(targetX: number, targetY: number): void {
        if (!this.active || this.phase !== "waiting") return;

        this.x = targetX;
        this.targetY = targetY;
        this.grabElapsedMs = 0;
        this.phase = "descending";
    }

    // Run the hijacker's behaviour steps.
    updateHijacker(delta: number): void {
        if (!this.active) return;

        const seconds = delta / 1000;

        // Move down towards the defender
        if (this.phase === "descending") {
            this.y = Math.min(
                this.targetY,
                this.y + SETTINGS.enemies.hijacker.descentSpeed * seconds
            );

            // Start grabbing when the Hijacker reaches the defender
            if (this.y >= this.targetY) {
                this.phase = "grabbing";
                this.grabElapsedMs = 0;
                this.setTint(0xffc2ad);
            }

        } else if (this.phase === "grabbing") {
            this.grabElapsedMs += delta;

            // Wait 1 second before stealing
            if (this.grabElapsedMs >= SETTINGS.enemies.hijacker.grabDelayMs) {
                this.phase = "awaitingRemoval";

                // Play grab sound once
                SoundManager.play(this.scene, "sfx_hijacker_grab");

                // Tell the stealing system to remove the defender
                this.onGrabReady?.(this);
            }

        } else if (this.phase === "ascending") {
            // Fly upwards after stealing
            this.y -= SETTINGS.enemies.hijacker.ascentSpeed * seconds;

            if (this.y < -80) {
                this.phase = "escaped";
                this.destroy();
                return;
            }
        }

        super.move(0);
    }

    // Escape after the defender has been stolen
    beginEscape(): void {
        if (!this.active || this.phase !== "awaitingRemoval") return;

        this.phase = "ascending";
        this.setTint(0xbda7ad);
    }

    // Escape if the target disappears before stealing
    cancelGrab(): void {
        if (!this.active || this.phase === "ascending" || this.phase === "escaped") return;

        this.phase = "ascending";
        this.setTint(0xbda7ad);
    }
}
