
export interface ChangeDetail {
  original: string;
  changedTo: string;
  reason: string;
}

export interface HumanizeResult {
  humanizedText: string;
  changes: ChangeDetail[];
}
