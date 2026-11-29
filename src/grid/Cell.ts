import type { Defender } from "../defenders/Defender.ts";
export class Cell {
    occupant: Defender | null;

    // Set up the cell.
    constructor() {
        this.occupant = null;
    }

    // Set the occupant.
    setOccupant(o: Defender | null): void {
        this.occupant = o;
    }

    // Clear the current items.
    clear(): void {
        this.occupant = null;
    }

    // Check if this cell is empty.
    isEmpty(): boolean {
        return this.occupant === null;
    }
}
