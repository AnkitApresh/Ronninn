export default function WhyThisCandidate({
  profile,
}: any) {

  const strengths =
    profile?.strengths
      ?.split(",")
      ?.filter(Boolean) || [];

  return (

    <div
      className="
      bg-[#050816]
      border
      border-purple-500/20
      rounded-3xl
      p-6
      "
    >

      <h2
        className="
        text-2xl
        font-bold
        mb-6
        "
      >
        Why This Candidate?
      </h2>

      <div className="space-y-4">

        {strengths.length > 0 ? (

          strengths.map(
            (
              strength: string,
              index: number
            ) => (

              <div
                key={index}
                className="
                flex
                items-start
                gap-3
                "
              >

                <span
                  className="
                  text-green-400
                  font-bold
                  "
                >
                  ✓
                </span>

                <span
                  className="
                  text-slate-300
                  "
                >
                  {strength.trim()}
                </span>

              </div>

            )
          )

        ) : (

          <div
            className="
            space-y-3
            text-slate-300
            "
          >

            <div>
              ✓ Strong Technical Foundation
            </div>

            <div>
              ✓ Leadership Potential
            </div>

            <div>
              ✓ AI & Prompt Engineering Exposure
            </div>

            <div>
              ✓ Industrial Automation Expertise
            </div>

            <div>
              ✓ Multilingual Communication
            </div>

          </div>

        )}

      </div>

    </div>
  );
}