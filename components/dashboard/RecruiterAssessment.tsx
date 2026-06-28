export default function RecruiterAssessment({
  profile,
}: any) {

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
      mb-4
      ">
        Recruiter Assessment
      </h2>

      <p className="
      text-gray-300
      leading-7
      ">
        {
          profile?.recruiterSummary ||
          profile?.intelligenceSummary ||
          "No recruiter assessment available."
        }
      </p>

    </div>
  );
}