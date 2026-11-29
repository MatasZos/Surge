import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { createProjectileVisual } from "./ProjectileVisual.ts";

export class EnemyProjectile extends Phaser.GameObjects.Rectangle {

    damage = SETTINGS.enemies.ranged.projectileDamage;
    speed = SETTINGS.enemies.ranged.projectileSpeed;
    private armSprite?: Phaser.GameObjects.Sprite;
    private bolt: Phaser.GameObjects.Graphics;

    // Set up the enemy projectile.
    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y, 16, 5, 0x00aaff);

        scene.add.existing(this);
        this.setDepth(10).setVisible(false);
        this.bolt = createProjectileVisual(scene, 0xff766e, -1);
        this.bolt.setPosition(x + 8, y + 8);

        scene.events.emit("enemy-projectile-created", this);
    }

    // Use the boss arm for this projectile.
    useOverlordArm(): void {
        this.bolt.setVisible(false);
        this.armSprite = this.scene.add.sprite(this.x + 22, this.y, "overlord-arm", 0).setOrigin(0.5, 0.38).setScale(0.8).setFlipX(true).setDepth(this.depth).play("overlord-arm-flight");
    }

    // Move this object across the battlefield.
    move(delta: number) {
        this.x -= this.speed * (delta / 1000);
        this.bolt.setPosition(this.x + 8, this.y + 8);
        this.armSprite?.setPosition(this.x + 22, this.y);

        if (this.x < 0) {
            this.destroy();
        }
    }
    // Clean up this object when it is removed.
    override destroy(fromScene?: boolean): void {
        this.bolt?.destroy();
        this.armSprite?.destroy();
        super.destroy(fromScene);
    }
}
