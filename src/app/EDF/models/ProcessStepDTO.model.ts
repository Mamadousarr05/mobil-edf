import { ProcessStep } from "./ProcessStep.model";

export class ProcessStepDTO {
  constructor(
    public id?: string,
    public status?: string,
    public processStep?: ProcessStep,
    public auteur?: any,
    public commentaire?: string,
    public ccMails?: string
  ) {}
}
