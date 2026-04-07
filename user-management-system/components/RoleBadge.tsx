interface Props {
  role: string;
}

const roleStyles: Record<string, string> = {
  Admin: "bg-purple-100 text-purple-800",
  User: "bg-green-100 text-green-800",
};

export default function RoleBadge({ role }: Props) {
  const style = roleStyles[role] ?? "bg-gray-100 text-gray-800";

  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}>
      {role}
    </span>
  );
}
