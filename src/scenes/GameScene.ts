import {
    DefaultLoader,
    Engine,
    ExcaliburGraphicsContext,
    Scene,
    SceneActivationContext,
    vec,
    Vector,
} from "excalibur";

import { Player } from "../actors/player";
import { AmmoIndicator } from "../ui/AmmoIndicator";
import { buildMap } from "../world/ChunkLoader";
import { worldSeed } from "../world/CoordsConverter";
import { CAMERA } from "../config/WorldConfig";



export class MyLevel extends Scene {

    private baseSeed: number | undefined = undefined; //input do usuário
    private seed = worldSeed(this.baseSeed)
    private chunkCoordenadas = vec(0, 0);
    private player!: Player;




    override onInitialize(engine: Engine): void {
        // Scene.onInitialize is where we recommend you perform the composition for your game
        const ammoIndicator = new AmmoIndicator();
        this.player = new Player(this, ammoIndicator);
        this.add(this.player); // Actors need to be added to a scene to be drawn
        this.add(ammoIndicator);
        this.camera.pos = this.player.pos;
        this.camera.strategy.elasticToActor(this.player, CAMERA.elasticity, CAMERA.friction);
        this.camera.zoom = CAMERA.zoom;


        buildMap(this.chunkCoordenadas, this.seed, this)
        buildMap(this.chunkCoordenadas.add(Vector.Left), this.seed, this)
        buildMap(this.chunkCoordenadas.add(Vector.Down), this.seed, this)
        buildMap(this.chunkCoordenadas.add(Vector.Down).add(Vector.Left), this.seed, this)
        //console.log(ChunkGenerator.generateLevel(123456, this.chunkCoordenadas));
    }

    override onPreLoad(loader: DefaultLoader): void {
        // Add any scene specific resources to load
    }

    override onActivate(context: SceneActivationContext<unknown>): void {
        // Called when Excalibur transitions to this scene
        // Only 1 scene is active at a time
    }

    override onDeactivate(context: SceneActivationContext): void {
        // Called when Excalibur transitions away from this scene
        // Only 1 scene is active at a time
    }

    override onPreUpdate(engine: Engine, elapsedMs: number): void {

        // Called before anything updates in the scene
    }

    override onPostUpdate(engine: Engine, elapsedMs: number): void {
        // Called after everything updates in the scene
    }

    override onPreDraw(ctx: ExcaliburGraphicsContext, elapsedMs: number): void {
        // Called before Excalibur draws to the screen
    }

    override onPostDraw(ctx: ExcaliburGraphicsContext, elapsedMs: number): void {
        // Called after Excalibur draws to the screen
    }
}
