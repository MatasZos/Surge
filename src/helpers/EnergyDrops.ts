import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { SoundManager } from "./SoundManager.ts";

export class EnergyDrops {

    // Set up the energy drops.
    constructor(private scene: Phaser.Scene) {}

    // Set up this part of the game.
    setup(): void {
        this.scene.events.on("enemy-killed", this.dropEnergy, this);

        this.scene.events.once(
            Phaser.Scenes.Events.SHUTDOWN,
            () => {
                this.scene.events.off("enemy-killed", this.dropEnergy, this);
            }
        );
    }

    // Drop energy onto the battlefield.
    private dropEnergy(x: number, y: number): void {

        // Chance to drop energy from CSV
        if (Math.random() >= SETTINGS.energy.enemyDropChance) {
            return;
        }

        const energy = this.scene.add.image(x, y, "energy");

        // Play sound when energy appears
        SoundManager.play(this.scene, "sfx_energy_spawn");

        energy.setDisplaySize(35, 35);
        energy.setDepth(15);
        energy.setInteractive({ useHandCursor: true });

        // Collect energy when clicked
        energy.on("pointerdown", () => {
            if (!energy.active) return;

            this.scene.events.emit( "energy-collected",SETTINGS.energy.enemyDropValue, energy.x, energy.y);
            energy.destroy();
        });

        // Remove uncollected energy
        this.scene.time.delayedCall(
            SETTINGS.energy.pickupLifetimeMs,
            () => {
                if (energy.active) {
                    energy.destroy();
                }
            }
        );
    }
}
