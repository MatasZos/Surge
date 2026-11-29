import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { BossEnemy } from "../enemies/BossEnemy.ts";
import { Defender } from "../defenders/Defender.ts";
import { Grid } from "../grid/Grid.ts";
import { getRowCenterY } from "../grid/GridPosition.ts";
import {
    GRID_ROWS,
    GRID_COLS,
    GRID_X,
    CELL_WIDTH,
    CELL_HEIGHT
} from "../constants.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

export class OverlordLaser {
    private cooldown = 0;
    private charging = false;
    private chargeTimer = 0;
    private targetRow = 0;
    private warning?: Phaser.GameObjects.Rectangle;

    // Set up the overlord laser.
    constructor(
        private scene: Phaser.Scene,
        private boss: BossEnemy,
        private defenders: Defender[],
        private grid: Grid
    ) {}

    // Update this object each frame.
    update(delta: number): void {
        if (!this.boss.active) {
            this.warning?.destroy();
            this.warning = undefined;
            return;
        }

        if (this.charging) {
            this.chargeTimer -= delta;

            if (this.chargeTimer <= 0) {
                this.fire();
            }

            return;
        }

        if (this.boss.phases.phase < 3) return;

        this.cooldown += delta;

        const interval = this.boss.phases.phase === 4 ? SETTINGS.enemies.boss.overdriveLaserIntervalMs : SETTINGS.enemies.boss.laserIntervalMs;

        if (this.cooldown >= interval) {
            this.cooldown = 0;
            this.startCharging();
        }
    }

    // Start the charging.
    private startCharging(): void {
        this.charging = true;

        // Laser charging sound
        SoundManager.play(this.scene, "sfx_boss_laser_charge");

        this.targetRow = Phaser.Math.Between(0, GRID_ROWS - 1);
        this.chargeTimer = this.boss.phases.phase === 4 ? SETTINGS.enemies.boss.overdriveLaserChargeMs : SETTINGS.enemies.boss.laserChargeMs;
        this.boss.beginLaserCharge(this.chargeTimer);

        const y = getRowCenterY(this.targetRow);

        this.warning = this.scene.add.rectangle(
            GRID_X + GRID_COLS * CELL_WIDTH / 2,
            y,
            GRID_COLS * CELL_WIDTH,
            CELL_HEIGHT,
            0xff0000,
            0.25
        );

        this.warning.setDepth(20);
    }

    // Fire the attack.
    private fire(): void {
        this.charging = false;
        this.boss.finishLaserCharge();
        
        // Laser firing sound
        SoundManager.play(this.scene, "sfx_boss_laser_fire");

        this.warning?.destroy();
        this.warning = undefined;

        const damage = this.boss.phases.phase === 4 ? SETTINGS.enemies.boss.overdriveLaserDamage : SETTINGS.enemies.boss.laserDamage;
        const y = getRowCenterY(this.targetRow);

        const laneWidth = GRID_COLS * CELL_WIDTH;
        const laser = this.scene.add.sprite(GRID_X + laneWidth / 2, y, "overlord-beam", 9)
            .setOrigin(0.45, 0.33).setDisplaySize(laneWidth * 300 / 270, 75)
            .setFlipX(true).setDepth(21).play("overlord-laser-beam");

        for (const defender of [...this.defenders]) {
            if (!defender.active) continue;

            const row = defender.getData("gridRow");

            if (row !== this.targetRow) continue;

            defender.takeDamage(damage);

            if (!defender.active) {
                const col = defender.getData("gridCol");

                if (
                    typeof col === "number" &&
                    col >= 0 &&
                    col < this.grid.cols
                ) {
                    this.grid.removeOccupant(row, col);
                }

                const index = this.defenders.indexOf(defender);

                if (index !== -1) {
                    this.defenders.splice(index, 1);
                }
            }
        }

        this.scene.time.delayedCall(250, () => {
            laser.destroy();
        });
    }
}
