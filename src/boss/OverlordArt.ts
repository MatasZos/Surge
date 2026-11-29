import Phaser from "phaser";

// Load the overlord art.
export function loadOverlordArt(scene: Phaser.Scene): void {
    const folder = "assets/enemies/overlord/";
    scene.load.spritesheet("overlord-golem", folder + "character.png", {
        frameWidth: 100, frameHeight: 100,
    });
    scene.load.spritesheet("overlord-arm", folder + "projectile.png", {
        frameWidth: 100, frameHeight: 100,
    });
    scene.load.spritesheet("overlord-beam", folder + "laser.png", {
        frameWidth: 300, frameHeight: 100,
    });
}

// Create the overlord animations.
export function createOverlordAnimations(scene: Phaser.Scene): void {
    if (scene.anims.exists("overlord-idle")) return;

    scene.textures.get("overlord-golem").setFilter(Phaser.Textures.FilterMode.NEAREST);
    scene.textures.get("overlord-arm").setFilter(Phaser.Textures.FilterMode.NEAREST);
    scene.textures.get("overlord-beam").setFilter(Phaser.Textures.FilterMode.NEAREST);

    // Each move starts on a new row of the supplied character sheet.
    const poses = [
        { key: "overlord-idle", start: 0, end: 3, frameRate: 7, repeat: -1 },
        { key: "overlord-glow", start: 10, end: 17, frameRate: 10, repeat: 0 },
        { key: "overlord-shot", start: 23, end: 28, frameRate: 14, repeat: 0 },
        { key: "overlord-laser-charge", start: 50, end: 56, frameRate: 7, repeat: 0 },
        { key: "overlord-shield-cast", start: 60, end: 69, frameRate: 12, repeat: 0 },
        { key: "overlord-defeat", start: 70, end: 83, frameRate: 12, repeat: 0 },
    ];
    for (const pose of poses) {
        scene.anims.create({
            key: pose.key,
            frames: scene.anims.generateFrameNumbers("overlord-golem", {
                start: pose.start, end: pose.end,
            }),
            frameRate: pose.frameRate,
            repeat: pose.repeat,
        });
    }

    scene.anims.create({
        key: "overlord-arm-flight",
        frames: scene.anims.generateFrameNumbers("overlord-arm", { start: 0, end: 5 }),
        frameRate: 12, repeat: -1,
    });
    scene.anims.create({
        key: "overlord-laser-beam",
        frames: scene.anims.generateFrameNumbers("overlord-beam", { start: 9, end: 14 }),
        frameRate: 24,
    });
}
