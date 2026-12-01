export const checkValidaData = (email, password, name, { requireName = true } = {}) => {
  const normalizedEmail = typeof email === "string" ? email.trim() : "";
  const normalizedName = typeof name === "string" ? name.trim() : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return "Invalid email format";
  }
  if (typeof password !== "string" || password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "Password must be at least 8 characters long and contain letters & numbers";
  }
  if (requireName && (!/[\p{L}]/u.test(normalizedName) || !/^[\p{L}\p{M} .'-]+$/u.test(normalizedName))) {
    return "Enter your name using letters, spaces, apostrophes, periods, or hyphens";
  }
  return null;
};
