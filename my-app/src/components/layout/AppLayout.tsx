import { NavLink, Outlet } from "react-router";
import {
    LayoutDashboard,
    Sparkles,
    CalendarDays,
    Users,
    TrendingUp,
    History,
    Search,
    Plus,
    Zap,
    Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const mainNav = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/editor", icon: Sparkles, label: "Content AI" },
    { to: "/calendar", icon: CalendarDays, label: "Scheduler" },
    { to: "/audience", icon: Users, label: "Audience" },
];

const quickActions = [
    { to: "#", icon: TrendingUp, label: "Trend Report" },
    { to: "#", icon: History, label: "Review Archive" },
    { to: "/settings", icon: Settings, label: "Voice Settings" },
];

export default function AppLayout() {
    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden">
            {/* Header */}
            <header className="flex items-center justify-between border-b border-border-dark px-8 py-4 bg-background-dark/80 backdrop-blur-md z-20">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-8 bg-primary rounded-lg text-background-dark">
                            <Zap className="size-5 fill-current" />
                        </div>
                        <h2 className="text-slate-100 text-lg font-bold tracking-tight">
                            Founders Dashboard
                        </h2>
                    </div>
                    <div className="hidden md:flex items-center gap-1 bg-card-dark rounded-lg px-3 py-1.5 border border-border-dark">
                        <Search className="size-4 text-slate-400" />
                        <input
                            className="bg-transparent border-none focus:ring-0 focus:outline-none text-sm w-64 text-slate-200 placeholder-slate-500"
                            placeholder="Search ideas, drafts, or scheduled posts..."
                            type="text"
                        />
                        <span className="text-[10px] bg-border-dark px-1.5 py-0.5 rounded text-slate-400 font-mono">
                            ⌘K
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-400">
                        <NavLink to="/editor" className="hover:text-primary transition-colors">
                            Drafts
                        </NavLink>
                        <NavLink to="/calendar" className="hover:text-primary transition-colors">
                            Scheduled
                        </NavLink>
                        <NavLink to="#" className="hover:text-primary transition-colors">
                            Analytics
                        </NavLink>
                        <NavLink to="#" className="hover:text-primary transition-colors">
                            Library
                        </NavLink>
                    </nav>
                    <div className="h-6 w-px bg-border-dark mx-2" />
                    <Button size="default" className="gap-2">
                        <Plus className="size-4" />
                        Quick Draft
                    </Button>
                    <div className="size-9 rounded-full bg-gradient-to-tr from-primary to-blue-600 p-0.5">
                        <div className="size-full rounded-full bg-background-dark overflow-hidden flex items-center justify-center text-xs font-bold text-primary">
                            SF
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className="w-64 border-r border-border-dark p-6 flex-col justify-between hidden md:flex">
                    <div className="space-y-8">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-3">
                                Main Menu
                            </p>
                            <nav className="space-y-1">
                                {mainNav.map((item) => (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        end={item.to === "/"}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium text-sm transition-all ${isActive
                                                ? "sidebar-item-active"
                                                : "text-slate-400 hover:bg-card-dark hover:text-slate-100"
                                            }`
                                        }
                                    >
                                        <item.icon className="size-5" />
                                        {item.label}
                                    </NavLink>
                                ))}
                            </nav>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-3">
                                Quick Actions
                            </p>
                            <div className="space-y-1">
                                {quickActions.map((item) => (
                                    <NavLink
                                        key={item.label}
                                        to={item.to}
                                        className="flex items-center gap-3 px-3 py-2 rounded-lg font-medium text-sm text-slate-400 hover:bg-card-dark transition-all"
                                    >
                                        <item.icon className="size-5" />
                                        {item.label}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Pro Plan Usage */}
                    <div className="bg-card-dark p-4 rounded-xl border border-border-dark">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-semibold text-slate-300">
                                Pro Plan Usage
                            </p>
                            <p className="text-[10px] text-primary">82%</p>
                        </div>
                        <div className="w-full bg-border-dark h-1 rounded-full overflow-hidden mb-3">
                            <div className="bg-primary h-full w-[82%]" />
                        </div>
                        <p className="text-[10px] text-slate-500 leading-tight">
                            410 / 500 AI generations remaining this month.
                        </p>
                    </div>
                </aside>

                {/* Page Content */}
                <Outlet />
            </div>
        </div>
    );
}
