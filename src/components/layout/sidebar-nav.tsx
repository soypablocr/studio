
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FlaskConical,
  Settings,
  Mountain,
  Bot,
  BookText,
  MountainSnow,
  FileText,
} from "lucide-react";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export function SidebarNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = translations[language];

  const menuItems = [
    { href: "/auto-analysis", label: t.sidebar.volcanicAlert, icon: LayoutDashboard },
    { href: "/avalanche-watch", label: t.sidebar.avalanche, icon: MountainSnow },
    { href: "/volcanoes", label: t.sidebar.volcanoes, icon: Mountain },
    { href: "/analysis", label: t.sidebar.manualAnalysis, icon: FlaskConical },
    { href: "/reports", label: t.sidebar.reports, icon: FileText },
    { href: "/chatbot", label: t.sidebar.chatbot, icon: Bot },
    { href: "/glossary", label: t.sidebar.glossary, icon: BookText },
    { href: "/settings", label: t.sidebar.settings, icon: Settings },
  ];

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-8 w-8 text-primary" />
          <span className="text-xl font-semibold font-headline">Volcano IA</span>
        </Link>
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/')}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter className="p-4">
      </SidebarFooter>
    </>
  );
}
