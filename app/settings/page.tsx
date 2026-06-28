"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";

import {
  getProfile,
  updateProfile,
} from "@/services/profileService";

import {
  uploadResume,
} from "@/services/resumeService";

export default function SettingsPage() {

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [resumeFile, setResumeFile] =
  useState<File | null>(null);

  const [uploadingResume, setUploadingResume] =
  useState(false);  

  const [form, setForm] =
    useState<any>({});

  useEffect(() => {

    const loadProfile =
      async () => {

        try {

          const profile =
            await getProfile();

          setForm(profile);

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);
        }
      };

    loadProfile();

  }, []);

  const handleSave =
    async () => {

      try {

        setSaving(true);

        await updateProfile({

          fullName:
            form.fullName,

          bio:
            form.bio,

          skills:
            form.skills,

          languages:
            form.languages,

          experience:
            Number(
              form.experience
            ),

          location:
            form.location,

          education:
            form.education,

          hourlyRate:
            Number(
              form.hourlyRate
            ),
        });

        alert(
          "Profile updated successfully"
        );

      } catch (error) {

        console.log(error);

      } finally {

        setSaving(false);
      }
    };

    const handleResumeUpload =
     async () => {

    if (!resumeFile) {

      alert(
        "Please select a resume"
      );

      return;
    }

    try {

      setUploadingResume(true);

      const response =
        await uploadResume(
          resumeFile
        );

      const updatedProfile =
        await getProfile();  

      setForm(
        updatedProfile
      );

      alert(
        "Resume uploaded successfully"
      );

    } catch (error: any) {

      console.log(error);

      alert(
        error.message
      );

    } finally {

      setUploadingResume(false);
    }
  };

  if (loading) {

    return (
      <div className="
      min-h-screen
      bg-black
      text-white
      flex
      items-center
      justify-center
      ">
        Loading...
      </div>
    );
  }

  return (

    <div className="
    min-h-screen
    bg-black
    text-white
    ">

      <Navbar />

      <div className="
      max-w-5xl
      mx-auto
      px-6
      py-10
      space-y-6
      ">

        <h1 className="
        text-4xl
        font-bold
        ">
          Settings
        </h1>

        {/* PROFILE */}

        <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-6
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-6
          ">
            Profile Information
          </h2>

          <div className="
          grid
          md:grid-cols-2
          gap-4
          ">

            <input
              value={
                form.fullName || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  fullName:
                    e.target.value,
                })
              }
              placeholder="Full Name"
              className="
              bg-black
              border
              border-gray-700
              rounded-xl
              p-3
              "
            />

            <input
              value={
                form.location || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  location:
                    e.target.value,
                })
              }
              placeholder="Location"
              className="
              bg-black
              border
              border-gray-700
              rounded-xl
              p-3
              "
            />

            <input
              value={
                form.education || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  education:
                    e.target.value,
                })
              }
              placeholder="Education"
              className="
              bg-black
              border
              border-gray-700
              rounded-xl
              p-3
              "
            />

            <input
              value={
                form.experience || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  experience:
                    e.target.value,
                })
              }
              placeholder="Experience"
              className="
              bg-black
              border
              border-gray-700
              rounded-xl
              p-3
              "
            />

          </div>

        </div>

        {/* BIO */}

        <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-6
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-4
          ">
            Bio
          </h2>

          <textarea
            value={
              form.bio || ""
            }
            onChange={(e) =>
              setForm({
                ...form,
                bio:
                  e.target.value,
              })
            }
            rows={6}
            className="
            w-full
            bg-black
            border
            border-gray-700
            rounded-xl
            p-4
            "
          />

        </div>

        {/* SKILLS */}

        <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-6
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-4
          ">
            Skills
          </h2>

          <textarea
            value={
              form.skills || ""
            }
            onChange={(e) =>
              setForm({
                ...form,
                skills:
                  e.target.value,
              })
            }
            rows={4}
            className="
            w-full
            bg-black
            border
            border-gray-700
            rounded-xl
            p-4
            "
          />

        </div>

        {/* LANGUAGES */}

        <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-6
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-4
          ">
            Languages
          </h2>

          <input
            value={
              form.languages || ""
            }
            onChange={(e) =>
              setForm({
                ...form,
                languages:
                  e.target.value,
              })
            }
            placeholder="English, Hindi"
            className="
            w-full
            bg-black
            border
            border-gray-700
            rounded-xl
            p-3
            "
          />

        </div>

        {/* RESUME */}

        <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-6
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-4
          ">
            Resume Management
          </h2>

          <p className="
          text-gray-400
          ">
            Current Resume:
          </p>

          <a
            href={form.resumeUrl}
            target="_blank"
            className="
            text-purple-400
            "
          >
            View Resume
          </a>

          <p className="
          mt-4
          text-green-400
          ">
            ✓ Resume Parsed Successfully
          </p>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => {

            const file =
            e.target.files?.[0];

            if (file) {

            setResumeFile(
            file
            );
            }
            }}
            className="
            block
            mb-4
            "
            />

          <button
            onClick={
            handleResumeUpload
            }
            disabled={
            uploadingResume
            }
            className="
            px-6
            py-3
            bg-purple-600
            rounded-xl
            hover:bg-purple-700
            transition
            disabled:opacity-50
            "
            >
            {
            uploadingResume
            ? "Uploading..."
            : "Replace Resume"
            }
          </button>

        </div>

        {/* SAVE */}

        <button
          onClick={handleSave}
          disabled={saving}
          className="
          px-8
          py-4
          bg-purple-600
          rounded-xl
          hover:bg-purple-700
          transition
          "
        >
          {
            saving
              ? "Saving..."
              : "Save Changes"
          }
        </button>

      </div>

    </div>
  );
}