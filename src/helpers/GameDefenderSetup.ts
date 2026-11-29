import Phaser from "phaser";
import { Grid } from "../grid/Grid.ts";
import { Defender } from "../defenders/Defender.ts";
import { Enemy } from "../enemies/Enemy.ts";
import { EnergyManager } from "../managers/EnergyManager.ts";
import { DefenderMovement } from "./DefenderMovement.ts";
import { DefenderPlacement } from "./DefenderPlacement.ts";
import { DefenderDrag } from "./DefenderDrag.ts";
import { DefenderUpgradeMenu } from "../ui/DefenderUpgradeMenu.ts";
import { SETTINGS } from "../config/settings.ts";
import { getGridPosition } from "../grid/GridPosition.ts";
import { GRID_ROWS, GRID_COLS } from "../constants.ts";

// Connect defender selection and placement.
export function setupGameDefenders(
    scene: Phaser.Scene,
    grid: Grid,
    defenders: Defender[],
    enemies: Enemy[],
    energyManager: EnergyManager,
    lastPlaced: Record<string, number>,
    getSelectedDefender: () => string | null,
    setSelectedDefender: (value: string | null) => void,
    updateEnergyText: () => void,
    showNotification: (message: string) => void,
    isDefenderUnlocked: (type: string) => boolean
) {
    const defenderMovement = new DefenderMovement(
        grid,
        defenders,
        energyManager,
        updateEnergyText,
        showNotification
    );

    const upgradeMenu = new DefenderUpgradeMenu(
        scene,
        energyManager,
        updateEnergyText
    );

    const defenderPlacement = new DefenderPlacement(
        scene,
        grid,
        defenders,
        enemies,
        energyManager,
        lastPlaced,
        updateEnergyText,
        (defender: Defender) => {
            if (getSelectedDefender() === "move") {
                defenderMovement.select(defender);
                upgradeMenu.close();
                return;
            }

            if (
                getSelectedDefender() !== "recall" &&
                // Get the currently selected defender.
                getSelectedDefender() !== "move" &&
                !defenderDrag?.isDragging()
            ) {
                upgradeMenu.show(defender);
            }
        },
        isDefenderUnlocked,
        showNotification
    );

    const defenderDrag = new DefenderDrag(
        scene,
        grid,
        defenderPlacement,
        () => setSelectedDefender(null)
    );

    // Cancel the current player action.
    const cancelAction = () => {
        const selected = getSelectedDefender();
        if (selected !== "recall" && selected !== "move") return;

        setSelectedDefender(null);
        defenderMovement.cancel();
        upgradeMenu.close();
        scene.events.emit("clear-selection");
    };

    //cancel recall or move when clicking an empty cell
    const cancelSelection = (pointer: Phaser.Input.Pointer) => {
        const selected = getSelectedDefender();

        if (selected !== "recall" && selected !== "move") return;

        const { row, col } = getGridPosition(
            pointer.worldX, pointer.worldY
        );

        if (row < 0 || row >= GRID_ROWS ||
            col < 0 || col >= GRID_COLS) return;

        if (!grid.getCell(row, col).isEmpty()) return;

        if (selected === "recall" ||
            !defenderMovement.hasSelection() ||
            !energyManager.canAfford(SETTINGS.energy.moveCost)) {

            //show warning if the player cannot afford to move
            if (selected === "move" &&
                defenderMovement.hasSelection() &&
                !energyManager.canAfford(SETTINGS.energy.moveCost)) {
                showNotification("NOT ENOUGH ENERGY");
            }

            cancelAction();
        }
    };

    scene.input.on("pointerdown", cancelSelection);
    scene.input.keyboard?.on("keydown-ESC", cancelAction);
    scene.events.on("cancel-defender-action", cancelAction);

    //remove listener when the scene closes
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        scene.input.off("pointerdown", cancelSelection);
        scene.input.keyboard?.off("keydown-ESC", cancelAction);
        scene.events.off("cancel-defender-action", cancelAction);
    });

    return {
        defenderMovement,
        upgradeMenu,
        defenderPlacement,
        defenderDrag
    };
}
