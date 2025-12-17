import { Activity } from "./Activity.model";
import { SessionRequest } from "./SessionRequests.model";
import { Structure } from "./Structure.model";
import { User } from "./User.model";

export class Team {
  constructor(
    public id?: string,
    public name?: string,
    public status?: string,
    public structureId?: string,
    public structure?: Structure,
    public activities?: Activity[],
    public users?: User[],
    public sessionRequests?: SessionRequest[]
  ) {}
}
