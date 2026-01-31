import { UserButton } from '@clerk/nextjs';

export default function DashboardHeader() {
    return (
        <div className="p-4 border-b border-slate-800 flex justify-end items-center bg-slate-950/50 backdrop-blur-md sticky top-0 z-10 w-full">
            <div className="flex items-center gap-4">
                {/* Add more header items here if needed later (notifications, etc.) */}
                <UserButton
                    appearance={{
                        elements: {
                            avatarBox: "size-10 ring-2 ring-indigo-500/20 hover:ring-indigo-500 transition-all duration-300"
                        }
                    }}
                />
            </div>
        </div>
    );
}
