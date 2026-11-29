import Phaser from "phaser";
import { DEFENDER_DETAILS } from "../config/defenderUnlocks.ts";
import { CELL_WIDTH, GRID_COLS, GRID_X } from "../constants.ts";
import { Defender } from "../defenders/Defender.ts";
import { EnergyManager } from "../managers/EnergyManager.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

export class DefenderUpgradeMenu {
    private menu: Phaser.GameObjects.Container | null = null;
    private defender: Defender | null = null;

    // Set up the defender upgrade menu.
    constructor(
        private scene: Phaser.Scene,
        private energyManager: EnergyManager,
        private updateEnergyText: () => void,
    ) {
        const closeOnEscape = () => this.close();
        const canvas = scene.game.canvas;
        // Close the on outside click.
        const closeOnOutsideClick = (event: PointerEvent) => {
            if (!this.menu) return;
            const x = scene.scale.transformX(event.pageX);
            const y = scene.scale.transformY(event.pageY);
            if (!this.menu.getBounds().contains(x, y)) {
                this.close();
            }
        };

        // Check the click before HUD buttons can consume it.
        canvas.addEventListener("pointerdown", closeOnOutsideClick, true);
        scene.input.keyboard?.on("keydown-ESC", closeOnEscape);
        scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            canvas.removeEventListener("pointerdown", closeOnOutsideClick, true);
            scene.input.keyboard?.off("keydown-ESC", closeOnEscape);
            this.close();
        });
    }

    // Show this item on screen.
    show(defender: Defender): void {
        this.close();
        if (!defender.active) return;

        const cost = defender.getUpgradeCost();
        const canUpgrade = defender.canUpgrade();
        const enoughEnergy = cost !== undefined && this.energyManager.canAfford(cost);

        let upgradeMessage = "Upgrade · " + cost + " ⚡";
        let upgradeColor = "#008855";
        if (!canUpgrade) {
            upgradeMessage = "Max level reached";
            upgradeColor = "#555555";
        } else if (!enoughEnergy) {
            upgradeMessage = "Need " + cost + " energy";
            upgradeColor = "#aa3333";
        }

        const menuWidth = 174;
        const sideOffset = CELL_WIDTH / 2 + menuWidth / 2 + 4;
        const gridRight = GRID_X + GRID_COLS * CELL_WIDTH;
        let x = defender.x + sideOffset;
        if (x + menuWidth / 2 > gridRight) {
            x = defender.x - sideOffset;
        }

        const background = this.scene.add.rectangle(0, 0, menuWidth, 66, 0x162536)
            .setStrokeStyle(2, 0x00ccff).setInteractive();

        const type = defender.getData("defenderType");
        const defenderName = DEFENDER_DETAILS[type]?.name ?? "Defender";
        const name = this.scene.add.text(
            -78, -16, defenderName + " · Lv " + defender.upgradeLevel,
            { fontSize: "13px", color: "#eaf8ff" },
        ).setOrigin(0, 0.5);

        const closeButton = this.scene.add.text(73, -17, "×", {
            fontSize: "16px",
            color: "#ffffff",
            backgroundColor: "#29435a",
            padding: { x: 5, y: 2 },
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });
        closeButton.on("pointerdown", (
            _pointer: Phaser.Input.Pointer, _x: number, _y: number, event: Phaser.Types.Input.EventData,
        ) => {
            event.stopPropagation();
            this.close();
        });

        const upgradeButton = this.scene.add.text(0, 12, upgradeMessage, {
            fontSize: "13px",
            color: "#ffffff",
            backgroundColor: upgradeColor,
            padding: { x: 10, y: 5 },
        }).setOrigin(0.5);

        if (canUpgrade) {
            upgradeButton.setInteractive({ useHandCursor: true });
            upgradeButton.on("pointerdown", (
                _pointer: Phaser.Input.Pointer, _x: number, _y: number, event: Phaser.Types.Input.EventData,
            ) => {
                event.stopPropagation();
                this.buyUpgrade(defender, cost, upgradeButton);
            });
        }

        this.defender = defender;
        this.menu = this.scene.add.container(x, defender.y, [background, name, closeButton, upgradeButton])
            .setDepth(200);
    }

    // Buy an upgrade for this defender.
    private buyUpgrade(
        defender: Defender,
        cost: number | undefined,
        button: Phaser.GameObjects.Text,
    ): void {
        if (!defender.active) {
            this.close();
            return;
        }

        if (cost === undefined || !Number.isFinite(cost) || cost <= 0) return;

        if (!this.energyManager.canAfford(cost)) {
            SoundManager.play(this.scene, "sfx_ui_error");
            button.setText("Need " + cost + " energy").setBackgroundColor("#aa3333");
            return;
        }

        if (!defender.upgrade()) return;
        SoundManager.play(this.scene, "sfx_ui_upgrade");
        this.energyManager.spendEnergy(cost);
        this.updateEnergyText();
        this.close();
    }

    // Check if the pointer is inside the menu.
    isPointerInside(pointer: Phaser.Input.Pointer): boolean {
        return this.menu?.getBounds().contains(pointer.x, pointer.y) ?? false;
    }

    // Close the menu if its defender is gone.
    closeIfDefenderGone(): void {
        if (this.defender && !this.defender.active) {
            this.close();
        }
    }

    // Close this menu.
    close(): void {
        this.menu?.destroy();
        this.menu = null;
        this.defender = null;
    }
}
