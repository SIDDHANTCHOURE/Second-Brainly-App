
import { LogOut } from "lucide-react";

interface ProfileMenuProps {
  email: string;
  onLogout: () => void;
}

export default function ProfileMenu({ email, onLogout }: ProfileMenuProps) {
  const username = email.split("@")[0];
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div className="border-t border-gray-200 px-3 py-3">
      {/* Compact Profile */}
      <div className="flex items-center gap-2.5 mb-2">
        <div className="h-10 w-10 shrink-0 rounded-full bg-purple-100 
          flex items-center justify-center text-purple-700 text-sm font-semibold">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-gray-800 truncate">
            {username}
          </p>

          <p className="text-xs text-gray-500 truncate">
            {email}
          </p>
        </div>

        <div className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
      </div>

      {/* Compact Logout */}
      <button
        onClick={onLogout}
        className="flex items-center gap-2 w-full px-2 py-2
        text-red-600 hover:bg-red-50 rounded-lg
        transition-colors duration-200"
      >
        <LogOut size={18} />

        <span className="text-sm font-medium">
          Logout
        </span>
      </button>
    </div>
  );
}
