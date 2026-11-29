import type Phaser from "phaser";

// Create the projectile visual.
export function createProjectileVisual(scene: Phaser.Scene, color: number, direction: number): Phaser.GameObjects.Graphics {
    const bolt = scene.add.graphics().setDepth(10).setScale(direction, 1);

    bolt.fillStyle(0x101622);
    bolt.fillRoundedRect(-16, -4, 32, 8, 3);
    bolt.fillStyle(color);
    bolt.fillRoundedRect(-15, -3, 30, 6, 3);
    bolt.fillStyle(0xfff8ea);
    bolt.fillRect(4, -1, 9, 2);

    return bolt;
}
