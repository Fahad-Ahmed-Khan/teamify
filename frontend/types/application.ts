import { IdeaType } from "./ideaTypes";
import { UserType } from "./user";

export interface ApplicationsType {
  _id: string;
  startup: IdeaType;
  applicant: UserType;
  applicantRole: string;
  status: string;
  appliedAt: string;
}
