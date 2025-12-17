import { Domain } from "./Domain.model";
import { Module } from "./Module.model";

export class Signature {
  constructor(
    public id?: string,
    public date?: Date,
    public presence?: Boolean,
    public userId?: string,
    public sessionId?: string,
  ) {}
}
