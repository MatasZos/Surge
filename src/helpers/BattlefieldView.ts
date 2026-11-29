
import Phaser from "phaser";

import {
    GRID_ROWS,
    GRID_COLS,
    GRID_X,
    GRID_Y,
    CELL_WIDTH,
    CELL_HEIGHT
} from "../constants.ts";

import type {Grid} from "../grid/Grid.ts";
import { getCellCenter, getGridPosition } from "../grid/GridPosition.ts";
import { Stronghold } from "../objects/Stronghold.ts";
import { drawPowerStation, drawSubstation } from "./PowerStationArt.ts";


export class BattlefieldView {
    // Set up the battlefield view.
    constructor(private scene: Phaser.Scene) {}

    // Create the stronghold.
    createStronghold(): Stronghold {
        const gridHeight = GRID_ROWS * CELL_HEIGHT;
        const x = GRID_X - 108;
        const y = GRID_Y + gridHeight / 2;
        const stronghold = new Stronghold(this.scene, x, y, "stronghold");
        stronghold.setDisplaySize(194, gridHeight);
        stronghold.setVisible(false);
        drawSubstation(this.scene);
        return stronghold;
    }

private levelText!: Phaser.GameObjects.Text;
private progressBar!: Phaser.GameObjects.Rectangle;

//position the wave progress bar under the wave text
createWaveProgressBar(): void {
    const x = this.scene.scale.width / 2;
    const y = this.scene.scale.height - 25;

   //background panel
    const panel = this.scene.add.rectangle(x, y, 540, 38, 0x101e30, 0.96);
    panel.setStrokeStyle(1, 0x00ccff, 0.65);
    panel.setDepth(19);

    //progress bar background
    const background = this.scene.add.rectangle(x + 165, y, 180, 12, 0x263d50);
    background.setStrokeStyle(1, 0x4a7085); 
    background.setDepth(20);

    //progress bar fill
    this.progressBar = this.scene.add.rectangle(x + 75, y, 180, 12, 0x00ccff);

    this.progressBar.setOrigin(0, 0.5);
    this.progressBar.setScale(0, 1);
    this.progressBar.setDepth(21);
}

//update the bar as enemies are defeated
updateWaveProgressBar(progress: number): void {
    this.progressBar.setScale(progress, 1);
}

// Create the level indicator.
createLevelIndicator(level: number): void {
    const x = this.scene.scale.width / 2;
    const y = this.scene.scale.height - 25;

    //level text
    this.levelText = this.scene.add.text(x - 210, y, "LEVEL " + level,
        {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#00ff99"
        }
    );

    this.levelText.setOrigin(0.5);
    this.levelText.setDepth(22);
}

// Update the level indicator.
updateLevelIndicator(level: number): void {
    this.levelText.setText("LEVEL " + level);
}

    
// Create the background.
createBackground(): void {
    drawPowerStation(this.scene);
}


    // Draw the grid.
    drawGrid(): void {
        const graphics = this.scene.add.graphics();
        graphics.lineStyle(2, 0x8196ae, 0.65);

        for (let row = 0; row < GRID_ROWS; row++) {
            for (let col = 0; col < GRID_COLS; col++) {
                graphics.strokeRect(
                    GRID_X + col * CELL_WIDTH,
                    GRID_Y + row * CELL_HEIGHT,
                    CELL_WIDTH,
                    CELL_HEIGHT
                );
            }
        }
    }

    // Highlight valid grid cells.
    setupGridHighlight(): void {
        const highlight = this.scene.add.rectangle(
            0, 0,
            CELL_WIDTH,
            CELL_HEIGHT,
            0x00ccff,
            0.2
        );

        highlight.setVisible(false);

        this.scene.input.on(
            "pointermove",
            (pointer: Phaser.Input.Pointer) => {
                const { row, col } = getGridPosition(pointer.x, pointer.y);

                if (
                    row >= 0 && row < GRID_ROWS &&
                    col >= 0 && col < GRID_COLS
                ) {
                    const { x, y } = getCellCenter(row, col);
                    highlight.setPosition(x, y);

                    highlight.setVisible(true);
                } else {
                    highlight.setVisible(false);
                }
            }
        );
    }

    private moveHighlight?: Phaser.GameObjects.Graphics;

    // Update the move highlight.
    updateMoveHighlight(grid:Grid, moveActive: boolean): void{
        if(!moveActive){
            this.moveHighlight?.setVisible(false);
            return;
        }

        this.moveHighlight ??= this.scene.add.graphics().setDepth(-1);
        const highlight = this.moveHighlight;
        highlight.setVisible(true)
        highlight.clear();

        for(let row=0; row<GRID_ROWS;row++){
            for(let col=0;col<GRID_COLS;col++){
                const x=GRID_X+col*CELL_WIDTH+2;
                const y=GRID_Y+row*CELL_HEIGHT+2;
                const color = grid.getCell(row,col).isEmpty()?0x32e678:0xf25460;

                highlight.fillStyle(color,0.28);
                highlight.fillRect(x,y,CELL_WIDTH-4,CELL_HEIGHT-4);
                highlight.lineStyle(2,color,0.8);
                highlight.strokeRect(x,y,CELL_WIDTH-4,CELL_HEIGHT-4);
            }
        }
    }
}
