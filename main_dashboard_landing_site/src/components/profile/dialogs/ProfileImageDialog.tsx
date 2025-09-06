import React, { useState, useCallback } from "react";
import { Camera, ImagePlus, Trash2, Upload } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import Image from "next/image";
import { ProfileImageDialogProps } from "@/types/user";
import { useAppDispatch } from "@/store/store";
import {
  uploadCoverImage,
  uploadProfileImage,
} from "@/store/slices/profileSlice";

export function ProfileImageDialog({
  open,
  onOpenChange,
  imageType,
  currentImage,
  onSave,
}: ProfileImageDialogProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string>(currentImage);

  const handleImageUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
      }
    },
    []
  );

  const handleRemoveImage = useCallback(() => {
    setSelectedImage(null);
    setPreviewImage("");
  }, []);
  const dispatch = useAppDispatch();

  const handleSave = () => {
    if (selectedImage) {
      // onSave?.(selectedImage);
      if (imageType === "profile") {
        dispatch(uploadProfileImage(selectedImage));
      } else {
        dispatch(uploadCoverImage(selectedImage));
      }
      onOpenChange(false);
    }
  };

  const isFormValid = selectedImage !== null;

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title={`Update ${imageType === "profile" ? "Profile Picture" : "Cover Image"
        }`}
      description={`Choose a new ${imageType === "profile" ? "profile picture" : "cover image"
        } for your profile`}
      icon={<Camera />}
      onSave={handleSave}
      saveButtonText="Save Image"
      saveButtonDisabled={!isFormValid}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        {/* Image Preview */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700">
            <ImagePlus className="mr-2 w-4 h-4 text-blue-500" />
            Image Preview
          </Label>
          <div className="flex justify-center items-center">
            <div
              className={`
              w-[250px] h-[250px] border-2 border-dashed flex items-center justify-center 
              ${imageType === "profile" ? "rounded-full" : "rounded-xl"} 
              border-blue-100/50 hover:border-blue-300 transition-all
            `}
            >
              {previewImage ? (
                <div className="relative w-full h-full">
                  <img
                    src={previewImage}
                    alt={`${imageType} preview`}
                    className={`
                      w-full 
                      h-full
                      object-cover
                    ${imageType === "profile" ? "rounded-full" : "rounded-xl"}
                  `}
                  />
                  <button
                    onClick={handleRemoveImage}
                    className="absolute top-[30px] right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No image selected</p>
              )}
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700">
            <Upload className="mr-2 w-4 h-4 text-green-500" />
            Upload Image
          </Label>
          <Input
            autoComplete="nope"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="
              rounded-xl 
              border-2 
              border-green-100/50 
              file:mr-4 
              file:rounded-full 
              file:border-0 
              file:bg-green-50 
              file:px-4 
              file:py-2 
              file:text-sm 
              file:font-medium 
              file:text-green-700 
              hover:file:bg-green-100 
              transition-all
            "
          />
        </div>
      </div>
    </DialogWrapper>
  );
}
