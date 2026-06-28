export default function BestRoles({
  profile,
}: any) {

  const roles =
    profile?.bestRoles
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
        Best Roles
      </h2>

      <div className="
      grid
      grid-cols-2
      gap-3
      ">

        {roles.map(
          (role: string) => (

          <div
            key={role}
            className="
            bg-black
            rounded-xl
            p-3
            text-center
            "
          >
            🚀 {role.trim()}
          </div>

        ))}

      </div>

    </div>
  );
}