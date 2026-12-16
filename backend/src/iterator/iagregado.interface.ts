import { IIterador } from './iiterador.interface';

export interface IAgregado {
  crearIterador(elementos: object[]): IIterador;
}