import type Phaser from "phaser";
import { CELL_HEIGHT, CELL_WIDTH, GAME_HEIGHT, GAME_WIDTH, GRID_COLS, GRID_ROWS, GRID_X, GRID_Y } from "../constants.ts";

// Load the power station.
export function loadPowerStation(scene: Phaser.Scene): void {
    const folder = "assets/power-station/";

    for (let layer = 1; layer <= 5; layer++) {
        scene.load.image("station-night-" + layer, folder + "night-" + layer + ".png");
    }

    scene.load.image("station-deck", folder + "deck.png");
    scene.load.image("station-pylon", folder + "pylon.png");
    scene.load.spritesheet("substation-tiles", folder + "substation-tiles.png", {frameWidth: 32,frameHeight: 32,});

    scene.load.image("substation-risers", folder + "risers.png");

    scene.load.image("substation-connector", folder + "connector.png");

    scene.load.image("substation-transformer", folder + "transformer.png");

    scene.load.image("substation-tank", folder + "tank.png");
    
    scene.load.image("substation-switchgear", folder + "switchgear.png");
}

// Draw the substation.
export function drawSubstation(scene: Phaser.Scene): void {
    const x = GRID_X - 126;
    const top = GRID_Y;
    const height = GRID_ROWS * CELL_HEIGHT;
    const y = top + height / 2;
    const left = x - 72;
    const casingWidth = GRID_X - left;
    const casingX = left + casingWidth / 2;

    scene.add.rectangle(casingX, y + 5, casingWidth, height, 0x07101f, 0.8).setDepth(1);

    scene.add.rectangle(casingX, y, casingWidth - 3, height, 0x18283a).setStrokeStyle(3, 0x526984).setDepth(2);

    scene.add.tileSprite(casingX, y, casingWidth - 14, height - 20, "substation-tiles", 57).setTileScale(1.45).setTint(0x9ab4d0).setDepth(3);

    scene.add.rectangle(casingX, y, casingWidth - 18, height - 20, 0x142337, 0.55).setDepth(4);

    scene.add.rectangle(GRID_X - 9, y, 12, height - 20, 0x26394c).setDepth(5);

    const railX = x + 39;
    scene.add.rectangle(railX, y, 32, height - 36, 0x0b1322).setDepth(5);
    scene.add.rectangle(railX, y, 20, height - 40, 0x243c54).setDepth(5);
    scene.add.rectangle(railX + 1, y, 7, height - 44, 0x71d7ed).setDepth(5);

    for (let lane = 0; lane < GRID_ROWS; lane++) {
        const laneY = top + CELL_HEIGHT * (lane + 0.5);
        const cableEnd = GRID_X - 8;
        const cableWidth = cableEnd - railX;
        const cableX = railX + cableWidth / 2;

        scene.add.image(railX - 9, laneY, "substation-connector").setScale(1.45).setDepth(7);

        scene.add.rectangle(cableX, laneY, cableWidth, 12, 0x111f30).setDepth(6);

        scene.add.rectangle(cableX, laneY, cableWidth, 4, 0x549eb9).setDepth(7);

        scene.add.rectangle(cableEnd, laneY, 14, 23, 0x101c2a)
            .setStrokeStyle(2, 0x627e97).setDepth(8);

        scene.add.rectangle(cableEnd, laneY, 5, 14, 0x9bebf7).setDepth(9);
    }

    scene.add.image(x - 16, y - 156, "substation-tank").setScale(1.22).setDepth(6);

    scene.add.image(x - 29, y - 51, "substation-risers").setScale(1.2).setDepth(6);

    scene.add.rectangle(x - 12, y + 27, 112, 101, 0x182635).setStrokeStyle(2, 0x526984).setDepth(6);

    scene.add.image(x - 15, y + 25, "substation-transformer").setScale(1.55).setDepth(7);

    scene.add.image(x - 20, y + 120, "substation-risers").setScale(1.1).setDepth(6);

    scene.add.image(x - 14, y + 181, "substation-switchgear").setScale(2.35).setDepth(6);

    scene.add.tileSprite(casingX, top + 10, casingWidth - 5, 17, "substation-tiles", 56).setDepth(8);
    scene.add.tileSprite(casingX, top + height - 10, casingWidth - 5, 17, "substation-tiles", 56).setDepth(8);
}

// Draw the power station.
export function drawPowerStation(scene: Phaser.Scene): void {
    for (let layer = 1; layer <= 5; layer++) {
        scene.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, "station-night-" + layer).setDisplaySize(GAME_WIDTH, GAME_HEIGHT).setTint(0x8a9fbe).setDepth(-20 + layer);}

    scene.add.image(1355, 425, "station-pylon").setScale(1.6).setTint(0x889fbd).setDepth(-13);
    const width = GRID_COLS * CELL_WIDTH;
    const height = GRID_ROWS * CELL_HEIGHT;
    const x = GRID_X + width / 2;
    const y = GRID_Y + height / 2;

    scene.add.rectangle(x, y, width + 40, height + 44, 0x101a2a).setStrokeStyle(3, 0x586881).setDepth(-12);

    scene.add.tileSprite(x, y, width, height, "station-deck").setTileScale(CELL_WIDTH / 32).setDepth(-11);

    for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
            const cellX = GRID_X + col * CELL_WIDTH + CELL_WIDTH / 2;
            const cellY = GRID_Y + row * CELL_HEIGHT + CELL_HEIGHT / 2;
            const shade = (row + col) % 2 === 0 ? 0x344154 : 0x283446;
            scene.add.rectangle(cellX, cellY, CELL_WIDTH, CELL_HEIGHT, shade, 0.83).setDepth(-10);
        }

        const laneY = GRID_Y + row * CELL_HEIGHT + CELL_HEIGHT / 2;
        scene.add.rectangle(GRID_X - 9, laneY, 4, 26, 0x4cd9ed).setDepth(-9);
        scene.add.rectangle(GRID_X + width + 9, laneY, 4, 26, 0xd56d7c).setDepth(-9);
    }
}

