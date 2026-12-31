// Public user profile returned by the API.
export interface User {
  // Unique identifier for the user.
  id: string;

  // User's given name.
  first_name: string;

  // User's family name.
  last_name: string;

  // User's email address.
  email: string;

  // Determines the user's permissions.
  role: "customer" | "admin";

  // Timestamp when the user record was created.
  created_at: Date;

  // Timestamp when the user record was last updated.
  updated_at: Date;
}

// Internal user representation that includes authentication credentials.
export interface UserWithPassword extends User {
  // Bcrypt password hash stored in the database.
  password_hash: string;
}
