import { DEFENDER_DETAILS } from "../config/defenderUnlocks.ts";
import Phaser from "phaser";
import { SETTINGS } from "../config/settings.ts";
import { SoundManager } from "../helpers/SoundManager.ts";

type DefenderType = "shooter" | "generator" | "barricade" | "dualbarrel" | "cryogunner" | "landmine" | "scrapper";

const TYPES: DefenderType[] = [
    "shooter", "generator", "barricade", "dualbarrel", "cryogunner", "landmine", "scrapper"
];

export class DefenderToolbar {
    private buttons: Phaser.GameObjects.Rectangle[] = [];
    private cooldownTexts: Partial<Record<DefenderType, Phaser.GameObjects.Text>> = {};
    private defenderButtons: Partial<Record<DefenderType, Phaser.GameObjects.Rectangle>> = {};
    private selectedType: string | null = null;
    private hoveredType: string | null = null;
    private readonly normalColor = 0x34465c;
    private readonly selectedColor = 0x205d60;

    private currentLevel = 1;
    private defenderIcons: Partial<Record<DefenderType,Phaser.GameObjects.Image>> = {};
    private costTexts: Partial<Record<DefenderType, Phaser.GameObjects.Text>> = {};
    private lockedTexts: Partial<Record<DefenderType, Phaser.GameObjects.Text>> = {};

    constructor(
        private scene: Phaser.Scene,
        private onSelect: (defender: string) => void,
        private onDragStart: (type: string, pointer: Phaser.Input.Pointer) => void,
        private getUnlockLevel: (type: string) => number,
        private getEnergy:() => number
    ) {
        this.drawToolbar();
        this.updateUnlocks(1);
        
        //listen for selection cancellation
        this.scene.events.on("clear-selection", this.clearSelection, this);

        this.scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.scene.events.off("clear-selection", this.clearSelection, this);
        });
    }

    //clear the current toolbar selection
    public clearSelection(): void {
        this.selectedType = null;
        this.hoveredType = null;
        this.resetButtons();
    }

    private resetButtons(): void {
        for (const button of this.buttons) {
            button.setFillStyle(this.normalColor);
            button.setStrokeStyle();
        }

        this.updateUnlocks(this.currentLevel);
    }

    private drawToolbar(): void {
        // Industrial metal frame around the defender cards.
        const startX = 380;
        const spacing = 112;
        const cardCount = TYPES.length;
        const panelLeft = startX - 60;
        const panelWidth = (cardCount - 1) * spacing + 120;
        const panelCenter = panelLeft + panelWidth / 2;

        this.scene.add.rectangle(panelCenter, 62, panelWidth + 10, 122, 0x101b2a)
            .setStrokeStyle(3, 0x647589).setDepth(9);
        this.scene.add.rectangle(panelCenter, 62, panelWidth, 112, 0x243348, 0.98)
            .setStrokeStyle(1, 0x0c131e).setDepth(10);

        // Small metallic rivets at each corner.
        for (const x of [panelLeft - 3, panelLeft + panelWidth + 3]) {
            for (const y of [27, 97]) {
                this.scene.add.circle(x, y, 3, 0x9aa7b6)
                    .setStrokeStyle(1, 0x0b1725).setDepth(11);
            }
        }

        const cardY = 62;
        for (let index = 0; index < TYPES.length; index++) {
            const type = TYPES[index];
            this.addButton(startX + index * spacing, cardY, DEFENDER_DETAILS[type].name, type);
        }

        //recall has its own metal frame, separated from the defender cards.
        const recallX = startX + TYPES.length * spacing;
        this.scene.add.rectangle(recallX, cardY, 76, 82, 0x101b2a)
            .setStrokeStyle(3, 0x647589).setDepth(9);
        this.scene.add.rectangle(recallX, cardY, 66, 72, 0x243348, 0.98)
            .setStrokeStyle(1, 0x0c131e).setDepth(10);
        for (const x of [recallX - 35, recallX + 35]) {
            for (const y of [27, 97]) {
                this.scene.add.circle(x, y, 3, 0x9aa7b6)
                    .setStrokeStyle(1, 0x0b1725).setDepth(11);
            }
        }
        const recallBackground = this.scene.add.rectangle(
             recallX, cardY, 62, 66, this.normalColor
        ).setStrokeStyle(1, 0x72839a)
            .setDepth(11).setInteractive({ useHandCursor: true });
        this.buttons.push(recallBackground);

        this.scene.add.image(recallX, cardY - 14, "recall")
            .setDisplaySize(34, 34).setDepth(12);
        this.scene.add.text(recallX, cardY + 17, "Recall", {
            fontSize: "11px", color: "#ffffff",
        }).setOrigin(0.5).setDepth(12);

        const selectRecall = this.actionClick("recall", recallBackground);
        recallBackground.on("pointerdown", selectRecall);

        const moveX = recallX + 80;

        this.scene.add.rectangle(moveX, cardY, 76, 82, 0x101b2a)
            .setStrokeStyle(3, 0x647589).setDepth(9);

        this.scene.add.rectangle(moveX, cardY, 66, 72, 0x243348, 0.98)
            .setStrokeStyle(1, 0x0c131e).setDepth(10);

        const moveButton = this.scene.add.rectangle(moveX, cardY, 62, 66, this.normalColor)
            .setStrokeStyle(1, 0x72839a).setDepth(11).setInteractive({ useHandCursor: true });

        this.buttons.push(moveButton);

        this.scene.add.image(moveX, cardY - 14, "move")
            .setDisplaySize(34, 34).setDepth(12);
        this.scene.add.text(moveX, cardY + 16, "Move\n⚡ " + SETTINGS.energy.moveCost, {
            fontSize: "11px", color: "#ffffff", align: "center",
        }).setOrigin(0.5).setDepth(12);

        moveButton.on("pointerdown", this.actionClick("move", moveButton));
    }

    private actionClick(type: "recall" | "move", button: Phaser.GameObjects.Rectangle) {
        return (_pointer: Phaser.Input.Pointer, _x: number, _y: number, event: Phaser.Types.Input.EventData) => {
            event.stopPropagation();
            if (this.selectedType === type) {
                this.scene.events.emit("cancel-defender-action");
                return;
            }

            this.selectedType = type;
            this.onSelect(type);
            this.resetButtons();
            button.setFillStyle(this.selectedColor);
            button.setStrokeStyle(2, 0x00ff99);
        };
    }

    private addButton(x: number, y: number, name: string, type: DefenderType): void {
        const button = this.scene.add.rectangle(x, y, 108, 106, this.normalColor)
            .setStrokeStyle(1, 0x72839a).setDepth(11).setInteractive({ useHandCursor: true });
        this.buttons.push(button);

        button.on("pointerover", () => {
            if (this.currentLevel < this.getUnlockLevel(type)) return;
            if (this.getEnergy() < SETTINGS.defenders[type].cost) return;

            // Play hover sound
              SoundManager.play(this.scene, "sfx_ui_hover");

            this.hoveredType = type;

            this.scene.tweens.killTweensOf(button);

            this.scene.tweens.add({
                targets: button,
                scaleX: 1.06,
                scaleY: 1.06,
                duration: 120,
                ease: "Sine.easeOut"
            });

            button.setStrokeStyle(3, 0x00ccff);
        });

        button.on("pointerout", () => {
            this.hoveredType = null;

            this.scene.tweens.killTweensOf(button);

            this.scene.tweens.add({
                targets: button,
                scaleX: 1,
                scaleY: 1,
                duration: 120,
                ease: "Sine.easeOut"
            });

            if (this.selectedType === type) {
                button.setStrokeStyle(2, 0x00ff99);
            } else {
                button.setStrokeStyle(1, 0x72839a);
            }
        });
        
        this.defenderButtons[type] = button;
        this.scene.input.setDraggable(button);

        button.on("dragstart", (pointer: Phaser.Input.Pointer) => {

            if(this.currentLevel < this.getUnlockLevel(type) || this.getEnergy() < SETTINGS.defenders[type].cost){
                return;
            }
            this.onDragStart(type, pointer);
        });

        const frame = this.scene.textures.get(type).has("0") ? 0 : undefined;
        const icon = this.scene.add.image(x, y - 25, type, frame).setDisplaySize(56, 56).setDepth(12);
        if (type === "scrapper") icon.setFlipX(true);

        this.defenderIcons[type] = icon;
        this.scene.add.text(x, y + 14, name, { fontSize: "12px", color: "#ffffff"}).setOrigin(0.5).setDepth(12);

        const costText = this.scene.add.text(x, y + 35, "⚡ " + SETTINGS.defenders[type].cost, {fontSize: "11px", color: "#00ccff"}).setOrigin(0.5).setDepth(12);

        this.costTexts[type] = costText;

        const lockedText = this.scene.add.text(x,y-25,"LOCKED",{fontSize:"11px", color:"#ffcc66", fontStyle:"bold", backgroundColor:"#182231", padding:{x:4,y:3}}).setOrigin(0.5).setDepth(13).setVisible(false);

        this.lockedTexts[type] = lockedText;

        const cooldownText = this.scene.add.text(x, y - 25, "", {
            fontSize: "22px", color: "#ffffff", fontStyle: "bold",
            stroke: "#000000", strokeThickness: 4
        }).setOrigin(0.5).setDepth(13).setVisible(false);
        this.cooldownTexts[type] = cooldownText;

        button.on("pointerdown", () => {
            //check if defender is locked by level
            if(this.currentLevel < this.getUnlockLevel(type)){
                this.onSelect(type);
                return;
            }
            // Check if player has enough energy
            if (this.getEnergy() < SETTINGS.defenders[type].cost) {

            // Play error sound
             SoundManager.play(this.scene, "sfx_ui_error");

            return;
        }
            this.selectedType = type;
            this.onSelect(type);
           
            // Sound when picking up a defender
            SoundManager.play(this.scene, "sfx_defender_pickup");

            this.resetButtons();
            button.setFillStyle(this.selectedColor);
            button.setStrokeStyle(2, 0x00ff99);

            this.scene.tweens.killTweensOf(button);

            this.scene.tweens.add({
                targets: button,
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 100,
                yoyo: true,
                ease: "Sine.easeOut",
                onComplete: () => {
                    button.setScale(1);
                }
            });
        });
    }


    updateUnlocks(level:number): void{
        this.currentLevel = level;

        for(const type of TYPES){
            const requiredLevel = this.getUnlockLevel(type);
            const unlocked = level >= requiredLevel;

            const button = this.defenderButtons[type]!;
            const icon = this.defenderIcons[type]!;
            const costText = this.costTexts[type]!;
            const lockedText = this.lockedTexts[type]!;
            const cooldownText = this.cooldownTexts[type];
            
            lockedText.setVisible(!unlocked);

            if (unlocked){
                icon.clearTint()

                costText.setText("⚡ " + SETTINGS.defenders[type].cost);
                costText.setColor("#00ccff");

                button.setFillStyle(this.normalColor);
                button.setStrokeStyle();
            } else{
                icon.setTint(0x555555);
                costText.setText(`Unlocks at\nLevel ${requiredLevel}`);
                costText.setColor("#ffcc66");
                button.setFillStyle(0x1b2533);
                button.setStrokeStyle();
                cooldownText?.setVisible(false);
            }
        }
    }

    updateAffordability():void{
        for(const type of TYPES){
            //level locked defenders keep their exising locked status appearance
            if(this.currentLevel < this.getUnlockLevel(type)){
                continue;
            }

            const affordable = this.getEnergy() >= SETTINGS.defenders[type].cost;
            const icon = this.defenderIcons[type]!;
            const costText = this.costTexts[type]!;
            const button = this.defenderButtons[type]!;

            if(affordable){
                icon.clearTint();
                costText.setColor("#00ccff");
            } else{
                icon.setTint(0x555555);
                costText.setColor("#ff8888");
                button.setFillStyle(0x1b2533);
                button.setStrokeStyle();
            }
        }
    }

    updateCooldowns(now: number, lastPlaced: Record<string, number>): void {
        for (const type of TYPES) {
            const last = lastPlaced[type];
            const cooldown = SETTINGS.defenders[type].cooldownMs;
            const remaining = last === undefined ? 0 : Math.max(0, cooldown - (now - last));
            const button = this.defenderButtons[type]!;
            const text = this.cooldownTexts[type]!;

            if(this.currentLevel < this.getUnlockLevel(type)){
                button.setFillStyle(0x1b2533);
                button.setStrokeStyle();
                text.setVisible(false);
                continue;
            }

            if (remaining > 0) {
                button.setFillStyle(0x27303d);

                if (this.selectedType === type) {
                    button.setStrokeStyle(2, 0x00ff99);
                } else {
                    button.setStrokeStyle(1, 0x72839a);
                }
                text.setText((remaining / 1000).toFixed(1) + "s");
                text.setVisible(true);
            } else {
                text.setVisible(false);
                if (this.hoveredType === type && this.getEnergy() >= SETTINGS.defenders[type].cost) {
                    button.setFillStyle(0x406b85);
                    button.setStrokeStyle(4, 0x00ccff);
                } else if (this.selectedType === type) {
                    button.setFillStyle(this.selectedColor);
                    button.setStrokeStyle(2, 0x00ff99);
                } else {
                    button.setFillStyle(this.normalColor);
                    button.setStrokeStyle(1, 0x72839a);
                }
            } 
        }
    }
}
