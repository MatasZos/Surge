import Phaser from "phaser";
import { GameScene } from "./scenes/GameScene.ts";
import { MainMenu } from "./scenes/MainMenu.ts";
import { PauseScene } from "./scenes/PauseScene.ts";
import { GameOver } from "./scenes/GameOver.ts";
import { LevelComplete } from "./scenes/LevelComplete.ts";
import { OptionsScene } from "./scenes/OptionsScene.ts";

import { loadConfig } from "./config/config.ts";
import { loadWavePlan } from "./config/wavePlan.ts";

import { GAME_WIDTH, GAME_HEIGHT } from "./constants.ts";

// Start the game.
async function startGame(){
    await loadConfig();
    await loadWavePlan();


    new Phaser.Game({
        type: Phaser.AUTO,
        banner: false,
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
        backgroundColor: "#1b1b1b",
        parent: "game-container",

        scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.NO_CENTER
    },
        physics: {
            default: "arcade",
            arcade: {
                debug: false
            }
        },

        scene: [MainMenu, GameScene, GameOver, LevelComplete, PauseScene, OptionsScene]
    });

}

startGame();
