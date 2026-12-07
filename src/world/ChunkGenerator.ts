import { Random, /*vec,*/ Vector } from "excalibur";
import { CHUNK, N_TILES } from "../config/WorldConfig";
import { ORIGEM } from "./stamps/ChunkZero";
import { chunkSeed } from "./CoordsConverter";

const D: number[][] = [
    [ 0,  1], //trocar por vetor depois?
    [ 0, -1],
    [ 1,  0],
    [-1,  0],
];

function celValida( matriz: any[][], linha: number, coluna: number ): boolean {
    return linha >= 0 && linha < matriz.length && coluna >= 0 && coluna < matriz[0].length;
}

function nVizinhos( visitados: boolean[][], linha: number, coluna: number ): number {
    //conta vizinhos não visitados
    var numero: number = 0;
    for (let i = 0; i < 4; i++)
        if (
            celValida(visitados, linha + D[i][0], coluna + D[i][1]) &&
            !visitados[linha + D[i][0]][coluna + D[i][1]]
        ) numero += 1 << i;
    return numero;
}

function direcaoVizinho(matriz: string[][], lCel: number, cCel: number, RNG: Random) {
    //base: coordenadas do labirinto
    let direcoes: number[] = [];
    const valor = Number(matriz[lCel][cCel]);
    for (let i = 0; i < D.length; i++)
        if ((valor >> i) & 1) direcoes[direcoes.length] = i;
    return [...D[direcoes[RNG.integer(0, direcoes.length - 1)]]];
}

function geraLabirinto(seed: number, chunkCoords: Vector): string[][] {
    const RNGchunk = new Random(chunkSeed(seed, chunkCoords, "terreno"));
    
    let labirinto: string[][] = [
        [" ", "s", " ", "s", " ", "s", " ", "s", " "],
        ["s", "s", "s", "s", "s", "s", "s", "s", "s"],
        [" ", "s", " ", "s", " ", "s", " ", "s", " "],
        ["s", "s", "s", "s", "s", "s", "s", "s", "s"],
        [" ", "s", " ", "s", " ", "s", " ", "s", " "],
        ["s", "s", "s", "s", "s", "s", "s", "s", "s"],
        [" ", "s", " ", "s", " ", "s", " ", "s", " "],
        ["s", "s", "s", "s", "s", "s", "s", "s", "s"],
        [" ", "s", " ", "s", " ", "s", " ", "s", " "]
    ]//talvez eu aumente os chunks?
    
    let visitados: boolean[][] = [];
    for (let linha = 0; linha < (labirinto.length + 1) / 2; linha++) {
        visitados[linha] = [];
        for (let coluna = 0; coluna < labirinto[0].length / 2; coluna++)
            visitados[linha][coluna] = false;
    }
    
    //escolhe a célula inicial ao acaso

    let lCel = 2 * RNGchunk.integer(0, (labirinto.length - 1) / 2);
    let cCel = 2 * RNGchunk.integer(0, (labirinto[0].length - 1) / 2);
    let direcao: number[] = [0, 0];

    labirinto[lCel][cCel] = String(nVizinhos(visitados, lCel / 2, cCel / 2)); // divide por 2 para usar as coordenadas da matriz de visitados, que é menor que a do labirinto


    while (visitados.some((linha) => linha.includes(false))) {
        visitados[lCel / 2][cCel / 2] = true;

        while (nVizinhos(visitados, lCel / 2, cCel / 2) > 0) {
            direcao = direcaoVizinho(labirinto, lCel, cCel, RNGchunk);

            labirinto[lCel + direcao[0]][cCel + direcao[1]] = "0"; //parede vira chão

            lCel += 2 * direcao[0];
            cCel += 2 * direcao[1];

            visitados[lCel / 2][cCel / 2] = true;
            labirinto[lCel][cCel] = String(
                nVizinhos(visitados, lCel / 2, cCel / 2),
            );

            for (let i = 0; i < 4; i++) {
                if (
                    celValida(visitados, lCel / 2 + D[i][0], cCel / 2 + D[i][1]) &&
                    celValida(labirinto, lCel + 2 * D[i][0], cCel + 2 * D[i][1]) &&
                    visitados[lCel / 2 + D[i][0]][cCel / 2 + D[i][1]]
                ) {
                    labirinto[lCel + 2 * D[i][0]][cCel + 2 * D[i][1]] = String(
                        nVizinhos(visitados, lCel / 2 + D[i][0], cCel / 2 + D[i][1]),
                    );
                }
            }
        }

        for (let linha = 0; linha < labirinto.length; linha += 2)
            for (let coluna = 0; coluna < labirinto[0].length; coluna += 2)
                if (Number(labirinto[linha][coluna]) > 0) {
                    lCel = linha;
                    cCel = coluna;
                    if (celValida(visitados, lCel / 2, cCel / 2))
                        visitados[lCel / 2][cCel / 2] = true;
                    labirinto[lCel][cCel] = String(
                        nVizinhos(visitados, lCel / 2, cCel / 2),
                    );
                }
    }

    for (let linha = 0; linha < labirinto.length; linha++)
        for (let coluna = 0; coluna < labirinto[0].length; coluna++)
            if (Number(labirinto[linha][coluna]) == 0)
                labirinto[linha][coluna] = " ";

    //abre espaços no labirinto, não quero que as ruas sejam um literal labirinto, apenas que sejam conectadas
    for (let linha = 0; linha < labirinto.length; linha += 2) for (let coluna = 1; coluna < labirinto[0].length; coluna += 2) if (RNGchunk.integer(1, 100) < 40) labirinto[linha][coluna] = " ";
    for (let linha = 1; linha < labirinto.length; linha += 2) for (let coluna = 0; coluna < labirinto[0].length; coluna += 2) if (RNGchunk.integer(1, 100) < 40) labirinto[linha][coluna] = " ";

    if(chunkCoords.equals(Vector.Zero)){
        ORIGEM.forEach((linha, y) => {
            linha.forEach((elemento, x) => {
                labirinto[y][x] = elemento;
            });
        });
    }

    return labirinto;
}

function LabToLev(CoordLabirinto: number): number{
    return Math.min(Math.max(0, -(N_TILES.ruas/2) + Math.ceil(CoordLabirinto/2)*N_TILES.ruas + Math.floor(CoordLabirinto/2)*(N_TILES.predios + 2*N_TILES.calcadas)), CHUNK.size);//normalmente seria size - 1, mas usei size para ajudar na comparação 
}

function ehCalcada(xLevel: number, yLevel: number, level: string[][]): boolean{
    var ruaVizinha = false;
    for (let h = - 1; h <= 1; h++) {
        for (let v = - 1; v <= 1; v++) {
            if(celValida(level, xLevel + h, yLevel + v) && level[xLevel + h][yLevel + v] == " ") ruaVizinha = true; 
        }   
    }
    return ruaVizinha;
}

export function generateLevel(seed: number, chunk: Vector): string[][] {

    let labirinto = geraLabirinto(seed, chunk);
    var labDir = geraLabirinto(seed, chunk.add(Vector.Right)); //conferir se tá certo mesmo
    var labInf = geraLabirinto(seed, chunk.add(Vector.Down));

    for (let linha = 0; linha < labirinto.length; linha++) labirinto[linha][labirinto[0].length - 1] = labDir[linha][0];
    labirinto[labirinto.length - 1] = labInf[0];

    //conversão de labirinto para level

    let level: string[][] = [];

    for (let linha = 0; linha < CHUNK.rows; linha++) {
        level[linha] = [];
        for (let coluna = 0; coluna < CHUNK.columns; coluna++) level[linha][coluna] = " ";
    }

    for (let linha = 0; linha < labirinto.length; linha++) {
        for (let coluna = 0; coluna < labirinto[0].length; coluna++) {
            level[LabToLev(linha)][LabToLev(coluna)] = labirinto[linha][coluna];
            for (let repete = LabToLev(coluna) + 1; repete < LabToLev(coluna + 1); repete++) level[LabToLev(linha)][repete] = level[LabToLev(linha)][LabToLev(coluna)];
        }
        for (let repete = LabToLev(linha) + 1; repete < LabToLev(linha + 1); repete++) level[repete] = [...level[LabToLev(linha)]];
    }

    for (let linha = 0; linha < level.length; linha++) for (let coluna = 0; coluna < level[0].length; coluna++) if((level[linha][coluna]) == "s" && !ehCalcada(linha, coluna, level)) level[linha][coluna] = "b";

    //fim da conversão de labirinto para level

    return level;

}