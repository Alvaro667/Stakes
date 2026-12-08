import {
    DefaultLoader,
    Engine,
    ExcaliburGraphicsContext,
    Scene,
    SceneActivationContext,
} from "excalibur";

import { Player } from "../actors/PlayerTemp";
import { AmmoIndicator } from "../ui/AmmoIndicator";
import { chunkLoader } from "../world/ChunkManager";
import { worldSeed } from "../world/CoordsConverter";
import { CAMERA } from "../config/WorldConfig";
import { TimeSystem } from "../systems/TimeSystem";


export class MyLevel extends Scene {

    private baseSeed: number | undefined = undefined; //input do usuário
    private seed = worldSeed(this.baseSeed)
    private chunks = new chunkLoader(this, this.seed);
    private times = new TimeSystem();
    private clockEl = document.getElementById("clock");
    private lastMinute = -1;
    private nightEl = document.getElementById("night");
    private player!: Player;
    
    
    
    
    override onInitialize(engine: Engine): void {
        if(this.clockEl) this.clockEl.hidden = false;   
        if(this.nightEl) this.nightEl.hidden = false;   
         
        // Scene.onInitialize is where we recommend you perform the composition for your game
        const ammoIndicator = new AmmoIndicator();
        this.player = new Player(this, ammoIndicator);
        this.add(this.player); // Actors need to be added to a scene to be drawn
        this.add(ammoIndicator);
        this.camera.pos.clone(this.player.pos);
        this.camera.strategy.elasticToActor(this.player, CAMERA.elasticity, CAMERA.friction);
        this.camera.zoom = CAMERA.zoom;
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
        this.chunks.update(this.player.pos);
        this.times.update(elapsedMs);

        const minuto = this.times.horas * 60 + this.times.minutos;
        if (minuto !== this.lastMinute && this.clockEl) {
        this.lastMinute = minuto;
        const horas = String(this.times.horas).padStart(2, "0");
        const minutos = String(this.times.minutos).padStart(2, "0");
        this.clockEl.textContent = "Dia " + this.times.dia + " " + horas + ":" + minutos;
        }

        if(this.nightEl) this.nightEl.style.opacity = String(this.times.opacity);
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
