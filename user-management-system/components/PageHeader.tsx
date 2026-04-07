import { ReactNode } from "react";

interface Props {
  title: string;
  children?: ReactNode;
}

export default function PageHeader({ title, children }: Props) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      {children && <div className="flex gap-3">{children}</div>}
    </div>
  );
}
