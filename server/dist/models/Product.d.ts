import mongoose from "mongoose";
export declare const Product: mongoose.Model<{
    description?: string | null;
    images?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
    title?: string | null;
    category?: string | null;
    gender?: string | null;
    brand?: string | null;
    price?: number | null;
    salePrice?: number | null;
    totalStock?: number | null;
    size?: string | null;
    color?: string | null;
    Tags?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
} & mongoose.DefaultTimestampProps, {}, {}, {}, mongoose.Document<unknown, {}, {
    description?: string | null;
    images?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
    title?: string | null;
    category?: string | null;
    gender?: string | null;
    brand?: string | null;
    price?: number | null;
    salePrice?: number | null;
    totalStock?: number | null;
    size?: string | null;
    color?: string | null;
    Tags?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
} & mongoose.DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    description?: string | null;
    images?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
    title?: string | null;
    category?: string | null;
    gender?: string | null;
    brand?: string | null;
    price?: number | null;
    salePrice?: number | null;
    totalStock?: number | null;
    size?: string | null;
    color?: string | null;
    Tags?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    description?: string | null;
    images?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
    title?: string | null;
    category?: string | null;
    gender?: string | null;
    brand?: string | null;
    price?: number | null;
    salePrice?: number | null;
    totalStock?: number | null;
    size?: string | null;
    color?: string | null;
    Tags?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    description?: string | null;
    images?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
    title?: string | null;
    category?: string | null;
    gender?: string | null;
    brand?: string | null;
    price?: number | null;
    salePrice?: number | null;
    totalStock?: number | null;
    size?: string | null;
    color?: string | null;
    Tags?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    description?: string | null;
    images?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
    title?: string | null;
    category?: string | null;
    gender?: string | null;
    brand?: string | null;
    price?: number | null;
    salePrice?: number | null;
    totalStock?: number | null;
    size?: string | null;
    color?: string | null;
    Tags?: {
        prototype: mongoose.Types.DocumentArray<any, any> | unknown[] | mongoose.Types.DocumentArray<{
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> & {
            [x: number]: unknown;
            [x: symbol]: unknown;
            [x: string]: unknown;
        }> | unknown[];
        [Symbol.species]: any[];
        of?: {} | null;
        from?: {} | null;
        isArray?: {} | null;
        fromAsync?: {} | null;
    } | null;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=Product.d.ts.map