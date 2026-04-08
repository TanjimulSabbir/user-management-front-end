import Link from "next/link";
import { cn } from "@/utils";

interface Props {
    icon: React.ReactNode;
    label: string;
    href: string;
    active?: boolean;
}

const SidebarItem = ({ icon, label, href, active = false }: Props) => (
    <Link href={href}>
        <div
            className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200",
                active
                    ? "bg-white/15 shadow-inner text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
        >
            {icon}
            <span className="font-semibold">{label}</span>
        </div>
    </Link>
);

export default SidebarItem;