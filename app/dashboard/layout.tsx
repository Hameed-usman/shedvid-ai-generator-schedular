import React from 'react';
import Sidebar from './_components/Sidebar';
import DashboardHeader from './_components/DashboardHeader';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-950">
            <div className="hidden md:block w-64 fixed inset-y-0 z-50">
                <Sidebar />
            </div>
            <div className="md:ml-64">
                <DashboardHeader />
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
