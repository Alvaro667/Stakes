import { Random, vec, Vector } from "excalibur";
import { CHUNK, TILE_SIZE } from "../config/WorldConfig";

export function pixelToChunk(pixelCoord: Vector) {
    return vec(Math.floor(pixelCoord.x / (CHUNK.size * TILE_SIZE)), Math.floor(pixelCoord.y / (CHUNK.size * TILE_SIZE)));
}

export function chunkToPixel(chunkCoord: Vector) {
    return chunkCoord.scale(CHUNK.size * TILE_SIZE);
}

enum seedDeQueEnum { //dá pra trocar essa estrutura
    "terreno" = 561,
    "loot" = 486,
    "spawn" = 786,
    "relogio" = 189
}

type seedDeQue = keyof typeof seedDeQueEnum;

export function chunkSeed(seed: number, chunkCoord: Vector, tipo: seedDeQue) { //vec(0,0) para seeds globais
    return seed + 54194 * chunkCoord.x + 46 * chunkCoord.y + 566469872 + seedDeQueEnum[tipo];
}

export function worldSeed(input: number | undefined) {
    const rand = new Random(input);
    return rand.integer(0, 10000000000000);
}