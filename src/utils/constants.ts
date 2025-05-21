export const passwordChecklist = [
  {
    label: "Must have a minimum of 8 characters",
    validate: (pw: string) => pw.length >= 8,
  },
  {
    label: "Must contain numbers",
    validate: (pw: string) => /\d/.test(pw),
  },
  {
    label: "Must contain upper and lower case letters",
    validate: (pw: string) => /[a-z]/.test(pw) && /[A-Z]/.test(pw),
  },
];
