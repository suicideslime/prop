
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { X, Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

const ImageUpload = ({ images, onChange, maxImages = 10 }: ImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (images.length + acceptedFiles.length > maxImages) {
        toast({
          title: "Image limit exceeded",
          description: `You can only upload a maximum of ${maxImages} images.`,
          variant: "destructive",
        });
        return;
      }

      setIsUploading(true);
      
      try {
        const newImages = [...images];
        
        for (const file of acceptedFiles) {
          if (file.type.startsWith('image/')) {
            const base64 = await convertToBase64(file);
            newImages.push(base64);
          }
        }
        
        onChange(newImages);
      } catch (error) {
        console.error('Error processing images:', error);
        toast({
          title: "Upload failed",
          description: "There was a problem uploading your images.",
          variant: "destructive",
        });
      } finally {
        setIsUploading(false);
      }
    },
    [images, onChange, toast, maxImages]
  );
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': []
    },
    maxSize: 5242880, // 5MB
  });
  
  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    onChange(newImages);
  };
  
  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium">
          Property Images ({images.length}/{maxImages})
        </label>
        
        {images.length >= maxImages && (
          <Alert variant="default" className="py-1 px-3 flex items-center bg-amber-50 border-amber-200 text-amber-800">
            <AlertCircle className="h-4 w-4 text-amber-500 mr-2" />
            <AlertDescription className="text-xs">
              Maximum image limit reached
            </AlertDescription>
          </Alert>
        )}
      </div>
      
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-md p-6 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          ${images.length >= maxImages ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="h-8 w-8 text-gray-400" />
          {isUploading ? (
            <p className="text-sm text-gray-500">Uploading...</p>
          ) : (
            <>
              <p className="text-sm font-medium">
                Drag & drop images here, or click to select
              </p>
              <p className="text-xs text-gray-500">
                (Maximum {maxImages} images, 5MB per image)
              </p>
            </>
          )}
        </div>
      </div>
      
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-md overflow-hidden border border-gray-200">
                <img
                  src={image}
                  alt={`Property image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-1 right-1 w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(index);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          
          {Array.from({ length: Math.max(0, maxImages - images.length) }).map((_, index) => (
            <div
              key={`placeholder-${index}`}
              className="aspect-square rounded-md border border-gray-200 flex items-center justify-center bg-gray-50"
            >
              <ImageIcon className="h-8 w-8 text-gray-300" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
