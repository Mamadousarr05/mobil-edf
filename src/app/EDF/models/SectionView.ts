import { Domain } from "./Domain.model";
import { Module } from "./Module.model";

export class SectionView {
  constructor(
    public edfAdmin?: boolean,
    public edfResponsablePrestataire?: boolean,
    public edfFormateur?: boolean,
    public edfBase?: boolean,
    public jambarAdmin?: boolean,
    public edfControlleur?: boolean
  ) {}
}
