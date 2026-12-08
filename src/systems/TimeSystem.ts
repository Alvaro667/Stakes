import { DURACAO } from "../config/WorldConfig";

function timeConverter(tempoMs: number){
    const dias = Math.floor(tempoMs/DURACAO.ciclo);
    tempoMs %= DURACAO.ciclo;
    const horas = Math.floor(tempoMs/DURACAO.hora);
    tempoMs %= DURACAO.hora;
    const mins = Math.floor(tempoMs/DURACAO.minuto);
    return {dia: dias, hora: horas, min: mins};
}

export class TimeSystem {
    private timePassed = 0;
    private data = timeConverter(0);
    private horario = 0;
    private _opacity = 0;
    private _ehNoite = false;
    private ultimoMinuto = -1
    constructor(tempo?: number){
        this.timePassed = tempo ?? 15 * DURACAO.hora + DURACAO.ciclo;
        this.atualiza();
    }

    update(elapsedMs: number){
        this.timePassed += elapsedMs;
        this.atualiza();
    }

    private atualiza(){
        if(this.ultimoMinuto != Math.floor(this.timePassed / DURACAO.minuto)){
            this.data = timeConverter(this.timePassed);
            this.ultimoMinuto = Math.floor(this.timePassed / DURACAO.minuto);
        }
        this.horario = (this.timePassed % DURACAO.ciclo) / DURACAO.hora;
        this._opacity =  Math.min(1, Math.max(0, 0.3 + 2.5*Math.cos(Math.PI*(this.horario-1)/11)))*0.8;
        this._ehNoite = this.horario < DURACAO.amanhecer || this.horario >= DURACAO.anoitecer;

    }
    

    get opacity(){
        return this._opacity;
    }

    get ehNoite(){
        return this._ehNoite;
    }    
    
    get dia(){
        return this.data.dia;
    }

    get horas(){
        return this.data.hora;
    }

    get minutos(){
        return this.data.min;
    }
}