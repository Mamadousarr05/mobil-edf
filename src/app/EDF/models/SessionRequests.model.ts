import { User } from "./User.model";

export class SessionRequest {
  constructor(
    public id?: string,
    public status?: string,
    public commentaire?: string,
    public sessionId?: string,
    public requesterId?: string,
    public requestDate?: Date,
    public requester?: User[],
    public sessionRequestActions?: any[],
    public initiateur?: any,
    public interne?: boolean,
    public emailValidateur?: string
  ) {}
}
