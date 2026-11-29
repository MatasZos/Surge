
import Phaser from "phaser";
import { BossEnemy } from "../enemies/BossEnemy.ts";

export class OverlordEffects {
    private shield: Phaser.GameObjects.Graphics;
    private previousPhase = 1;
    private previousShield = false;

    // Set up the overlord effects.
    constructor(
        private scene: Phaser.Scene,
        private boss: BossEnemy
    ) {
        this.shield = scene.add.graphics();
        this.shield.setDepth(boss.depth + 1);
        this.update();
    }

    // Update this object each frame.
    update(): void {
        if (!this.boss.active) {
            this.destroy();
            return;
        }

        const phase = this.boss.phases.phase;
        const shieldActive = this.boss.phases.shieldActive;

        if (
            phase !== this.previousPhase ||
            shieldActive !== this.previousShield
        ) {
            this.scene.tweens.add({
                targets: this.boss.visual,
                alpha: 0.4,
                duration: 150,
                yoyo: true,
                repeat: 2
            });

            this.previousPhase = phase;
            this.previousShield = shieldActive;
        }

        if (shieldActive) {
            this.boss.visual.setTint(0x9adeff);
        } else {
            switch (phase) {
                case 2:
                    this.boss.visual.setTint(0xffe1a8);
                    break;
                case 3:
                    this.boss.visual.setTint(0xffb97f);
                    break;
                case 4:
                    this.boss.visual.setTint(0xff9696);
                    break;
                default:
                    this.boss.visual.clearTint();
            }
        }

        this.shield.clear();

        if (shieldActive) {
            this.shield.lineStyle(5, 0x00ccff, 0.9);

            this.shield.strokeRoundedRect(
                this.boss.visual.x - 80,
                this.boss.visual.y - 78,
                160,
                156,
                16,
            );
        }
    }

    // Clean up this object when it is removed.
    destroy(): void {
        if (this.shield.active) {
            this.shield.destroy();
        }
    }
}
