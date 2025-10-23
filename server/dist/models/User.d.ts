import mongoose from 'mongoose';
export declare const User: mongoose.Model<{
    firstName: string;
    email: string;
    password: string;
    role: string;
    lastName?: string | null;
    CurrentOtp?: string | null;
    otpExpiresAt?: NativeDate | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    firstName: string;
    email: string;
    password: string;
    role: string;
    lastName?: string | null;
    CurrentOtp?: string | null;
    otpExpiresAt?: NativeDate | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    firstName: string;
    email: string;
    password: string;
    role: string;
    lastName?: string | null;
    CurrentOtp?: string | null;
    otpExpiresAt?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    firstName: string;
    email: string;
    password: string;
    role: string;
    lastName?: string | null;
    CurrentOtp?: string | null;
    otpExpiresAt?: NativeDate | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    firstName: string;
    email: string;
    password: string;
    role: string;
    lastName?: string | null;
    CurrentOtp?: string | null;
    otpExpiresAt?: NativeDate | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    firstName: string;
    email: string;
    password: string;
    role: string;
    lastName?: string | null;
    CurrentOtp?: string | null;
    otpExpiresAt?: NativeDate | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=User.d.ts.map