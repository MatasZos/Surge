import Phaser from "phaser";
import { DEFENDER_DETAILS } from "../config/defenderUnlocks.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

export class LevelComplete extends Phaser.Scene {
    private completedLevel = 1;

    // Set up the level complete.
    constructor() {
        super("LevelComplete");
    }

    // Prepare the starting values.
    init(data: { completedLevel?: number }): void {
        this.completedLevel = data.completedLevel ?? 1;
    }

    // Set up the scene and its objects.
    create(): void {
        const x = this.scale.width / 2;
        const y = this.scale.height / 2;
        const isFinalLevel = this.completedLevel >= 5;
        const nextLevel = this.completedLevel + 1;
        const unlocks = isFinalLevel ? [] : Object.entries(DEFENDER_DETAILS)
            .filter(([, defender]) => defender.unlockLevel === nextLevel);
        const hasUnlocks = unlocks.length > 0;
        const buttonY = hasUnlocks ? y + 143 : y + 85;

        // Play level completion sound
        SoundManager.play(this, "sfx_level_complete");

        // Background
        this.cameras.main.setBackgroundColor("#101b2a");

        // Main panel
        const panel = this.add.rectangle(
            x,
            y,
            600,
            hasUnlocks ? 440 : 350,
            0x1b2838,
        );

        panel.setStrokeStyle(3, 0x00ccff);

        // Title
        this.add.text(x, hasUnlocks ? y - 157 : y - 110, isFinalLevel ? "VICTORY!" : "LEVEL COMPLETE!", {
            fontSize: "46px",
            color: "#00ccff",
            fontStyle: "bold",
        }).setOrigin(0.5);

        // Message
        const message = isFinalLevel
            ? "All 5 levels completed! Stronghold defended!"
            : `Level ${this.completedLevel} cleared. Stronghold defended!`;
        this.add.text(x, hasUnlocks ? y - 96 : y - 25, message, {
            fontSize: "22px",
            color: "#ffffff",
        }).setOrigin(0.5);

        if (hasUnlocks) {
            this.add.text(x, y - 38, `DEFENDER UNLOCKED · LEVEL ${nextLevel}`, {
                fontSize: "16px", color: "#ffcf75", fontStyle: "bold",
            }).setOrigin(0.5);

            const spacing = 140;
            const firstX = x - (unlocks.length - 1) * spacing / 2;
            for (let i = 0; i < unlocks.length; i++) {
                const [type, defender] = unlocks[i];
                this.showDefenderCard(firstX + i * spacing, y + 27, type, defender.name);
            }
        }

        // Button background
        const button = this.add.rectangle(
            x,
            buttonY,
            240,
            60,
            0x0077aa,
        );

        button.setStrokeStyle(2, 0x00ccff);
        button.setInteractive({ useHandCursor: true });

        // Button text
        this.add.text(x, buttonY, isFinalLevel ? "MAIN MENU" : "NEXT LEVEL", {
            fontSize: "26px",
            color: "#ffffff",
            fontStyle: "bold",
        }).setOrigin(0.5);

        // Button hover
        button.on("pointerover", () => {
            button.setFillStyle(0x0099cc);
        });

        button.on("pointerout", () => {
            button.setFillStyle(0x0077aa);
        });

        button.on("pointerdown", () => {
            this.continueGame(isFinalLevel);
        });
    }

    // Show the defender card.
    private showDefenderCard(x: number, y: number, type: string, name: string): void {
        this.add.rectangle(x, y, 132, 100, 0x142535).setStrokeStyle(1, 0x94764e);

        const frame = this.textures.get(type).has("0") ? 0 : undefined;
        const icon = this.add.image(x, y - 11, type, frame).setDisplaySize(60, 60);
        if (type === "scrapper") icon.setFlipX(true);

        this.add.text(x, y + 31, name, {
            fontSize: "15px", color: "#ffffff",
        }).setOrigin(0.5);
    }

    // Continue to the next level.
    private continueGame(isFinalLevel: boolean): void {
        if (isFinalLevel) {
            this.scene.stop("GameScene");
            this.scene.start("MainMenu");
            return;
        }

        const nextLevel = this.completedLevel + 1;
        const gameScene = this.scene.get("GameScene");
        gameScene.events.emit("next-level", nextLevel);
        this.scene.resume("GameScene");
        this.scene.stop();
    }
}
