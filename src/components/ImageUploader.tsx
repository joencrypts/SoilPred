import React, { useCallback, useState } from "react";
import { Upload, Camera, Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  isAnalyzing?: boolean;
}

export function ImageUploader({ onImageSelect, isAnalyzing }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    }
  };

  const clearImage = () => {
    setPreview(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!preview ? (
        <form
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={cn(
            "relative rounded-2xl border-2 border-dashed transition-all duration-300",
            dragActive
              ? "border-primary bg-accent scale-105"
              : "border-border bg-card hover:border-primary/50"
          )}
        >
          <input
            type="file"
            id="file-upload"
            className="sr-only"
            accept="image/*"
            onChange={handleChange}
            disabled={isAnalyzing}
          />
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center px-6 py-12 cursor-pointer"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse-slow">
                  <Upload className="h-16 w-16 text-primary/20" />
                </div>
                <Upload className="h-16 w-16 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">
                  Upload plant image for analysis
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Drag and drop or click to select
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  JPG, PNG, WEBP up to 10MB
                </p>
              </div>
              <div className="flex gap-4 mt-4">
                <Button type="button" variant="outline" size="sm">
                  <Camera className="mr-2 h-4 w-4" />
                  Take Photo
                </Button>
                <Button type="button" variant="outline" size="sm">
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Browse Gallery
                </Button>
              </div>
            </div>
          </label>
        </form>
      ) : (
        <div className="relative rounded-2xl overflow-hidden bg-card border-2 border-primary/20">
          <img
            src={preview}
            alt="Plant to analyze"
            className="w-full h-auto max-h-96 object-contain"
          />
          {isAnalyzing && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="relative h-24 w-full">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-20 w-20 rounded-full border-4 border-primary/20" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-20 w-20 rounded-full border-4 border-t-primary animate-spin" />
                  </div>
                </div>
                <p className="text-lg font-medium text-primary">Analyzing plant health...</p>
                <p className="text-sm text-muted-foreground">This may take a few moments</p>
              </div>
            </div>
          )}
          {!isAnalyzing && (
            <Button
              onClick={clearImage}
              variant="destructive"
              size="icon"
              className="absolute top-4 right-4"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}