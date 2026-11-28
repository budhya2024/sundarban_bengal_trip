"use client";

import React, { useTransition, useState, useRef } from "react";
import Image from "next/image";
import { upload } from "@imagekit/next";
import {
  UploadCloud,
  Trash2,
  Plus,
  X,
  Loader2,
  Check,
  Eye,
  AlertTriangle,
} from "lucide-react";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GalleryType } from "@/db/schema";
import * as z from "zod";
import { addGallery, deleteGalleryItem } from "@/app/actions/gallery.actions";
import {
  getIKAuthenticationParameters,
  deleteFromImageKit,
} from "@/app/actions/imagekit.actions";
import { Button } from "../ui/button";
import { SidebarTrigger } from "./SidebarTrigger";
import { useToast } from "@/hooks/use-toast";

// --- VALIDATION SCHEMA ---
const gallerySchema = z.object({
  url: z.string().min(1, "Image is required"),
});

export default function GalleryManager({
  initialImages = [],
}: {
  initialImages?: GalleryType[];
}) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const [images, setImages] = useState<GalleryType[]>(initialImages || []);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const [uploadingStatus, setUploadingStatus] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [previewTarget, setPreviewTarget] = useState<GalleryType | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryType | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof gallerySchema>>({
    resolver: zodResolver(gallerySchema),
    defaultValues: { url: "" },
  });

  const previewUrl = watch("url");

  // --- MODERN UPLOAD HANDLER ---
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingStatus(true);

    try {
      const auth = await getIKAuthenticationParameters();
      if (!auth) throw new Error("Auth failed");

      const res = await upload({
        file,
        fileName: file.name,
        publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
        signature: auth.signature,
        token: auth.token,
        expire: auth.expire,
        folder: "/gallery",
      });

      const smartUrl = `${res.url}?ikid=${res.fileId}`;
      setValue("url", smartUrl, { shouldValidate: true });
      toast({ title: "Success", description: "Image synced to cloud." });
    } catch (error) {
      console.error("Upload Error:", error);
      toast({ variant: "destructive", title: "Upload Failed" });
    } finally {
      setUploadingStatus(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleUploadSubmit = async (values: z.infer<typeof gallerySchema>) => {
    startTransition(async () => {
      const payload = {
        url: values.url,
        title: "",
        category: "gallery",
      };
      const { success, data } = await addGallery(payload);
      if (success && data) {
        setImages((prev) => [data, ...prev]);
        setIsUploadOpen(false);
        reset();
        toast({ title: "Published", description: "Added to gallery." });
      }
    });
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      const urlObj = new URL(deleteTarget.url.replace(/['"]+/g, "").trim());
      const fileId = urlObj.searchParams.get("ikid");

      if (fileId) {
        const cloudRes = await deleteFromImageKit(fileId);
        if (!cloudRes.success) console.log("Cloud deletion failed");
      }

      const { success } = await deleteGalleryItem(deleteTarget.id);
      if (success) {
        setImages((prev) => prev.filter((i) => i.id !== deleteTarget.id));
        setDeleteTarget(null);
        toast({ title: "Deleted", description: "Asset removed" });
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Delete Error" });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-30 w-full border-b bg-white/80 backdrop-blur-md px-4 py-3 sm:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-2xl font-bold">Media Gallery</h1>
          </div>
          <Button
            onClick={() => setIsUploadOpen(true)}
            className="bg-emerald-700 hover:bg-emerald-800 text-white"
          >
            <Plus className="mr-2 h-4 w-4" /> Add Image
          </Button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative bg-white rounded-sm shadow-sm border overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={img.url}
                  alt={img.title || "Gallery Image"}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => setPreviewTarget(img)}
                    className="p-2 bg-white rounded-full hover:bg-gray-100"
                    aria-label="Preview Image"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(img)}
                    className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50"
                    aria-label="Delete Image"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-sm w-[360px] sm:w-[420px] max-w-lg shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h3 className="text-lg font-bold">Upload New Asset</h3>
              <button onClick={() => setIsUploadOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(handleUploadSubmit)}
              className="p-6 space-y-6"
            >
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">
                  Asset File
                </label>

                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                />

                {!previewUrl ? (
                  <div
                    onClick={() =>
                      !uploadingStatus && fileInputRef.current?.click()
                    }
                    className={clsx(
                      "border-2 border-dashed rounded-sm h-44 flex flex-col items-center justify-center cursor-pointer",
                      errors.url
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 bg-gray-50",
                    )}
                  >
                    {uploadingStatus ? (
                      <Loader2
                        className="text-[#4a6741] animate-spin"
                        size={32}
                      />
                    ) : (
                      <>
                        <UploadCloud className="text-gray-400 mb-2" size={32} />
                        <span className="text-sm font-medium">
                          Click to select image
                        </span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="relative h-44 w-full rounded-sm overflow-hidden ring-4 ring-green-50">
                    <Image
                      src={previewUrl}
                      alt="Preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setValue("url", "")}
                      className="absolute top-3 right-3 bg-white p-2 rounded-full text-red-500 shadow-md"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
                {errors.url && (
                  <p className="text-red-500 text-[10px]">
                    {errors.url.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-5 py-2 text-sm font-bold text-gray-500"
                >
                  Cancel
                </button>
                <Button
                  type="submit"
                  disabled={uploadingStatus || isPending}
                  className="h-11 px-8 rounded-sm font-bold bg-primary hover:bg-primary/90 text-white"
                >
                  {isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Check className="mr-2" />
                  )}
                  Publish Image
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewTarget && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setPreviewTarget(null)}
        >
          <div className="relative max-w-5xl w-full h-[80vh]">
            <Image
              src={previewTarget.url}
              alt={previewTarget.title || "Gallery Image"}
              fill
              unoptimized
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-sm w-full max-w-sm p-6 shadow-2xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="text-red-600" /> Delete Asset?
            </h3>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 text-sm text-white bg-red-600 rounded-lg"
              >
                {isDeleting ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
