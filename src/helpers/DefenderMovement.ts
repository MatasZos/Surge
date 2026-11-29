
import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";

import { Defender } from "../defenders/Defender.ts";
import { Grid } from "../grid/Grid.ts";
import { getCellCenter, getGridPosition } from "../grid/GridPosition.ts";
import { EnergyManager } from "../managers/EnergyManager.ts";

import { GRID_ROWS, GRID_COLS } from "../constants.ts";

export class DefenderMovement {
    private selectedDefender: Defender | null = null;

    // Set up the defender movement.
    constructor(
        private grid: Grid,
        private defenders: Defender[],
        private energyManager: EnergyManager,
        private updateEnergyText: () => void,
        private showNotification: (message: string) => void
    ) {}

    // Select a defender to reposition
    public select(defender: Defender): void {
        if (defender.getData("hasMoved") === true) {
            this.selectedDefender = null;
            this.showNotification("DEFENDER ALREADY MOVED");
            return;
        }

        this.selectedDefender = defender;
    }

    // Cancel the current movement selection
    public cancel(): void {
        this.selectedDefender = null;
    }

    //check if a defender is selected
    public hasSelection(): boolean {
        return this.selectedDefender?.active === true;
    }

    // Move the selected defender to a new cell
    public move(pointer: Phaser.Input.Pointer): void {
        // Ignore clicks on existing defenders
        for (const defender of this.defenders) {
            if (!defender.active) {
                continue;
            }

            if (defender.getBounds().contains(
                pointer.worldX,
                pointer.worldY
            )) {
                return;
            }
        }

        if (!this.selectedDefender?.active) {
            this.showNotification("SELECT A DEFENDER FIRST");
            return;
        }

        // Find the clicked grid cell
        const { row, col } = getGridPosition(pointer.worldX, pointer.worldY);

        // Check that the cell is inside the battlefield
        if (row < 0 || row >= GRID_ROWS ||
            col < 0 || col >= GRID_COLS) {
            this.showNotification("INVALID CELL");
            return;
        }

        const cell = this.grid.getCell(row, col);

        // The destination must be empty
        if (!cell.isEmpty()) {
            this.showNotification("CELL OCCUPIED");
            return;
        }

        const defender = this.selectedDefender;

        const oldRow = defender.getData("gridRow") as number;
        const oldCol = defender.getData("gridCol") as number;

        // Check the defender's original cell
        if (
            !Number.isInteger(oldRow) ||
            !Number.isInteger(oldCol) ||
            oldRow < 0 ||
            oldRow >= GRID_ROWS ||
            oldCol < 0 ||
            oldCol >= GRID_COLS
        ) {
            this.showNotification("DEFENDER POSITION INVALID");
            return;
        }

        if (this.grid.getCell(oldRow, oldCol).occupant !== defender) {
            this.showNotification("DEFENDER POSITION INVALID");
            return;
        }

        // Pay the movement cost
        if (!this.energyManager.spendEnergy(SETTINGS.energy.moveCost)) {
            this.showNotification("NOT ENOUGH ENERGY");
            return;
        }

        this.updateEnergyText();

        // Free the old cell and occupy the new one
        this.grid.removeOccupant(oldRow, oldCol);
        this.grid.placeHuman(row, col, defender);

        // Work out the centre of the new cell
        const { x, y } = getCellCenter(row, col);

        // Move the defender and its indicators
        defender.repositionTo(x, y);

        // Save the new grid position
        defender.setData("gridRow", row);
        defender.setData("gridCol", col);
        defender.setData("hasMoved", true);

        this.selectedDefender = null;

        this.showNotification("DEFENDER MOVED");
    }
}
