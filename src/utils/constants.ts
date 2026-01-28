import { ISelectOptions } from "./types";

// export const passwordChecklist = [
//   {
//     label: "Must have a minimum of 8 characters",
//     validate: (pw: string) => pw.length >= 8,
//   },
//   {
//     label: "Must contain numbers",
//     validate: (pw: string) => /\d/.test(pw),
//   },
//   {
//     label: "Must contain upper and lower case letters",
//     validate: (pw: string) => /[a-z]/.test(pw) && /[A-Z]/.test(pw),
//   },
// ];

export const passwordChecklist = [
  {
    label: "Must have a minimum of 8 characters",
    validate: (pw: string) => pw.length >= 8,
  },
  {
    label: "Must contain at least one number",
    validate: (pw: string) => /\d/.test(pw),
  },
  {
    label: "Must contain both upper and lower case letters",
    validate: (pw: string) => /[a-z]/.test(pw) && /[A-Z]/.test(pw),
  },
  {
    label: "Must contain at least one special character",
    validate: (pw: string) => /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/.test(pw),
  },
];

// /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,

export const stateOptions: ISelectOptions[] = [
  { label: "Abia", value: "Abia" },
  { label: "FCT", value: "FCT" },
  { label: "Adamawa", value: "Adamawa" },
  { label: "Akwa-Ibom", value: "Akwa-Ibom" },
  { label: "Anambra", value: "Anambra" },
  { label: "Bauchi", value: "Bauchi" },
  { label: "Bayelsa", value: "Bayelsa" },
  { label: "Benue", value: "Benue" },
  { label: "Borno", value: "Borno" },
  { label: "Cross River", value: "Cross River" },
  { label: "Delta", value: "Delta" },
  { label: "Ebonyi", value: "Ebonyi" },
  { label: "Edo", value: "Edo" },
  { label: "Ekiti", value: "Ekiti" },
  { label: "Enugu", value: "Enugu" },
  { label: "Gombe", value: "Gombe" },
  { label: "Imo", value: "Imo" },
  { label: "Jigawa", value: "Jigawa" },
  { label: "Kaduna", value: "Kaduna" },
  { label: "Kano", value: "Kano" },
  { label: "Katsina", value: "Katsina" },
  { label: "Kebbi", value: "Kebbi" },
  { label: "Kogi", value: "Kogi" },
  { label: "Kwara", value: "Kwara" },
  { label: "Lagos", value: "Lagos" },
  { label: "Nassarawa", value: "Nassarawa" },
  { label: "Niger", value: "Niger" },
  { label: "Ogun", value: "Ogun" },
  { label: "Ondo", value: "Ondo" },
  { label: "Osun", value: "Osun" },
  { label: "Oyo", value: "Oyo" },
  { label: "Plateau", value: "Plateau" },
  { label: "Rivers", value: "Rivers" },
  { label: "Sokoto", value: "Sokoto" },
  { label: "Taraba", value: "Taraba" },
  { label: "Yobe", value: "Yobe" },
  { label: "Zamfara", value: "Zamfara" },
];

// Countries are now fetched dynamically from the backend via useCountries hook
// This ensures the list is always in sync with backend and reflects commented/active countries

export function gramsToKg(grams: number, decimalPlaces: number = 2): number {
  if (isNaN(grams)) return 0;
  const kg = grams / 1000;
  return parseFloat(kg.toFixed(decimalPlaces));
}
