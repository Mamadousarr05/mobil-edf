import { Team } from "./Team.model";
import { User } from "./User.model";

export class Structure {
  constructor(
    public id?: string,
    public parentId?: string,
    public name?: string,
    public nomComplet?: string,
    public sigle?: string,
    public type?: string,
    public mailingList?: string,
    public interne?: boolean,
    public selected?: boolean,
    public participantCount?: number,
    public managerId?: string,
    public users?: User[],
    public teams?: Team[]
  ) {}
}
