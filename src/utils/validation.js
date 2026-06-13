export const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

export const validatePatient = (data) => {
  const errors = {};
  if (!data.name?.trim()) errors.name = "Required";
  if (!data.age || isNaN(data.age)) errors.age = "Required";
  if (!data.disease?.trim()) errors.disease = "Required";
  if (!data.contact?.trim()) errors.contact = "Required";
  return errors;
};

export const validateAppointment = (data) => {
  const errors = {};
  if (!data.patientName?.trim()) errors.pn = "Patient name required";
  if (!data.date) errors.dt = "Date required";
  return errors;
};

export const validateLogin = (data) => {
  const errors = {};
  if (!data.email || !isValidEmail(data.email)) errors.email = "Valid email required";
  if (!data.pw || data.pw.length < 6) errors.pw = "Min 6 characters";
  return errors;
};

export const validateSignup = (data) => {
  const errors = {};
  if (!data.name?.trim()) errors.name = "Name required";
  if (!data.email || !isValidEmail(data.email)) errors.email = "Valid email required";
  if (!data.pw || data.pw.length < 6) errors.pw = "Min 6 characters";
  return errors;
};
