export default function SkillsCard({
  profile,
}: any) {

  const skills =
    profile?.skills
      ?.split(",")
      ?.filter(Boolean) || [];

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
        Skills
      </h2>

      <div className="
      flex
      flex-wrap
      gap-2
      ">

        {skills.map(
          (skill: string) => (

          <span
            key={skill}
            className="
            px-3
            py-1
            rounded-full
            bg-purple-900/20
            border
            border-purple-500/30
            "
          >
            {skill.trim()}
          </span>

        ))}

      </div>

    </div>
  );
}