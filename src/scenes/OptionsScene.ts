import Phaser from "phaser";
import { DEFENDER_DETAILS } from "../config/defenderUnlocks.ts";
import { SETTINGS } from "../config/settings.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

const defenderRoles: Record<string, string> = {
    shooter: "Fires at enemies in its lane.",
    generator: "Produces energy pickups.",
    barricade: "Blocks ground enemies and absorbs damage.",
    dualbarrel: "Fires two shots at once.",
    cryogunner: "Slows enemies. At Level 3 it can freeze them.",
    landmine: "Arms first, then explodes when triggered.",
    scrapper: "Bites nearby enemies and takes time to bite again.",
};

const enemies: [string, string][] = [
    ["Melee", "Walks down a lane and attacks at close range."],
    ["Ranged", "Stops at range and fires projectiles."],
    ["Crusher", "Moves slowly, takes many hits, and deals a lot of damage."],
    ["Drone", "Flies past defenders and attacks the Stronghold."],
    ["Hijacker", "Descends from above and can steal a defender."],
    ["Overlord", "Final boss. Clear the Boss's reinforcements and take down his shield."],
];

export class OptionsScene extends Phaser.Scene {
    // Set up the options scene.
    constructor() {
        super("OptionsScene");
    }

    // Set up the scene and its objects.
    create(): void {
        this.cameras.main.setBackgroundColor("#0d1726");
        this.add.text(72, 57, "OPTIONS", {
            fontSize: "38px", color: "#49dcef", fontStyle: "bold",
        });

        const soundButton = this.addButton(1100, 80, "");
        // Update the sound label.
        const updateSoundLabel = () => {
            soundButton.setText(this.sound.mute ? "SOUND OFF" : "SOUND ON");
        };
        updateSoundLabel();
        soundButton.on("pointerdown", () => {
            this.sound.setMute(!this.sound.mute);
            updateSoundLabel();
        });

        const back = () => {
            SoundManager.play(this, "sfx_ui_back");
            this.scene.start("MainMenu");
        };
        
        this.addButton(1255, 80, "BACK").on("pointerdown", back);
        this.input.keyboard?.on("keydown-ESC", back);
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.input.keyboard?.off("keydown-ESC", back);
        });

        const refund = Math.round(SETTINGS.energy.sellRefundMultiplier * 100);
        this.drawColumn(72, "CONTROLS", [
            ["Place", "Drag a defender onto an empty tile."],
            ["Collect", "Click an energy pickup to collect it."],
            ["Upgrade", "Click a placed defender to open its upgrade menu."],
            ["Move", `Select Move, a defender, then an empty tile. Costs ${SETTINGS.energy.moveCost} energy.`],
            ["Recall", `Select Recall, then a defender. Get ${refund}% of its placement cost back.`],
            ["Cancel", "Press Esc to close a menu or leave Move or Recall mode."],
            ["Pause", "Click Pause to take a break."],
        ]);

        const defenders: [string, string][] = [];
        for (const [type, defender] of Object.entries(DEFENDER_DETAILS)) {
            defenders.push([`${defender.name} · L${defender.unlockLevel}`, defenderRoles[type]]);
        }
        this.drawColumn(502, "DEFENDERS", defenders);
        this.drawColumn(932, "ENEMIES", enemies);
    }

    // Draw the column.
    private drawColumn(x: number, title: string, rows: [string, string][]): void {
        this.add.rectangle(x, 142, 396, 595, 0x142335).setOrigin(0)
            .setStrokeStyle(1, 0x3b576e);
        this.add.text(x + 22, 164, title, {
            fontSize: "23px", color: "#49dcef", fontStyle: "bold",
        });

        for (let index = 0; index < rows.length; index++) {
            const [name, description] = rows[index];
            const y = 216 + index * 71;
            this.add.text(x + 22, y, name, {fontSize: "18px", color: "#ffffff", fontStyle: "bold",});
            this.add.text(x + 22, y + 23, description, {fontSize: "16px", color: "#c4d5e5", wordWrap: { width: 350 },});
        }
    }

    // Add the button.
    private addButton(x: number, y: number, label: string): Phaser.GameObjects.Text {
        const button = this.add.text(x, y, label, {fontSize: "18px", color: "#ffffff", backgroundColor: "#233e55",padding: { x: 16, y: 10 },}).setOrigin(0.5).setInteractive({ useHandCursor: true });
        button.on("pointerover", () => button.setBackgroundColor("#356583"));
        button.on("pointerout", () => button.setBackgroundColor("#233e55"));
        return button;
    }
}
