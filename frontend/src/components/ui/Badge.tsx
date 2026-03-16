import type { GrandPrixStatus } from "@/types";

interface StatusBadgeProps {
  status: GrandPrixStatus;
  className?: string;
}

const STATUS_CONFIG: Record<GrandPrixStatus, { label: string; className: string }> = {
  UPCOMING: { label: "UPCOMING", className: "bg-gray-100 text-gray-600 border border-gray-300" },
  OPEN: { label: "OPEN", className: "bg-red-100 text-red-700 border border-red-300" },
  CLOSED: { label: "LIVE", className: "bg-orange-100 text-orange-700 border border-orange-300" },
  COMPLETED: { label: "COMPLETED", className: "bg-green-100 text-green-700 border border-green-300" },
  POSTPONED: { label: "POSTPONED", className: "bg-yellow-100 text-yellow-700 border border-yellow-300" },
};

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${config.className} ${className}`}>
      {status === "OPEN" && <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 animate-pulse" />}
      {status === "CLOSED" && <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-1.5 animate-pulse" />}
      {config.label}
    </span>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info";
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variantClasses = {
    default: "bg-gray-100 text-gray-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
    error: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}
