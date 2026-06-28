"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";

import { getProfile } from "@/services/profileService";

import HeroSection from "@/components/dashboard/HeroSection";
import WhyThisCandidate from "@/components/dashboard/WhyThisCandidate";
import RecruiterAssessment from "@/components/dashboard/RecruiterAssessment";
import BestRoles from "@/components/dashboard/BestRoles";
import GrowthAreas from "@/components/dashboard/GrowthAreas";
import SkillsCard from "@/components/dashboard/SkillsCard";

export default function CandidateDashboard() {

  const router = useRouter();
    useEffect(() => {
  
  const token = localStorage.getItem("token");

    if (!token) {
    router.push("/login");
    }
    }, [router]);  

  const [profile, setProfile] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const loadProfile = async () => {

    try {

      const data =
        await getProfile();

      setProfile(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    loadProfile();

  }, []);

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
      max-w-6xl
      mx-auto
      px-6
      py-10
      space-y-8
      ">

        <main className="space-y-8">

       <HeroSection
              profile={profile}
              intelligence={profile?.intelligence}
              />

        <div className="
             grid
             lg:grid-cols-2
             gap-6
             ">

        <RecruiterAssessment
              profile={profile}
              />

        <WhyThisCandidate
              profile={profile}
              />

        </div>

        <div className="
             grid
             lg:grid-cols-2
             gap-6
             ">

        <BestRoles
              profile={profile}
              />

        <GrowthAreas
              profile={profile}
              />

        </div>

        <div className="
             grid
             lg:grid-cols-2
             gap-6
             ">

        <SkillsCard
              profile={profile}
              />

        </div>

        </main>

      </div>

    </div>  
  );
}