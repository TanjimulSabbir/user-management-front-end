import { ClipboardList, LayoutDashboard, Users } from 'lucide-react'
import SidebarItem from './sidebar-item'

export default function AdminSidebar() {
    return (
        <>
            <aside className="w-72 bg-gradient-to-b from-[#1E40AF] to-[#1e3a8a] text-white min-h-screen p-6 shadow-2xl" >
                <div className="flex items-center gap-3 mb-12 px-2">
                    <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md">
                        <ClipboardList className="text-white" size={28} />
                    </div>
                    <h1 className="text-xl font-black tracking-tight uppercase">Admin Panel</h1>
                </div>

                <nav className="space-y-2">
                    <SidebarItem href='/dashboard' icon={<LayoutDashboard size={20} />} label="Dashboard" active />
                    <SidebarItem href='/dashboard/admin-audit' icon={<ClipboardList size={20} />} label="Audit Logs" />
                    <SidebarItem href='/dashboard/users' icon={<Users size={20} />} label="Users" />
                </nav>
            </aside>
        </>
    )
}
