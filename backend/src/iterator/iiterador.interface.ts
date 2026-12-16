export interface IIterador {
  primero(): void;
  siguiente(): void;
  haTerminado(): boolean;
  elementoActual(): object | null;
  ultimo(): void;
}