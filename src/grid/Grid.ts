import { Cell } from "./Cell.ts";
import type { Defender } from "../defenders/Defender.ts";

export class Grid {
    rows: number;
    cols: number;
    cells: Cell[][];

    // Set up the grid.
    constructor(rows: number, cols: number) {
        this.rows = rows;
        this.cols = cols;
        this.cells = [];

        for (let r = 0; r < rows; r++) {
            const row: Cell[] = [];
            for (let c = 0; c < cols; c++) {
                row.push(new Cell());
            }
            this.cells.push(row);
        }
    }

    // Get the cell.
    getCell(row: number, col: number): Cell {
        return this.cells[row][col];
    }

    // Place the human.
    placeHuman(row: number, col: number, human: Defender): void {
        const cell = this.getCell(row, col);
        if (cell.isEmpty()) {
            cell.setOccupant(human);
        }
    }

    // Remove the occupant.
    removeOccupant(row: number, col: number): void {
        const cell = this.getCell(row, col);
        cell.clear();
    }
}
