export const TILE_SIZE = 16;
export const CHUNK: { rows: number; columns: number; size:number, raio: number } = {
    rows: 64, columns: 64, size: 64, raio: 1
};
export const N_TILES: { ruas: number, calcadas: number, predios: number } = {
    ruas: 4, calcadas: 1, predios: 10 //tiles
}

const DIA = 72000;
const NOITE = 72000;
const CICLO = DIA + NOITE;
const HORA = CICLO/24;
const MIN = HORA/60;
const AMANHECER = 12*(NOITE/CICLO);

export const DURACAO = {
    dia: DIA,
    noite: NOITE,
    ciclo: CICLO,
    hora: HORA,
    minuto: MIN,
    amanhecer: AMANHECER,
    anoitecer: 24 - AMANHECER,
} as const;

export const Z = {
    chao: -10, atores: 0, sobreposicao: 10, hud: 20
};

export const CAMERA = {
    zoom: 3,
    elasticity: 0.4,
    friction: 0.7, 
}