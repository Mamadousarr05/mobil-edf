import { Domain } from "./Domain.model";
import { Module } from "./Module.model";

export class Activity {
  constructor(
    public id?: string,
    public name?: string,
    public domainId?: string,
    public domain?: Domain,

    public modules?: Module[]
  ) {}
}
