import { ProcessStep } from "./ProcessStep.model";
import { User } from "./User.model";

export class Process {
  constructor(
    public id?: string,
    public status?: string,

    public currentStepId?: string,

    public firstStepId?: string,

    public isCompleted?: boolean,

    public processSteps?: ProcessStep[],

    public users?: User[],
    public initiateur?: User,

    public initiateurId?: string,
    public startDate?: Date,
    public endDate?: Date

  ) {}
}
