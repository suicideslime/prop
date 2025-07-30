// hooks/useProfileImageUpload.ts
import { useState } from 'react';
import axios from 'axios';

export function useProfileImageUpload() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleImageUpload = async (file: File) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('profile_picture', file);

    try {
      setUploading(true);
      setUploadError(null);

      const res = await axios.post('/api/upload-profile-picture', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const url = res.data.profile_picture_url;
      setImageUrl(url);
      return url;
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Failed to upload image';
      setUploadError(msg);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const resetImage = () => {
    setImageUrl(null);
    setUploadError(null);
  };

  return {
    imageUrl,
    uploading,
    uploadError,
    handleImageUpload,
    resetImage,
  };
}
