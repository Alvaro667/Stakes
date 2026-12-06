export const TILE_SIZE = 16;
export const CHUNK: { rows: number; columns: number; size:number, raio: number } = {
    rows: 64, columns: 64, size: 64, raio: 1
};
export const N_TILES: { ruas: number, calcadas: number, predios: number } = {
    ruas: 4, calcadas: 1, predios: 10 //tiles
}

export const DURACAO_DIA = 720000; //720000 ms = 12 minutes
export const DURACAO_NOITE = 720000;

export const Z = {
    chao: -10, atores: 0, sobreposicao: 10, hud: 20
};

export const CAMERA = {
    zoom: 2,
    elasticity: 0.2,
    friction: 0.7, 
}