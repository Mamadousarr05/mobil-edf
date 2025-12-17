import { Activity } from "./Activity.model";

export class Module {
  constructor(
    public id?: string,
    public name?: string,
    public activityId?: string,
    public activity?: Activity,
    public rate: number = 0,
    public cdc: boolean = false,
    public conception: boolean = false,
    public read: boolean = false,
    public rc: boolean = false,
    public objectif?: string,
    public contenue?: string,
  ) {}
}
