import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { X, Upload, FileText, AlertCircle, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  PropertyVerificationDocument, 
  uploadPropertyDocument 
} from "@/utils/propertyUtils";

interface OwnershipDocumentUploadProps {
  propertyId?: string;
  documents: PropertyVerificationDocument[];
  onChange: (documents: PropertyVerificationDocument[]) => void;
  maxDocuments?: number;
}

const OwnershipDocumentUpload = ({ 
  propertyId,
  documents, 
  onChange, 
  maxDocuments = 5 
}: OwnershipDocumentUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [documentType, setDocumentType] = useState<PropertyVerificationDocument['documentType']>('deed');
  const [description, setDescription] = useState('');
  const { toast } = useToast();
  
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (documents.length + acceptedFiles.length > maxDocuments) {
        toast({
          title: "Document limit exceeded",
          description: `You can only upload a maximum of ${maxDocuments} documents.`,
          variant: "destructive",
        });
        return;
      }

      if (!documentType) {
        toast({
          title: "Document type required",
          description: "Please select a document type before uploading.",
          variant: "destructive",
        });
        return;
      }

      setIsUploading(true);
      
      try {
        const newDocs = [...documents];
        
        for (const file of acceptedFiles) {
          if (propertyId) {
            // Real upload to backend
            const uploadedDoc = await uploadPropertyDocument(
              propertyId,
              file,
              documentType,
              description
            );
            newDocs.push(uploadedDoc);
          } else {
            // Mock for preview/new properties
            const mockUrl = URL.createObjectURL(file);
            newDocs.push({
              documentType,
              documentUrl: mockUrl,
              uploadedAt: new Date().toISOString(),
              description: description || undefined
            });
          }
        }
        
        onChange(newDocs);
        setDescription('');
        
        toast({
          title: "Document uploaded",
          description: "Your document has been uploaded successfully.",
        });
      } catch (error) {
        console.error('Error processing documents:', error);
        toast({
          title: "Upload failed",
          description: "There was a problem uploading your document.",
          variant: "destructive",
        });
      } finally {
        setIsUploading(false);
      }
    },
    [documents, onChange, toast, maxDocuments, documentType, description, propertyId]
  );
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxSize: 10485760, // 10MB
    disabled: isUploading,
  });
  
  const removeDocument = (index: number) => {
    const newDocs = [...documents];
    newDocs.splice(index, 1);
    onChange(newDocs);
    
    toast({
      title: "Document removed",
      description: "The document has been removed."
    });
  };
  
  const getDocumentTypeLabel = (type: PropertyVerificationDocument['documentType']) => {
    const labels = {
      deed: 'Property Deed',
      title: 'Certificate of Title',
      tax_document: 'Property Tax Document',
      mortgage: 'Mortgage Statement',
      utility_bill: 'Utility Bill',
      other: 'Other Document'
    };
    return labels[type] || 'Document';
  };
  
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Property Ownership Verification</h3>
        <p className="text-sm text-gray-600">
          Please upload documents that prove your ownership of this property, such as a property deed, 
          title certificate, property tax statement, or mortgage document.
        </p>
        <Alert variant="default" className="bg-blue-50 border-blue-200 text-blue-800">
          <AlertCircle className="h-4 w-4 text-blue-500" />
          <AlertDescription className="text-sm">
            Your property will not be visible to the public until ownership is verified. This helps protect 
            our users and ensures all listings are legitimate.
          </AlertDescription>
        </Alert>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium">
            Ownership Documents ({documents.length}/{maxDocuments})
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="document-type">Document Type</Label>
              <Select 
                value={documentType} 
                onValueChange={(value) => setDocumentType(value as PropertyVerificationDocument['documentType'])}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deed">Property Deed</SelectItem>
                  <SelectItem value="title">Certificate of Title</SelectItem>
                  <SelectItem value="tax_document">Property Tax Document</SelectItem>
                  <SelectItem value="mortgage">Mortgage Statement</SelectItem>
                  <SelectItem value="utility_bill">Utility Bill</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="document-description">Description (Optional)</Label>
              <Input
                id="document-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of this document"
              />
            </div>
            
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-md p-4 text-center cursor-pointer transition-colors
                ${isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
                ${documents.length >= maxDocuments || isUploading ? 'opacity-50 pointer-events-none' : ''}
              `}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center justify-center space-y-2 py-4">
                <Upload className="h-6 w-6 text-gray-400" />
                {isUploading ? (
                  <p className="text-sm text-gray-500">Uploading...</p>
                ) : (
                  <>
                    <p className="text-sm font-medium">
                      Drag & drop document here, or click to select
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF, JPEG, or PNG (max 10MB)
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <Label>Uploaded Documents</Label>
            {documents.length === 0 ? (
              <div className="border rounded-md p-4 text-center bg-gray-50">
                <p className="text-sm text-gray-500">No documents uploaded yet</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto border rounded-md p-2">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-md border">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-blue-500 mr-2" />
                      <div>
                        <p className="text-sm font-medium">{getDocumentTypeLabel(doc.documentType)}</p>
                        {doc.description && (
                          <p className="text-xs text-gray-500">{doc.description}</p>
                        )}
                        <p className="text-xs text-gray-400">
                          {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDocument(index)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {documents.length > 0 && documents.length < 1 && (
        <Alert variant="default" className="bg-amber-50 border-amber-200 text-amber-800">
          <AlertCircle className="h-4 w-4 text-amber-500" />
          <AlertDescription className="text-sm">
            At least one ownership document is required to list your property.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default OwnershipDocumentUpload; 