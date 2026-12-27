export const PASSWORD_MIN_LENGTH = 8;
/** Supabase (bcrypt) ignores anything beyond 72 bytes, so longer passwords are rejected up front. */
export const PASSWORD_MAX_LENGTH = 72;
export const PASSWORD_HINT = `Use at least ${PASSWORD_MIN_LENGTH} characters, with a letter and a number.`;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function validateEmail(email: string): string | null {
  if (!email) return "Enter your email address.";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address, like name@example.com.";
  }
  return null;
}

/** Letters from any script count (for example Amharic), so people can use their own language. */
export function validatePassword(password: string): string | null {
  if (!password) return "Enter a password.";
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  // Counted in bytes, as Supabase does: an Amharic letter takes three.
  if (new TextEncoder().encode(password).length > PASSWORD_MAX_LENGTH) {
    return "That password is too long. Try a shorter one.";
  }
  if (!/\p{L}/u.test(password) || !/\d/.test(password)) {
    return "Password must include at least one letter and one number.";
  }
  return null;
}

export function validatePasswordMatch(password: string, confirmation: string): string | null {
  return password === confirmation ? null : "Passwords do not match.";
}
