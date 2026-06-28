interface HeroSectionProps {
  profile: any;
  intelligence: any;
}

export default function HeroSection({
  profile,
  intelligence,
}: HeroSectionProps) {

  const languages = Array.isArray(profile?.languages)
  ? profile.languages
  : typeof profile?.languages === "string"
    ? profile.languages.split(",").map((l:string) => l.trim())
    : [];

  return (
    <div className="grid lg:grid-cols-2 gap-6">

      {/* LEFT */}

      <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-8
      ">

        <h1 className="text-4xl font-bold text-white">
          {profile?.name || "Candidate"}
        </h1>

        <p className="text-purple-400 mt-2">
          {profile.headline ||
           profile.currentTitle ||
                   "Professional"}
        </p>

        <div className="mt-6">
          <span className="
            px-4
            py-2
            rounded-full
            bg-green-500/10
            border
            border-green-500/30
            text-green-400
            text-sm
          ">
            Strong Interview Candidate
          </span>
        </div>

        <div className="mt-8 space-y-4">

          <div className="flex items-center gap-3">
            <span>📍</span>
            <span className="text-gray-300">
              {profile?.location || "Location not detected"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span>🎓</span>
            <span className="text-gray-300">
              {profile?.education || "Education not detected"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span>💼</span>
            <span className="text-gray-300">
              {profile?.experience || 0} Years Experience
            </span>
          </div>

          <div className="flex items-start gap-3">
            <span>🌎</span>

            <div className="flex flex-wrap gap-2">
              {languages.length > 0 ? (
               languages.map((language: string) => (
                  <span
                    key={language}
                    className="
                      px-3
                      py-1
                      rounded-full
                      border
                      border-blue-500/30
                      bg-blue-500/10
                      text-blue-300
                      text-sm
                    "
                  >
                    {language}
                  </span>
                ))
              ) : (
                <span className="text-gray-500">
                  No Language specified
                </span>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="
        bg-[#050816]
        border
        border-purple-500/20
        rounded-3xl
        p-8
      ">

        <h2 className="
          text-3xl
          font-bold
          text-white
          mb-8
        ">
          AI Recommendation
        </h2>

        <div className="space-y-6">

          <div className="flex justify-between">
            <span className="text-gray-400">
              AI Score
            </span>

            <span className="text-white font-bold text-xl">
              {profile?.aiScore || 0}/100
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Hiring Probability
            </span>

            <span className="text-green-400 font-bold text-xl">
              {profile?.hiringProbability || 0}%
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Career Level
            </span>

            <span className="text-white font-bold">
              {profile?.careerLevel || "Unknown"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Salary Estimate
            </span>

            <span className="text-white font-bold">
              {profile?.salaryEstimate || "Not Available"}
            </span>
          </div>

          <div className="pt-4 border-t border-gray-800">

            <div className="
              text-green-400
              font-semibold
            ">
              ✓ Recommended for Interview
            </div>

            <p className="
              text-gray-400
              mt-2
            ">
              Candidate demonstrates strong
              technical skills and growth
              potential.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}