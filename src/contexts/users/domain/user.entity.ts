export type User = {
  id: string;
  username: string;
  email: string | null;
  password: string;
  role: "visitor" | "admin";
  createdAt?: Date;
};

/**
 * @openapi
 * components:
 *   schemas:
 *     PublicUser:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         username:
 *           type: string
 *         email:
 *           type: [string, "null"]
 *           format: email
 *         role:
 *           type: string
 *           enum: [visitor, admin]
 *         created_at:
 *           type: string
 *           format: date-time
 */
export type PublicUser = Omit<User, "password">;
