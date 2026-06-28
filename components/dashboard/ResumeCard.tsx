"use client";

import { useState } from "react";

import {
  uploadResume,
} from "@/services/resumeService";

export default function ResumeCard({
  profile,
  refreshProfile,
}: any) {

  const [resumeFile,
  setResumeFile] =
  useState<File | null>(null);

  const [uploading,
  setUploading] =
  useState(false);

  const handleUpload =
  async () => {

    if (!resumeFile) {

      alert(
        "Select a PDF first"
      );

      return;
    }

    try {

      setUploading(true);

      const result =
        await uploadResume(
          resumeFile
        );

      await refreshProfile();

      alert(
        result.message
      );

    } catch (error: any) {

      alert(
        error.message
      );

    } finally {

      setUploading(false);
    }
  };

  return (

    <div className="
    bg-[#050816]
    border
    border-purple-500/20
    rounded-3xl
    p-6
    ">

      <h2 className="
      text-2xl
      font-bold
      mb-6
      ">
        Resume
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => {

          if (
            e.target.files &&
            e.target.files[0]
          ) {

            setResumeFile(
              e.target.files[0]
            );
          }
        }}
      />

      <button
        onClick={handleUpload}
        className="
        mt-4
        bg-purple-600
        px-4
        py-2
        rounded-xl
        "
      >
        {
          uploading
          ? "Uploading..."
          : "Upload Resume"
        }
      </button>

      {
        profile?.resumeUrl && (

          <a
            href={
              profile.resumeUrl
            }
            target="_blank"
            className="
            block
            mt-4
            text-purple-400
            underline
            "
          >
            Download Resume
          </a>

        )
      }

    </div>
  );
}