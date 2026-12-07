import { buildMap } from "./ChunkBuilder";
import { pixelToChunk } from "../world/CoordsConverter";
import { CHUNK } from "../config/WorldConfig";
import { Scene, TileMap, vec, Vector } from "excalibur";

export class chunkLoader{
    private loadedChunks = new Map< string, {tilemap: TileMap, level: string[][]} >(); //<string, {vet:Vector, map:TileMap}> caso queira múltiplos
    private chunkCoords: Vector | null = null;
    private scene: Scene;
    private seed: number;

    constructor(scene: Scene, seed:number){
        this.scene = scene;
        this.seed = seed;
    }

    update(playerPos: Vector){
        if(this.chunkCoords == null ? false : pixelToChunk(playerPos).equals(this.chunkCoords)) return;
        
        this.chunkCoords = pixelToChunk(playerPos);

        const desiredChunks = new Map<string, Vector>();
        for (let h = - CHUNK.raio; h <= CHUNK.raio; h++) {
            for (let v = - CHUNK.raio; v <= CHUNK.raio; v++) {
                desiredChunks.set(vec(this.chunkCoords.x + h, this.chunkCoords.y + v).toString(), vec(this.chunkCoords.x + h, this.chunkCoords.y + v));
            }   
        }

        this.loadedChunks.forEach((chunk, chave) => {
            if(!desiredChunks.has(chave)){
                this.scene.remove(chunk.tilemap);
                this.loadedChunks.delete(chave);
            }               
        });

        desiredChunks.forEach( (coords, chave) => {
            if(!this.loadedChunks.has(chave)){
                const chunk = buildMap(coords, this.seed);
                this.loadedChunks.set(chave, chunk);
                this.scene.add(chunk.tilemap);
            }
        });
    }



}

