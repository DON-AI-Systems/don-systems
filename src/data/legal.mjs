// The operator's public contact data. Empty fields show as "noch offen" and block a production deploy.
export const legal = {
  name: "",
  street: "",
  city: "",
  email: "info@donsystems.de",
};

/** @param {typeof legal} data */
export const legalComplete = (data) => Object.values(data).every((value) => value.trim() !== "");
