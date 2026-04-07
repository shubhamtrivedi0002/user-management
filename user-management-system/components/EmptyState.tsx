interface Props {
  message: string;
  submessage?: string;
}

export default function EmptyState({ message, submessage }: Props) {
  return (
    <div className="text-center py-12 text-gray-500">
      <p className="text-lg">{message}</p>
      {submessage && <p className="text-sm mt-1">{submessage}</p>}
    </div>
  );
}
