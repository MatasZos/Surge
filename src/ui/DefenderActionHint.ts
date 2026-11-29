import type Phaser from "phaser";
import type { Defender } from "../defenders/Defender.ts";

export class DefenderActionHint {
    private hint: Phaser.GameObjects.Text;
    private movedBadges = new Map<Defender, Phaser.GameObjects.Text>();

    // Set up the defender action hint.
    constructor(private scene: Phaser.Scene) {
        this.hint = scene.add.text(scene.scale.width - 18, scene.scale.height - 25, "", {
            fontSize: "13px",
            color: "#e6f5ff",
            backgroundColor: "#142535",
            padding: { x: 8, y: 6 },
        }).setOrigin(1, 0.5).setDepth(25).setVisible(false);
    }

    // Update this object each frame.
    update(action: string | null, hasMoveTarget: boolean, defenders: Defender[]): void {
        const moving = action === "move";
        let message = "";
        if (moving) {
            message = hasMoveTarget
                ? "MOVE · Pick an empty tile · Esc to cancel"
                : "MOVE · Pick a defender · Esc to cancel";
        } else if (action === "recall") {
            message = "RECALL · Pick a defender to refund energy · Esc";
        }

        this.hint.setText(message).setVisible(message !== "");

        for (const [defender, badge] of this.movedBadges) {
            if (!defender.active) {
                badge.destroy();
                this.movedBadges.delete(defender);
            } else {
                badge.setVisible(moving);
            }
        }

        if (!moving) return;
        for (const defender of defenders) {
            if (!defender.active || defender.getData("hasMoved") !== true ||
                this.movedBadges.has(defender)) continue;

            const badge = this.scene.add.text(defender.x + 34, defender.y - 41, "MOVED", {
                fontSize: "11px",
                fontStyle: "bold",
                color: "#fff0df",
                backgroundColor: "#793e35",
                padding: { x: 4, y: 2 },
            }).setOrigin(0.5).setDepth(31);
            this.movedBadges.set(defender, badge);
        }
    }
}
