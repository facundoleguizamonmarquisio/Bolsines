import { IIterador } from './iiterador.interface';
import { Bolsin } from '../bolsin/bolsin.entity';
import { ComisionMedica } from '../comision-medica/comision-medica.entity';

export class IteradorBolsines implements IIterador {
  private bolsines: Bolsin[];
  private posicionActual: number;
  private filtros: object[];

  // new(filtros, bolsines): en TypeScript es el constructor
  // filtros[0] = ComisionMedica de origen
  constructor(filtros: object[], bolsines: Bolsin[]) {
    this.filtros = filtros;
    this.bolsines = bolsines;
    this.posicionActual = 0;
  }

  primero(): void {
    this.posicionActual = 0;
  }

  siguiente(): void {
    this.posicionActual++;
  }

  haTerminado(): boolean {
    return this.posicionActual >= this.bolsines.length;
  }

  ultimo(): void {
    this.posicionActual = this.bolsines.length - 1;
  }

  // Devuelve el bolsín actual solo si cumple los filtros; si no, null
  elementoActual(): object | null {
    const bolsin = this.bolsines[this.posicionActual];
    if (!bolsin) return null;
    return this.aplicarFiltros() ? bolsin : null;
  }

  // Msgs: esTuCMOrigen() y sosEnviado() sobre el bolsín actual
  aplicarFiltros(): boolean {
    const bolsin = this.bolsines[this.posicionActual];
    const cmOrigen = this.filtros[0] as ComisionMedica;
    return bolsin.esTuCMOrigen(cmOrigen) && bolsin.sosEnviado();
  }
}