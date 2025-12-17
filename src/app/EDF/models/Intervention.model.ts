import { User } from "./User.model";
 
export class Intervention {
  constructor(
    public id?: string,
  
    public note?: number,

    public userId?: string,
    public commentaire?: string,
    public actionDate?: Date,
public auteurCommentaire?:string,
    // Données supplémentaires (simpliPro)
    public creationDate?: Date,
    public phoneNumber?: string,
    public numeroDemande?: string,
    public nameClient?: string,
    public contactNumber?: string,
    public offer?: string,
    public customerAddress?: string,
    public customerLatitude?: string,
    public customerLongitude?: string,
    public zone?: string,
    public status?: string,
  ) {}
}
 