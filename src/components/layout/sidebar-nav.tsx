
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

export function SidebarNav() {
  const pathname = usePathname();

  const menuItems = [
    { href: "/auto-analysis", label: "Panel", icon: LayoutDashboard },
    { href: "/avalanche-watch", label: "Alerta de Avalancha", icon: MountainSnow },
    { href: "/volcanoes", label: "Volcanes", icon: Mountain },
    { href: "/analysis", label: "Análisis Manual", icon: FlaskConical },
    { href: "/glossary", label: "Glosario", icon: BookText },
    { href: "/settings", label: "Configuración", icon: Settings },
  ];

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-8 w-8 text-primary" />
          <span className="text-xl font-semibold font-headline">VolcanoWatch</span>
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
