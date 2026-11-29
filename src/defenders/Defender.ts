
import Phaser from "phaser";
import type { Enemy } from "../enemies/Enemy.ts";
import { BossEnemy } from "../enemies/BossEnemy.ts";
import { DefenderUpgradeIndicator } from "../ui/DefenderUpgradeIndicator.ts";
import type { EnergyManager } from "../managers/EnergyManager.ts";
import { SETTINGS } from "../config/settings.ts";
import { HitEffect } from "../helpers/HitEffect.ts";

export class Defender extends Phaser.GameObjects.Sprite {

    health: number;
    damage: number;
    upgradeLevel: number = 1;

    private maxHealth: number;
    private healthBar: Phaser.GameObjects.Graphics;
    private displayedHealthPercent = 1;
    private upgradeIndicator: DefenderUpgradeIndicator;
    private energyManager?: EnergyManager;
    
    // Set up the defender.
    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        texture: string
    ) {
        super(scene, x, y, texture);

        scene.add.existing(this);

        this.health = SETTINGS.combat.defaultDefenderHealth;
        this.damage = SETTINGS.combat.defaultDefenderDamage;
        this.maxHealth = this.health;

        this.healthBar = scene.add.graphics();
        this.healthBar.setDepth(10);

        this.updateHealthBar();
        this.upgradeIndicator = new DefenderUpgradeIndicator(scene, this);
    }

    // Set the defender health.
    protected setDefenderHealth(health: number) {
        this.health = health;
        this.maxHealth = health;

        this.updateHealthBar();
    }

    // Restore health without going over maximum health
    protected heal(amount: number): void {
        if (!this.active) return;

        this.health = Math.min(this.health + amount, this.maxHealth);
        this.updateHealthBar();
    }

    // Increase the maximum health.
    protected increaseMaxHealth(multiplier: number): void {
        const extraHealth = this.maxHealth * (multiplier - 1);

        this.maxHealth += extraHealth;
        this.health += extraHealth;
        this.updateHealthBar();
    }

   // Upgrade this defender.
   upgrade(): boolean {
        if (!this.canUpgrade()) return false;

        this.upgradeLevel++;
        //display the permanent aura
        this.upgradeIndicator.show();

        //play the upgrade animation
        this.upgradeIndicator.playUpgradeEffect();
        return true;
    }

    //connect defender to the energy manager
    setEnergyManager(energyManager: EnergyManager): void {
        this.energyManager = energyManager;
    }

    // Get the upgrade cost.
    getUpgradeCost(): number | undefined {
        const type = this.getData("defenderType") as keyof typeof SETTINGS.defenders;
        const config = SETTINGS.defenders[type];

        if (this.upgradeLevel === 1) return config?.upgradeCost;
        return config?.upgradeLevel3Cost;
    }

    //check if the next upgrade is affordable
    private updateUpgradeHint(): void {
        const cost = this.getUpgradeCost();
        const affordable = this.canUpgrade() &&
            cost !== undefined &&
            Number.isFinite(cost) &&
            cost > 0 &&
            this.energyManager?.canAfford(cost) === true;

        this.upgradeIndicator.updateUpgradeHint(affordable);
    }

    // Check if this defender can be upgraded.
    canUpgrade(): boolean {
        return this.active && this.upgradeLevel < 3;
    }

    //reposition defender to new cell
    public repositionTo(x:number, y:number): void{
        this.setPosition(x,y);
        this.updateHealthBar();

        if(this.upgradeLevel>1){
            this.upgradeIndicator.show();
        }

    }

    // Update the health bar.
    private updateHealthBar() {
        this.healthBar.clear();

        const width = 62;
        const height = 9;
        const x = this.x - width / 2;
        const y = this.y - this.displayHeight / 2 - 14;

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

    // Update this object before each frame.
    protected preUpdate(time: number, delta: number): void {
        super.preUpdate(time, delta);

        if (this.active) {
            this.updateHealthBar();
            this.updateUpgradeHint();
        }
    }

    // Check if an enemy is in the same row.
    protected hasEnemyInRow(enemies: Enemy[]): boolean {
        return enemies.some(enemy => {
            if (!enemy.active || enemy.x <= this.x) {
                return false;
            }

            // Boss spans across all five lanes
            //stop shooting while shield is active
            if (enemy instanceof BossEnemy) {
                    return !enemy.phases.shieldActive;
        }

            //normal enemies stay in their own lane
            return Math.abs(enemy.y - this.y) < SETTINGS.combat.defenderTargetLaneTolerance;
        });
    }
    // Reduce health when this object is hit.
    takeDamage(amount: number) {

        if (!this.active) return;

        //play hit effect when defender takes damage
        if (amount > 0) {
            const colors: Record<string, number> = {
            shooter: 0xff9933,
            generator: 0xffdd33,
            barricade: 0xb46aff,
            dualbarrel: 0x00ffcc,
            cryogunner: 0x66ddff,
            landmine: 0xff6622,
            scrapper: 0xffdd99
        };

        const type = this.getData("defenderType");
            HitEffect.play(this.scene, this.x, this.y, false, 65, colors[type] ?? 0xffffff);
        }

        this.health -= amount;
        this.health = Math.max(0, this.health);

        this.updateHealthBar();


        if (this.health <= 0) {
            this.setActive(false);
            this.upgradeIndicator.updateUpgradeHint(false);
            this.healthBar.setVisible(false);

            this.scene.tweens.add({
                targets:this,
                scaleX: 0,
                scaleY: 0,
                duration:200,
                ease:"Linear",
                onComplete:()=>{
                    this.destroy();
                }
            })
        }
    }

    // Clean up this object when it is removed.
    destroy(fromScene?: boolean) {

        if (this.healthBar?.active) {
            this.healthBar.destroy();
        }

        super.destroy(fromScene);
    }
}
