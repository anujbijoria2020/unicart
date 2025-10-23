interface Hashingtype {
    password: string;
    saltRounds: number;
}
interface comparePasswordType {
    password: string;
    hashedPassword: string;
}
export declare const HashPassword: ({ password, saltRounds }: Hashingtype) => Promise<string>;
export declare const comparePassword: ({ password, hashedPassword }: comparePasswordType) => Promise<boolean>;
export {};
//# sourceMappingURL=hashPassword.d.ts.map