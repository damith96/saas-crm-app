export interface ISearchFilterSchema {
  fields: ISearchFilterParams[];
  initialValues?: Record<string, string>;
}

export interface ISearchFilterParams {
  id: string;
  placeholder?: string;
  type:
    | "text"
    | "select"
    | "email"
    | "daterange"
    | "combobox"
    | "numberrange"
    | "dateseparate";
  values?: {
    key: string;
    value: string;
  }[];
  name: string;
  isDisabled?: boolean;
  currentValue?: number | string;
}
