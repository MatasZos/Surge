import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";

export class EnemyProjectile extends Phaser.GameObjects.Rectangle {

    damage = SETTINGS.enemies.ranged.projectileDamage;
    speed = SETTINGS.enemies.ranged.projectileSpeed;
    private armSprite?: Phaser.GameObjects.Sprite;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y, 16, 5, 0x00aaff);

        scene.add.existing(this);
        this.setDepth(10);

        scene.events.emit("enemy-projectile-created", this);
    }

    useOverlordArm(): void {
        this.setVisible(false);
        this.armSprite = this.scene.add.sprite(this.x + 22, this.y, "overlord-arm", 0).setOrigin(0.5, 0.38).setScale(0.8).setFlipX(true).setDepth(this.depth).play("overlord-arm-flight");
    }

    move(delta: number) {
        this.x -= this.speed * (delta / 1000);
        this.armSprite?.setPosition(this.x + 22, this.y);

        if (this.x < 0) {
            this.destroy();
        }
    }
    override destroy(fromScene?: boolean): void {
        this.armSprite?.destroy();
        super.destroy(fromScene);
    }
}
