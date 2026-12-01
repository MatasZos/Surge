import Phaser from "phaser";
import { GAME_WIDTH, GAME_HEIGHT } from "../constants.ts";
import { SoundManager } from "../helpers/SoundManager.ts";
import { addMenuWeather, loadMenuWeather } from "../helpers/MenuWeather.ts";

export class MainMenu extends Phaser.Scene {

    // Set up the main menu.
    constructor() {
        super("MainMenu");
    }

     // Load the images and sounds.
     preload() {
        loadMenuWeather(this);
        this.load.image(
            "menuBackground",
            "./assets/mainmenu/wasteland-city.png"
        );

        this.load.image("menuPanel","./assets/mainmenu/menu-panel.png")

        this.load.image("newGameButton", "./assets/mainmenu/new-game.png");

        this.load.image("optionsButton","./assets/mainmenu/options.png");
    }

    // Set up the scene and its objects.
    create() {
        document.body.classList.add("menu-active");

        // Background
        const background = this.add.image(
            GAME_WIDTH / 2, GAME_HEIGHT / 2,
            "menuBackground"
        );

        const scale = Math.max(GAME_WIDTH / background.width, GAME_HEIGHT / background.height);
        background.setScale(scale);
        background.setDepth(-10);       
        addMenuWeather(this);

        this.add.rectangle(
            GAME_WIDTH / 2,
            GAME_HEIGHT / 2,
            GAME_WIDTH,
            GAME_HEIGHT,
            0x000000,
            0.25
        ).setDepth(-5);

        // Simple background 
        this.add.image(GAME_WIDTH/2,370,"menuPanel").setDisplaySize(GAME_WIDTH,GAME_HEIGHT).setAlpha(0.55).setDepth(0);

        // Game title
        this.add.text(GAME_WIDTH / 2, 110,"SURGE",{
                fontSize: "60px",
                color: "#49dcef",
                fontStyle: "bold"
            }).setOrigin(0.5);

        // Subtitle
        this.add.text(
            GAME_WIDTH / 2, 180,
            "DEFEND YOUR STRONGHOLD",
            { fontSize: "22px", color: "#aaaaaa" }
        ).setOrigin(0.5);

        // Play button
        const playButton = this.add.image(110, 330,"newGameButton").setOrigin(0,0.5).setDisplaySize(260,47.5).setAlpha(0.8);

        const optionsButton = this.add.image(110, 420, "optionsButton")
            .setOrigin(0, 0.5).setDisplaySize(205, 55).setAlpha(0.8)
            .setInteractive({ useHandCursor: true });
        optionsButton.on("pointerover", () => {
            optionsButton.setAlpha(1);
            SoundManager.play(this, "sfx_ui_hover");
        });
        optionsButton.on("pointerout", () => optionsButton.setAlpha(0.8));
        optionsButton.on("pointerdown", () => {
            SoundManager.play(this, "sfx_ui_click");
            this.scene.start("OptionsScene");
        });

        // Open the experimental campaign without changing the classic game.
        const rebornButton = this.add.text(110, 510, "SURGE // REBORN", {
            fontSize: "24px", fontStyle: "bold", color: "#bafff7",
            backgroundColor: "#142b3c", padding: { x: 16, y: 12 }
        }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
        rebornButton.on("pointerover", () => rebornButton.setColor("#ffffff"));
        rebornButton.on("pointerout", () => rebornButton.setColor("#bafff7"));
        rebornButton.on("pointerdown", () => {
            window.location.assign("./reborn/index.html");
        });
        this.add.text(110, 550, "EXPERIMENTAL CAMPAIGN / ENDLESS", {
            fontSize: "13px", color: "#a6c8d6"
        });

        playButton.setInteractive({ useHandCursor: true });

        playButton.on("pointerover",()=>{
            playButton.setAlpha(1);

            SoundManager.play(this, "sfx_ui_hover");

        });

        playButton.on("pointerout", ()=>{
            playButton.setAlpha(0.8);
        });

        // Start game
       playButton.on("pointerdown", () => {

        // Play click sound
         SoundManager.play(this, "sfx_ui_click");

            this.scene.start("GameScene");
        });
    }
}
