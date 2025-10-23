import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "../ui/label";
import { Info, CirclePlus, Pencil } from "lucide-react";
import { useState, type FormEvent } from "react";
import ImageUpload from "./ImageUpload";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import {
  fetchAllProducts,
  addNewProduct,
  editProduct,
  type AddProductPayload,
} from "@/store/admin/product-slice";
import type { AppDispatch } from "@/store/store";
import { addProductFormElements } from "@/config";

interface ProductDialogProps {
  mode: "add" | "edit";
  Product?: AddProductPayload;
}

export const ProductDialog = ({ mode, Product }: ProductDialogProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [open, setOpen] = useState(false);
  const [formValues, setFormValues] = useState<AddProductPayload>(Product || ({} as AddProductPayload));
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>(Product?.images || []);
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleChange = (id: string, value: any) => {
    setFormValues((prev) => ({ ...prev, [id]: value }));
  };

  const handleImageUpload = async () => {
    if (imageFiles.length === 0) {
      toast.error("Please select images before uploading.");
      return;
    }
    setUploading(true);

    const formData = new FormData();
    imageFiles.forEach((file) => formData.append("product-images", file));

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}/api/admin/products/upload-image`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setUploadedImageUrls(data.urls);
        toast.success("Images uploaded successfully");
      } else toast.error("Failed to upload images");
    } catch (err) {
      console.error(err);
      toast.error("Error uploading images");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (mode === "edit" && !Product?._id) return toast.error("Product ID missing");
    setProcessing(true);

    try {
      const payload = { ...formValues, images: uploadedImageUrls };
      let result;
      if (mode === "add") {
        result = await dispatch(addNewProduct(payload));
      } else {
        //@ts-ignore
        result = await dispatch(editProduct({ productId: Product!._id, formData: payload }));
      }

      if (result?.payload?.success) {
        toast.success(mode === "add" ? "Product added successfully" : "Product updated successfully");
        dispatch(fetchAllProducts());
        setOpen(false);
        setFormValues(Product || ({} as AddProductPayload));
        setImageFiles([]);
        setUploadedImageUrls(Product?.images || []);
      } else {
        toast.error("Operation failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error performing operation");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {mode === "add" ? (
          <Button variant={"outline"}className="bg-black text-white dark:bg-white dark:text-black">
            <CirclePlus size={18} className="mr-1" /> Add Product
          </Button>
        ) : (
          <Button variant="outline" className="text-white bg-black dark:bg-white dark:text-black">
            <Pencil size={18} className="mr-1" /> Edit
          </Button>
        )}
      </DialogTrigger>

      <form onSubmit={handleSubmit}>
        <DialogContent className="max-sm:max-w-[400px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{mode === "add" ? "Add New Product" : "Edit Product"}</DialogTitle>
            <DialogDescription>
              {mode === "add" ? "Fill in the details of the product." : "Modify details of the existing product."}
            </DialogDescription>
          </DialogHeader>

          <ImageUpload
            imageFiles={imageFiles}
            setImageFiles={setImageFiles}
            uploadedImageUrl={uploadedImageUrls}
            setUploadedImageUrl={setUploadedImageUrls}
          />

          <div className="inline-flex items-center gap-1 text-sm text-gray-500 mt-2 bg-blue-300/50 dark:bg-blue-900/20 backdrop-blur-2xl rounded-md w-full h-11 p-2">
            <Info size={13} className="text-blue-600" />
            <span className="font-[cursive] italic">
              {mode === "add" ? "Upload the images first" : "Upload new images if you want to replace existing ones"}
            </span>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleImageUpload}
            disabled={uploading}
            className="mt-2"
          >
            {uploading ? "Uploading..." : "Upload Images"}
          </Button>

          <div className="grid gap-4 mt-4">
            {addProductFormElements.map((field:any) => (
              <div className="grid gap-2" key={field.id}>
                <Label htmlFor={field.id}>{field.label}</Label>
                {field.type === "textarea" ? (
                  <textarea
                    id={field.id}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="border rounded px-2 py-1"
                    value={formValues[field.id as keyof AddProductPayload] ?? ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={field.id}
                    required={field.required}
                    className="border rounded px-2 py-1 bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:outline-none"
                    value={formValues[field.id as keyof AddProductPayload] ?? ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                  >
                    <option value="">Select {field.label}</option>
                    {field.options?.map((opt: any) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={formValues[field.id as keyof AddProductPayload] ?? ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <DialogFooter className="mt-4 flex justify-end gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={processing} onClick={handleSubmit}>
              {processing ? (mode === "add" ? "Adding..." : "Updating...") : mode === "add" ? "Add Product" : "Update Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};
