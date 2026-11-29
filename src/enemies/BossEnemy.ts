import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { Enemy } from "./Enemy.ts";
import { OverlordPhases } from "../boss/OverlordPhases.ts";
import { SoundManager } from "../helpers/SoundManager.ts";
import { createOverlordAnimations } from "../boss/OverlordArt.ts";


export class BossEnemy extends Enemy {
    readonly phases = new OverlordPhases();
    isOverdrive = false;
    deathFinished = false;
    readonly visual: Phaser.GameObjects.Sprite;
    private laserCharging = false;

    // Set up the boss enemy.
    constructor(scene: Phaser.Scene, x: number, y: number) {
        const settings = SETTINGS.enemies.boss;
        super(scene, x, y, "overlord", settings.health, settings.speed, settings.damage);
        this.setDisplaySize(300, 300);
        this.setVisible(false);

        createOverlordAnimations(scene);
        this.visual = scene.add.sprite(x - 15, y, "overlord-golem", 0)
            .setOrigin(0.5, 0.46).setScale(3).setFlipX(true).setDepth(5);
        this.visual.on("animationcomplete", () => this.finishAnimation());
        this.playRestingPose();
    }

    // Get the position of the health bar.
    protected override getHealthBarOffset(): number {
        return 92;
    }

    // Play the shot.
    playShot(): void {
        if (this.laserCharging || this.phases.shieldActive) return;
        this.visual.play("overlord-shot");
    }

    // Play the emp.
    playEMP(): void {
        if (this.laserCharging || this.phases.shieldActive) return;
        this.visual.play("overlord-glow");
    }

    // Start charging the boss laser.
    beginLaserCharge(durationMs: number): void {
        this.laserCharging = true;
        const frameRate = 7000 / Math.max(1, durationMs);
        this.visual.play({ key: "overlord-laser-charge", frameRate });
    }

    // Finish the boss laser attack.
    finishLaserCharge(): void {
        this.laserCharging = false;
        if (this.active) this.playRestingPose();
    }

    // Play the resting pose.
    private playRestingPose(): void {
        if (this.phases.shieldActive) {
            // Hold the final frame of the pack's blocking animation.
            this.visual.anims.stop();
            this.visual.setFrame(37);
        } else if (this.isOverdrive) {
            this.visual.play({ key: "overlord-glow", repeat: -1 });
        } else {
            this.visual.play("overlord-idle");
        }
    }

    // Finish the current animation.
    private finishAnimation(): void {
        if (!this.active) {
            this.deathFinished = true;
            this.destroy();
        } else if (!this.laserCharging) {
            this.playRestingPose();
        }
    }

    // Play the death effect.
    protected override playDeathEffect(): void {
        SoundManager.play(this.scene, "sfx_boss_death");
        this.visual.clearTint().setAlpha(1).play("overlord-defeat");
    }

    // Clean up this object when it is removed.
    override destroy(fromScene?: boolean): void {
        this.visual?.destroy();
        super.destroy(fromScene);
    }


    // The Overlord must never walk towards the stronghold.
    override move(_delta: number): void {
        // Stationary boss.
    }

    // Reduce health when this object is hit.
    override takeDamage(amount: number): void {
        if (!this.active || amount <= 0) return;

        if (this.phases.shieldActive) {
            SoundManager.play(this.scene, "sfx_boss_shield_hit");
            return;
        }

        const threshold = SETTINGS.enemies.boss.health * (1 - this.phases.phase * SETTINGS.enemies.boss.shieldHealthStep);

        const damage = this.phases.phase < 4
            ? Math.min(amount, Math.max(0, this.health - threshold))
            : amount;

        if (damage > 0) {
            super.takeDamage(damage);
        }

        if (this.active && this.phases.update(this.health, SETTINGS.enemies.boss.health)) {
            if (!this.laserCharging) this.visual.play("overlord-shield-cast");
            this.scene.events.emit("boss-shield-activated", this.phases.phase);
        }

        this.isOverdrive = this.phases.phase >= 3;
    }

    // End the boss shield phase.
    completeShield(): void {
        SoundManager.play(this.scene, "sfx_boss_shield_break");
        this.phases.completeShield();
        SoundManager.play(this.scene, "sfx_boss_phase_change");
        this.isOverdrive = this.phases.phase >= 3;
        if (!this.laserCharging) this.playRestingPose();
    }
}
