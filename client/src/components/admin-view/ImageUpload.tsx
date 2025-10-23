import { useRef } from "react";
import { Label } from "../ui/label";
import { Button } from "@/components/ui/button";
import { ImageUp } from "lucide-react";

interface ImageUploadProps {
  imageFiles: File[];
  setImageFiles: React.Dispatch<React.SetStateAction<File[]>>;
  uploadedImageUrl: string[];
  setUploadedImageUrl: React.Dispatch<React.SetStateAction<string[]>>;
}

const MAX_SLOTS = 6;

const ImageUpload = ({
  imageFiles,
  setImageFiles,
  uploadedImageUrl,
  setUploadedImageUrl
}: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files);

    const updatedFiles = [...imageFiles, ...newFiles];
    setImageFiles(updatedFiles);

    const urls = updatedFiles.slice(0, MAX_SLOTS).map(file => URL.createObjectURL(file));
    setUploadedImageUrl(urls);
  };

  const removeImage = (index: number) => {
    const updatedFiles = imageFiles.filter((_, i) => i !== index);
    setImageFiles(updatedFiles);

    const urls = updatedFiles.slice(0, MAX_SLOTS).map(file => URL.createObjectURL(file));
    setUploadedImageUrl(urls);
  };

  return (
    <div className="w-full mx-auto mb-4">
      <Label className="text-lg font-semibold mb-2 block">
        Upload Images (you can upload more than {MAX_SLOTS})
      </Label>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />

     
      <div className="flex gap-2 flex-wrap mt-2">
        {Array.from({ length: MAX_SLOTS }).map((_, idx) => (
          <div
            key={idx}
            className="relative w-24 h-24 rounded border bg-gray-200 flex items-center justify-center"
          >
            {uploadedImageUrl[idx] ? (
              <>
                <img
                  src={uploadedImageUrl[idx]}
                  alt={`preview-${idx}`}
                  className="w-full h-full object-cover rounded"
                />
                <Button
                  size="icon"
                  
                  className="absolute top-0 right-0 w-5 h-5 text-xs p-0"
                  onClick={() => removeImage(idx)}
                >
                  ×
                </Button>
              </>
            ) : (
              <span className="text-gray-400 cursor-pointer" onClick={()=>{
                fileInputRef?.current?.click()
              }}><ImageUp/>  </span> 
            )}
          </div>
        ))}
      </div>
  

      {imageFiles.length > MAX_SLOTS && (
        <p className="mt-2 text-sm text-gray-500">
          +{imageFiles.length - MAX_SLOTS} more images
        </p>
      )}
       <Button onClick={() => fileInputRef.current?.click()} className="my-2">
        Select More Images
      </Button>

    </div>
  );
};

export default ImageUpload;
