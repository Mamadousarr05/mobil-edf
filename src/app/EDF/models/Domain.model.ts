import { Activity } from "./Activity.model";

export class Domain {
  constructor(
    public id?: string,
    public name?: string,
    public activities?: Activity[]
  ) {}
}
