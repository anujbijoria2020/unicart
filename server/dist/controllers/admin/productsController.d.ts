import type { Request, Response } from "express";
export declare const uploadProductImages: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const AddProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const FetchAllProducts: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const EditProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const DeleteProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=productsController.d.ts.map