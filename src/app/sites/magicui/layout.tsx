"use client";

import { SidebarLayout, type MenuGroup } from "@/components/sidebar-layout";
import { LayoutDashboard, Sparkles, Box, LayoutGrid } from "lucide-react";

const menuGroups: MenuGroup[] = [
  {
    groupTitle: "全部收录",
    items: [
      { title: "总览", href: "/sites/magicui", badge: "77款", icon: <LayoutDashboard /> },
    ],
  },
  {
    groupTitle: "精选专题",
    items: [
      { title: "动效组件", href: "/sites/magicui/components", badge: "5款", icon: <Sparkles /> },
      { title: "文本动效", href: "/sites/magicui/text", badge: "6款", icon: <Box /> },
      { title: "Bento区块", href: "/sites/magicui/blocks", badge: "3款", icon: <LayoutGrid /> },
      { title: "背景图案", href: "/sites/magicui/backgrounds", badge: "4款", icon: <Sparkles /> },
    ],
  },
];

export default function MagicUILayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarLayout
      siteTitle="Magic UI"
      siteBadge="Design Engineer"
      siteDesc="面向专业设计工程师的高级动效组件库与 Bento 区块，专注提升 Landing Page 质感与转化率"
      menuGroups={menuGroups}
    >
      {children}
    </SidebarLayout>
  );
}
