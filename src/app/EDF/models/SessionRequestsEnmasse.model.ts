import { Session } from "./Session.model";
import { Structure } from "./Structure.model";
import { User } from "./User.model";

export class SessionRequestEnMasse {
  constructor(
    public commentaire?: string,
    public sessions?: Session[],
    public requesters?: User[],
    public structures?: Structure[],
    public emailValidateur?: string
  ) {}
}
