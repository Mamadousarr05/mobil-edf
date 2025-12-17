import { User } from "./User.model";
 
export class Sanction {
  constructor(
    public id?: string,
    public actionDate?: Date,
    public endDate?: Date,
    public reason?: string,
    public type?: string,
    public parentSanctionId?: string,
    public userId?: string,
    public responsableUserId?: string,
    public sanctionedUser?: User,
    public responsableUser?: User
  ) {}
}
 