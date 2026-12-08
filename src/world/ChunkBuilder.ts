import { 
    Sprite,
    SpriteSheet,
    TileMap,
    Vector,
 } from "excalibur";

import { TILE_SIZE, CHUNK, Z } from "../config/WorldConfig";
import { Resources } from "../resources/resources";
import { generateLevel } from "./ChunkGenerator";
import { chunkToPixel } from "./CoordsConverter";


type Sprites = {
    rua: Sprite;
    calcada: Sprite;
    predio: Sprite;
    casa: Sprite;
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
    rua:     spriteSheet.getSprite(0, 0),
    calcada: spriteSheet.getSprite(0, 1),
    predio:  spriteSheet.getSprite(0, 2),
    casa:    spriteSheet.getSprite(0, 3),
}

export function buildMap(coord: Vector, seed: number){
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
            if (elemento == "s") tile.addGraphic(sprites.calcada);
            if (elemento == " ") tile.addGraphic(sprites.rua);
            if (elemento == "c") tile.addGraphic(sprites.casa);
            if (elemento == "b"){
                tile.addGraphic(sprites.predio);
                tile.isSolid = true;
            }
        });
    });

    return {tilemap: tilemap, level: level};
}