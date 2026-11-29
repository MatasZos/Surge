
import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { createProjectileVisual } from "./ProjectileVisual.ts";

export class Projectile extends Phaser.GameObjects.Sprite {

    damage: number = SETTINGS.defenders.shooter.projectileDamage;
    speed: number = SETTINGS.defenders.shooter.projectileSpeed;
    chainShot = false;
    explosiveShot = false;
    private bolt: Phaser.GameObjects.Graphics;

    // Set up the projectile.
    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        color = 0xffd064,
        private visualOffsetY = -9,
    ) {
        super(scene, x, y, "laser");

        scene.add.existing(this);

        // Keep the collision bounds separate from the visible bolt.
        this.setDisplaySize(60, 16).setVisible(false);
        this.bolt = createProjectileVisual(scene, color, 1);
        this.bolt.setPosition(x + 14, y + this.visualOffsetY);

        this.setDepth(10);

        scene.events.emit("projectile-created",this);
    }

    // Move this object across the battlefield.
    move(delta: number) {

        // Move from left to right
        this.x += this.speed * (delta / 1000);
        this.bolt.setPosition(this.x + 14, this.y + this.visualOffsetY);

        if (this.x > this.scene.scale.width + this.displayWidth / 2) {
            this.destroy();
        }
    }

    // Clean up this object when it is removed.
    override destroy(fromScene?: boolean): void {
        this.bolt?.destroy();
        super.destroy(fromScene);
    }
}
