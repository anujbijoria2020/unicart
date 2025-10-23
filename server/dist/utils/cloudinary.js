import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import dotenv from "dotenv";
dotenv.config();
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
// Multer setup: store files in memory
export const upload = multer({ storage: multer.memoryStorage() });
// Handle multiple uploads
export const uploadToCloudinary = async (files) => {
    const uploadPromises = files.map((file) => {
        return new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream({ folder: "products" }, // optional folder
            (error, result) => {
                if (error)
                    reject(error);
                else
                    resolve(result?.secure_url || "");
            });
            stream.end(file.buffer);
        });
    });
    const urls = await Promise.all(uploadPromises);
    return urls;
};
//# sourceMappingURL=cloudinary.js.map