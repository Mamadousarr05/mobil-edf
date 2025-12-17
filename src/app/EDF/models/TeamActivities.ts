import { Activity } from "./Activity.model";
import { Team } from "./Team.model";

export class TeamActivity {
    constructor(
      public id?: string,
      public teamId?: string,
      public team?: Team,
      public activityId?:string,
      public activity?:Activity,
    
      
    ) {}
  }