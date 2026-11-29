import Phaser from "phaser";
import {
    GRID_X,
    GRID_Y,
    GRID_ROWS,
    CELL_HEIGHT
} from "../constants.ts";
import { SETTINGS } from "../config/settings.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

export class Stronghold extends Phaser.GameObjects.Sprite {
    health: number;

    private maxHealth: number;
    private healthFrame: Phaser.GameObjects.Image;
    private healthBar: Phaser.GameObjects.Rectangle;
    private healthText: Phaser.GameObjects.Text;
    private healthLabel: Phaser.GameObjects.Text;

    // Set up the stronghold.
    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        texture: string
    ) {
        super(scene, x, y, texture);

        scene.add.existing(this);

        // Stronghold health remains unchanged
        this.health = SETTINGS.stronghold.startingHealth;
        this.maxHealth = this.health;
 
       
        this.setDepth(2);

         // Health bar
        const meterX = GRID_X - 42;
        const meterY = GRID_Y + 220;

        // Health label
        this.healthLabel = scene.add.text(meterX, meterY - 128, "BASE", {
            fontSize: "14px", color: "#ffffff",
        }).setOrigin(0.5).setDepth(20);

        this.healthFrame = scene.add.image(meterX, meterY, "stronghold-hp-frame")
            .setDisplaySize(232, 28).setAngle(-90).setDepth(20);
        this.healthBar = scene.add.rectangle(meterX, meterY + 99, 7, 198, 0x75e8fa)
            .setOrigin(0.5, 1).setDepth(21);

        // Health text
        this.healthText = scene.add.text(GRID_X - 113, GRID_Y + GRID_ROWS * CELL_HEIGHT + 18, "", {
            fontSize: "16px", color: "#ffffff"
        }).setOrigin(0.5).setDepth(20);

        this.updateHealthBar();
    }

    // Update the health bar.
    private updateHealthBar() {
        const ratio = this.maxHealth > 0
            ? Phaser.Math.Clamp(this.health / this.maxHealth, 0, 1)
            : 0;
        this.healthBar.setScale(1, ratio).setVisible(ratio > 0);
        let color = 0x75e8fa;
        if (ratio <= 0.3) {
            color = 0xff6678;
        } else if (ratio <= 0.6) {
            color = 0xffb759;
        }
        this.healthBar.setFillStyle(color);
        this.healthText.setText(`${this.health} / ${this.maxHealth} HP`);
    }

    // All five lanes share one Stronghold collision boundary
    getCollisionBounds(): Phaser.Geom.Rectangle {
        return new Phaser.Geom.Rectangle(
            GRID_X - 15,
            GRID_Y,
            15,
            GRID_ROWS * CELL_HEIGHT
        );
    }

    // Reduce health when this object is hit.
    takeDamage(amount: number) {
        if (this.health <= 0) {
            return;
        }

        
    // Play sound when Stronghold takes damage
    if (amount > 0) {
    SoundManager.play(this.scene, "sfx_stronghold_hit");
    }

    this.health -= amount;
        this.health = Math.max(0, this.health);

        this.updateHealthBar();


        if (this.health <= 0) {

            this.scene.events.emit("stronghold-destroyed");
        }
    }

    // Clean up this object when it is removed.
    destroy(fromScene?: boolean) {
        this.healthFrame?.destroy();
        this.healthBar?.destroy();
        this.healthText?.destroy();
        this.healthLabel?.destroy();

        super.destroy(fromScene);
    }
}
