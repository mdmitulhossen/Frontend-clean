
'use client';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { DashboardTopbar } from '@/components/dashboard-topbar';
import { SidebarProvider, useSidebarContext } from '@/contexts/sidebar-context';
import '@/styles/globals.css';
import type React from 'react';

function DashboardContent({ children }: { children: React.ReactNode }) {
    const { collapsed } = useSidebarContext();

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            {/* Sidebar */}
            <DashboardSidebar />

            {/* Main Content - with left margin to avoid sidebar overlap */}
            <div
                className="flex flex-1 flex-col overflow-hidden transition-all duration-300"
                style={{ marginLeft: collapsed ? '64px' : '256px' }}
            >
                {/* Topbar */}
                <DashboardTopbar />

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6">
                    <div>{children}</div>
                </main>
            </div>
        </div>
    );
}


export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <SidebarProvider>
            <DashboardContent>{children}</DashboardContent>
        </SidebarProvider>
    );
}
