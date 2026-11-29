import Phaser from "phaser";
import { Projectile } from "./projectile.ts";
import { SETTINGS } from "../config/settings.ts";

export class CryoProjectile extends Projectile {
    frozenShock = false;
    
    readonly slowMultiplier = SETTINGS.defenders.cryogunner.slowMultiplier;
    readonly slowDurationMs =  SETTINGS.defenders.cryogunner.slowDurationMs;

    // Set up the cryo projectile.
    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y, 0x75e7ff, -15);
        this.damage = SETTINGS.defenders.cryogunner.projectileDamage;
        this.speed = SETTINGS.defenders.cryogunner.projectileSpeed;
    }
}
