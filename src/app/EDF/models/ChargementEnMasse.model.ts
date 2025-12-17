

export class UsersChargement {
    constructor(
      public prenom?: string,
      public nom?: string,
      public email?: string,
      public matricule?: string,
      public cni?: string,
      public providerName?: string,
      public team?: any,
      public roles?: any[],
   
    ) {}
  }

  export class ModulesChargement {
    constructor(
      public nomModule?: string,
      public nomActivite?: string,
      public nomDomaine?: string,
      public rate?: number,
      public cdc?: string,
      public conception?: string,
      public read?: any,
      public rc?: any[],
    ) {}
  }