const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is not defined in environment variables.");
}

export const JWT_SECRET:string = jwtSecret;
export const JWT_EXPIRES_IN:string = process.env.JWT_EXPIRES_IN ?? "1d";
