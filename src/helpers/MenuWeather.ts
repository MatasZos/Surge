import type Phaser from "phaser";
import { GAME_WIDTH } from "../constants.ts";

// Load the menu weather.
export function loadMenuWeather(scene: Phaser.Scene): void {
    scene.load.spritesheet("menu-lightning", "assets/mainmenu/lightning.png", {
        frameWidth: 48,
        frameHeight: 128,
    });
    scene.load.spritesheet("menu-fog", "assets/mainmenu/fog.png", {
        frameWidth: 128,
        frameHeight: 128,
    });
}

// Add the menu weather.
export function addMenuWeather(scene: Phaser.Scene): void {
    if (!scene.anims.exists("menu-lightning-flash")) {
        scene.anims.create({
            key: "menu-lightning-flash",
            frames: scene.anims.generateFrameNumbers("menu-lightning", { start: 0, end: 6 }),
            frameRate: 1000 / 60,
        });
    }

    if (!scene.anims.exists("menu-fog-drift")) {
        scene.anims.create({
            key: "menu-fog-drift",
            frames: scene.anims.generateFrameNumbers("menu-fog", { start: 0, end: 31 }),
            frameRate: 1000 / 120,
            repeat: -1,
        });
    }

    for (let x = 0; x < GAME_WIDTH; x += 256) {
        scene.add.sprite(x, 505, "menu-fog")
            .setOrigin(0)
            .setScale(2)
            .setDepth(-8)
            .setAlpha(0.3)
            .play("menu-fog-drift");
    }

    const bolt = scene.add.sprite(1035, 28, "menu-lightning")
        .setOrigin(0.5, 0)
        .setScale(2.6)
        .setDepth(-9)
        .setVisible(false);

    bolt.on("animationcomplete", () => bolt.setVisible(false));

    // Show a brief flash effect.
    function flash(): void {
        bolt.setVisible(true).play("menu-lightning-flash");
    }

    scene.time.delayedCall(850, flash);
    scene.time.addEvent({ delay: 7200, loop: true, callback: flash });
}
