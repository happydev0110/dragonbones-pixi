import BaseDemo from "./BaseDemo";
import { PixiFactory } from "../PixiFactory";
import { DragonBones } from "../../../dragonBones";
/**
 * How to use
 * 1. Load data.
 *
 * 2. Parse data.
 *    factory.parseDragonBonesData();
 *    factory.parseTextureAtlasData();
 *
 * 3. Build armature.
 *    armatureDisplay = factory.buildArmatureDisplay("armatureName");
 *
 * 4. Play animation.
 *    armatureDisplay.animation.play("animationName");
 *
 * 5. Add armature to stage.
 *    addChild(armatureDisplay);
 */
export default class Character_2 extends BaseDemo {
    public constructor() {
        super('Character_2');

        this._resources.push(
            "resource/characte_2/characte_2_ske.json",
            "resource/characte_2/characte_2_tex.json",
            "resource/characte_2/characte_2_tex.png"
        );
    }

    protected _onStart(): void {
        DragonBones.debug = true;
        const factory = PixiFactory.factory;
        // factory.parseDragonBonesData(this._pixiResources["resource/characte_2/characte_2_ske.json"]);
        // factory.parseTextureAtlasData(
        //     this._pixiResources["resource/characte_2/characte_2_tex.json"],
        //     this._pixiResources["resource/characte_2/characte_2_tex.png"]);
        factory.parseDragonBonesData(this._pixiResources["resource/characte_2/characte_2_ske.json"]);
        factory.parseTextureAtlasData(
            this._pixiResources["resource/characte_2/characte_2_tex.json"],
            this._pixiResources["resource/characte_2/characte_2_tex.png"]);

        console.log(this._pixiResources["resource/characte_2/characte_2_ske.json"]);
        console.log(this._pixiResources["resource/characte_2/characte_2_tex.json"]);
        console.log(this._pixiResources["resource/characte_2/characte_2_tex.png"]);

        console.log(factory, 'characte_2 factory')

        // console.log(factory.getAllDragonBonesData(), 'getAllDragonBonesData'); // check parsed data names
        // console.log(factory.getAllArmatureDataNames("characte_2"), 'getAllArmatureDataNames'); // check armature names

        const armatureDisplay = factory.buildArmatureDisplay("characte_2", "characte_2")!;
        console.log(armatureDisplay, 'characte_2 armatureDisplay')
        // console.log(factory.getArmatureData('characte_2').animationNames, 'Armature Data');

        const initialScale = 1;   // Start scale (100%)
        const targetScale = 0.5;  // Zoom-out scale (50%)
        armatureDisplay.scale.set(targetScale); // Initial scale at 100%

        // armatureDisplay.animation.play("walk");
        // armatureDisplay.animation.play("run");
        armatureDisplay.animation.play("Idle");

        
        // armatureDisplay.x = -500.0;
        // armatureDisplay.y = 300.0;
        armatureDisplay.x = -500;
        armatureDisplay.y = -100;
        this.container.addChild(armatureDisplay);

        console.log(armatureDisplay);
    }
}