import bcrypt from 'bcryptjs';
import { hash } from 'zod';
export const HashPassword = async ({ password, saltRounds }) => {
    return await bcrypt.hash(password, saltRounds);
};
export const comparePassword = async ({ password, hashedPassword }) => {
    return await bcrypt.compare(password, hashedPassword);
};
//# sourceMappingURL=hashPassword.js.map