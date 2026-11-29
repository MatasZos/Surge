import Phaser from "phaser";
import { SoundManager } from "../helpers/SoundManager.ts";
import { HitEffect } from "../helpers/HitEffect.ts";

export class Enemy extends Phaser.GameObjects.Sprite {

    health: number;
    speed: number;
    damage: number;
    projectileDamageMultiplier = 1;
    isAttacking: boolean = false;
    protected entranceEndX: number | null = null;

    // Move this enemy in from the right.
    enterFromRight(endX: number): void {
        this.entranceEndX = endX;
        this.x += this.scene.scale.width - this.getBounds().left + 4;
    }

    private slowMultiplier = 1;
    private slowedUntil = 0;

    // Slow down the target.
    applySlow(multiplier: number, durationMs: number): void {
    if (!this.active) return;   

    const now = this.scene.time.now;

    // Don't let normal slow attacks extend a freeze
    if (this.slowMultiplier === 0 && now < this.slowedUntil && multiplier > 0) {
        return;
    }

    // Reset expired effects
    if (now >= this.slowedUntil) {
        this.slowMultiplier = 1;
    }

    this.slowMultiplier = Math.min(this.slowMultiplier, multiplier);
    this.slowedUntil = Math.max(this.slowedUntil, this.scene.time.now + durationMs
    );
}

    private maxHealth: number;
    private healthBar: Phaser.GameObjects.Graphics;
    private displayedHealthPercent = 1;

    // Set up the enemy.
    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        texture: string,
        health: number,
        speed: number,
        damage: number
    ) {
        super(scene, x, y, texture);

        scene.add.existing(this);

        // Give enemy a physics body
        scene.physics.add.existing(this);

        this.setDisplaySize(60, 60);

        // Enemy stats
        this.health = health;
        this.speed = speed;
        this.damage = damage;
        this.maxHealth = health;
        this.healthBar = scene.add.graphics();
        this.updateHealthBar();
    }

    // Apply the level difficulty.
    applyLevelDifficulty(healthMultiplier: number, damageMultiplier: number): void {
            this.maxHealth = Math.max(1, Math.round(this.maxHealth*healthMultiplier));
            this.health = this.maxHealth;
            this.displayedHealthPercent = 1;
            this.damage = Math.round(this.damage * damageMultiplier);
            this.projectileDamageMultiplier = damageMultiplier;
            this.updateHealthBar();
    }

    // Update the health bar.
    private updateHealthBar() {
        this.healthBar.clear();

        const width = 62;
        const height = 9;
        const x = this.x - width / 2;
        const y = this.y - this.getHealthBarOffset();

        const targetPercent = Phaser.Math.Clamp(this.health / this.maxHealth, 0, 1);
            //smoothly animate health changes
            this.displayedHealthPercent += (targetPercent - this.displayedHealthPercent) * 0.18;

            if (Math.abs(targetPercent - this.displayedHealthPercent) < 0.005) {this.displayedHealthPercent = targetPercent;}

        let color = 0x29f4a0;

        if (targetPercent <= 0.3) {
            color = 0xff485c;
        } else if (targetPercent <= 0.6) {
            color = 0xffd04a;
        }

        //soft outer glow
        this.healthBar.fillStyle(color, 0.16);
        this.healthBar.fillRoundedRect(x - 3, y - 3, width + 6, height + 6, 5);

        //dark background
        this.healthBar.fillStyle(0x101b2b);
        this.healthBar.fillRoundedRect(x, y, width, height, 4);

        //remaining health
        this.healthBar.fillStyle(color);
        this.healthBar.fillRoundedRect(x + 1, y + 1, Math.max(0, (width - 2) * this.displayedHealthPercent), height - 2, 3);

        //subtle border
        this.healthBar.lineStyle(1, 0x7896b8, 0.8);
        this.healthBar.strokeRoundedRect(x, y, width, height, 4);
    }

    // Get the position of the health bar.
    protected getHealthBarOffset(): number {
        return this.displayHeight / 2 + 14;
    }

    // Update this object before each frame.
    protected preUpdate(time: number, delta: number): void {
        super.preUpdate(time, delta);

        if (this.active) {
            this.updateHealthBar();
        }
    }

    // Reduce health when this object is hit.
    takeDamage(amount: number) {

        if (!this.active) return;

        //play hit effect when enemy takes damage
        if (amount > 0) {
            const colors: Record<string, number> = {
            meleeEnemy: 0xffcc66,
            rangedEnemy: 0xb46aff,
            crusherEnemy: 0xff8844,
            drone: 0x66ddff,
            hijacker: 0x66ff88,
            overlord: 0xff4444
        };

            HitEffect.play(this.scene, this.x, this.y, true, this.displayWidth > 100 ? 150 : 65, colors[this.texture.key] ?? 0xffffff);
        }

        this.health -= amount;
        this.health = Math.max(0, this.health);
        this.updateHealthBar();

        //small health bar shake when hit
        this.scene.tweens.killTweensOf(this.healthBar);
        this.healthBar.setPosition(0, 0);

        if (this.health > 0) {
            this.scene.tweens.add({
                targets: this.healthBar,
                x: 3,
                duration: 40,
                yoyo: true,
                repeat: 2,
                onComplete: () => {
                    if (this.healthBar.active) {
                        this.healthBar.setPosition(0, 0);
                    }
                }
            });
        }


        if (this.health <= 0) {

            this.health = 0;

            //informs gamescene that an enemy was killed
            this.scene.events.emit("enemy-killed", this.x, this.y);

            // Play robot destruction sound
            SoundManager.play(this.scene, "sfx_robot_destroy");

            this.setActive(false);
            this.isAttacking = false;
            this.healthBar.setVisible(false);
            this.playDeathEffect();
        } else {

            SoundManager.play(this.scene, "sfx_robot_hit");
        }
    }

    // Play the death effect.
    protected playDeathEffect(): void{
        this.scene.tweens.add({
            targets:this,
            scaleX: 0,
            scaleY:0,
            duration:200,
            ease:"Linear",
            onComplete:()=> this.destroy()
        });

        const explosion = this.scene.add.circle(this.x,this.y,20,0xff3300);
        explosion.setDepth(this.depth -1);
        this.scene.time.delayedCall(150, ()=>
        explosion.destroy());
    }

    // Move this object across the battlefield.
    move(delta: number) {

        // Stop while attacking
        if (this.isAttacking) {
            return;
        }

        if (this.scene.time.now >= this.slowedUntil) {
        this.slowMultiplier = 1;
        }

        this.x -= this.speed * this.slowMultiplier * (delta / 1000);
        if (this.entranceEndX !== null && this.x <= this.entranceEndX) {
            this.entranceEndX = null;
        }
        }

    // Clean up this object when it is removed.
    destroy(fromScene?: boolean) {
        if(this.scene?.tweens && this.healthBar){
            this.scene.tweens.killTweensOf(this.healthBar);
        }

        //remove health bar
        if (this.healthBar?.active) {
            this.healthBar.destroy();
        }

        super.destroy(fromScene);
    }
}
