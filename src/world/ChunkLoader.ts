import { 
    Scene,
    Sprite,
    SpriteSheet,
    TileMap,
    Vector,
 } from "excalibur";

import { TILE_SIZE, CHUNK, Z } from "../config/WorldConfig";
import { Resources } from "../resources/resources";
import { generateLevel } from "../world/ChunkGenerator";
import { chunkToPixel } from "../world/CoordsConverter";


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
        rows: 12,
        columns: 11,
        spriteHeight: 16,
        spriteWidth: 16,
    },
    spacing: {
        margin: {
            x: 1,
            y: 1,
        },
    },
});

sprites = {
    rua: spriteSheet.getSprite(0, 0),
    calcada: spriteSheet.getSprite(0, 1),
    predio: spriteSheet.getSprite(0, 2),
    casa: spriteSheet.getSprite(0, 3),
}

export function buildMap(coord: Vector, seed: number, scene:Scene){
    tilemap = new TileMap({
        rows: CHUNK.rows,
        columns: CHUNK.columns,
        tileWidth: TILE_SIZE,
        tileHeight: TILE_SIZE,
    });
    tilemap.z = Z.chao;
    console.log("Coordenada do tilemap: " + coord + ", pos do tilemap: " + chunkToPixel(coord))
    tilemap.pos = chunkToPixel(coord);

    const level = generateLevel(seed, coord);

    level.forEach((linha, y) => {
        linha.forEach((elemento, x) => {
            if (elemento == "w") tilemap.getTile(x, y)?.addGraphic(sprites.calcada);
            if (elemento == " ") tilemap.getTile(x, y)?.addGraphic(sprites.rua);
            if (elemento == "c") tilemap.getTile(x, y)?.addGraphic(sprites.casa);
        });
    });

    scene.add(tilemap);
}