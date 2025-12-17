import { Module } from "./Module.model";
import { Role } from "./role.model";
import { SessionRequest } from "./SessionRequests.model";
import { User } from "./User.model";

export class Session {
  constructor(
    public id?: string,
    public name?: string,
    public lieux?: string,
    public population?: number,
    public startDate?: Date,
    public endDate?: Date,
    public modules?: Module[],
    public formateurs?: User[],
    public open?: boolean,

    public cibles?: User[],
    public ciblesData?: any[],
    public profiles?: Role[],
    public participants?: User[],
    public ccMails?: string[],

    public sessionRequests?: SessionRequest[]
  ) {}
}
