import React, { useState, useCallback, useRef } from 'react';
import type { UploadedFile } from '../types';
import { UploadIcon } from '../constants';

interface ImageDropzoneProps {
  onFileUploaded: (file: UploadedFile) => void;
  uploadedFilePreview: string | null;
}

const ImageDropzone: React.FC<ImageDropzoneProps> = ({ onFileUploaded, uploadedFilePreview }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = (e.target?.result as string).split(',')[1];
        if (base64) {
          onFileUploaded({
            base64,
            preview: URL.createObjectURL(file),
            mimeType: file.type,
            name: file.name,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onFileUploaded]);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const baseClasses = "relative w-full h-64 border-2 border-dashed rounded-xl flex flex-col justify-center items-center cursor-pointer transition-all duration-300";
  const draggingClasses = "border-indigo-400 bg-gray-800/50 scale-105";
  const idleClasses = "border-gray-600 hover:border-gray-500 hover:bg-gray-800/30";

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      className={`${baseClasses} ${isDragging ? draggingClasses : idleClasses}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
      {uploadedFilePreview ? (
        <img src={uploadedFilePreview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
      ) : (
        <div className="text-center text-gray-400">
          <UploadIcon className="mx-auto h-12 w-12" />
          <p className="mt-2 font-semibold">Drag & drop image here</p>
          <p className="text-sm">or click to select</p>
        </div>
      )}
    </div>
  );
};

export default ImageDropzone;
