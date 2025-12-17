import { StepAction } from "./StepAction.model";

export class ProcessStep {
  constructor(
    public id?: string,

    public name?: string,

    public description?: string,

    public status?: string,

    public processValidationEquipePrestaId?: string,

    public nextProcessStep?: ProcessStep,

    public nextProcessStepId?: string,

    public previousProcessStep?: ProcessStep,

    public previousProcessStepId?: string,
    public processingRoles?:string[],

    public stepActions?: StepAction[]
  ) {}
}
