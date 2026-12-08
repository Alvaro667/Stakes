import { 
    Random,
    Sprite,
    SpriteSheet,
    TileMap,
    Vector,
 } from "excalibur";

import { TILE_SIZE, CHUNK, Z } from "../config/WorldConfig";
import { Resources } from "../resources/resources";
import { generateLevel } from "./ChunkGenerator";
import { chunkSeed, chunkToPixel } from "./CoordsConverter";


type Sprites = {
    predio:  Sprite;
    casa:    Sprite;
    rua:     Sprite[];
    calcada: Sprite[];
}

let tilemap!: TileMap;
let sprites!: Sprites;

const alvaroPack = Resources.Tiles;

const spriteSheet = SpriteSheet.fromImageSource({
    image: alvaroPack,
    grid: {
        rows:    12,
        columns: 11,
        spriteHeight: 16,
        spriteWidth:  16,
    },
    spacing: {
        margin: {
            x: 1,
            y: 1,
        },
    },
});

sprites = {
    rua: [
        spriteSheet.getSprite(0, 0),
        spriteSheet.getSprite(1, 0),
        spriteSheet.getSprite(2, 0),
        spriteSheet.getSprite(3, 0),
    ],
    calcada: [
        spriteSheet.getSprite(0, 1),
        spriteSheet.getSprite(1, 1),
        spriteSheet.getSprite(2, 1),
        spriteSheet.getSprite(3, 1),
    ],
    predio: spriteSheet.getSprite(0, 2),
    casa:   spriteSheet.getSprite(0, 3),
}

export function buildMap(coord: Vector, seed: number){
    const RNGchunk = new Random(chunkSeed(seed, coord, "terreno"));
    
    tilemap = new TileMap({
        rows: CHUNK.rows,
        columns: CHUNK.columns,
        tileWidth: TILE_SIZE,
        tileHeight: TILE_SIZE,
    });
    tilemap.z = Z.chao;
    tilemap.pos = chunkToPixel(coord);

    const level = generateLevel(seed, coord);

    level.forEach((linha, y) => {
        linha.forEach((elemento, x) => {
            const tile = tilemap.getTile(x, y);
            if(!tile) return;
            if (elemento == " ") tile.addGraphic(sprites.rua[RNGchunk.integer(0, sprites.rua.length-1)]);
            else if (elemento == "c") tile.addGraphic(sprites.casa);
            else if (elemento == "b"){
                tile.addGraphic(sprites.predio);
                tile.isSolid = true;
            }
            /*if (elemento == "s")*/
            else tile.addGraphic(sprites.calcada[RNGchunk.integer(0, sprites.calcada.length-1)]);
        });
    });

    return {tilemap: tilemap, level: level};
}