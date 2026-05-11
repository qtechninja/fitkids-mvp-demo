export default function EmptyState({ emoji = '📭', title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <span className="text-6xl">{emoji}</span>
      {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
      {message && <p className="text-sm text-gray-500 max-w-xs">{message}</p>}
      {action && (
        <div className="mt-2">{action}</div>
      )}
    </div>
  );
}
