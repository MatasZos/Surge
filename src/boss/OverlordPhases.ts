import { SETTINGS } from "../config/settings.ts";

export class OverlordPhases {
    phase = 1;
    shieldActive = false;

    // Update this object each frame.
    update(health: number, maxHealth: number): boolean {
        if (this.shieldActive || this.phase >= 4) return false;

        const healthPercent = health / maxHealth;
        const threshold = 1 - this.phase * SETTINGS.enemies.boss.shieldHealthStep;

        if (healthPercent > threshold) return false;

        this.shieldActive = true;
        return true;
    }

    // End the boss shield phase.
    completeShield(): void {
        if (!this.shieldActive) return;

        this.shieldActive = false;
        this.phase++;
    }
}
