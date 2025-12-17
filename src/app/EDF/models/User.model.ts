import { Sanction } from "./Sanction.model";
import { SessionRequest } from "./SessionRequests.model";
import { Signature } from "./Signature.model";
import { TeamActivity } from "./TeamActivities";

export class User {
  constructor(
    public id?: string,
    public prenom?: string,
    public nom?: string,
    public email?: string,
    public matricule?: string,
    public identifiant?: string,
    public interne?: boolean,
    public structure?: string,
    public teamActivies?: TeamActivity,
    public roles?: any[],
    public structureId?: string,
    public sanctions?: Sanction[],
    public isSanctioned?: boolean,
    public sessionRequests?: SessionRequest[],
    public signature?: Signature[],
    public profileImage?: string // ➡ Ajout de la propriété pour la photo

  ) {}

  // hasActiveSanction(): boolean {
  //   // if (this.sanctions) {
  //   //   const now = new Date();
  //   //   const activeSanction = this.sanctions.find(
  //   //     (sanction) => sanction.endDate && new Date(sanction.endDate) > now
  //   //   );

  //   //   return !!activeSanction;
  //   // }

  //   if (this.isSanctioned) {
  //     return true;
  //   }
  //   return false;
  // }
}
