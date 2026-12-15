"use client";

import Link from "next/link";
import { ArrowUpRight, Box } from "lucide-react";
import { useI18n } from "@/context/i18n-context";

const categories = [
  {
    href: "/shadcn/forms",
    title: "01. 表单交互体系",
    titleEn: "01. Form Interactions",
    description: "Button, ButtonGroup, Input, InputGroup, Field, Textarea, Select, NativeSelect, Checkbox, RadioGroup, Switch, Slider, Toggle, ToggleGroup, InputOTP, Label, DatePicker",
    descriptionEn: "Button, ButtonGroup, Input, InputGroup, Field, Textarea, Select, NativeSelect, Checkbox, RadioGroup, Switch, Slider, Toggle, ToggleGroup, InputOTP, Label, DatePicker",
    badge: "17 款",
    badgeEn: "17 items",
  },
  {
    href: "/shadcn/layout",
    title: "02. 布局与结构组件",
    titleEn: "02. Layout & Structure",
    description: "Card, Accordion, Tabs, Separator, Collapsible, AspectRatio, Resizable, ScrollArea 等页面骨架与内容组织",
    descriptionEn: "Card, Accordion, Tabs, Separator, Collapsible, AspectRatio, Resizable, ScrollArea for page scaffolding and layout",
    badge: "8 款",
    badgeEn: "8 items",
  },
  {
    href: "/shadcn/overlay",
    title: "03. 浮层与弹窗组件",
    titleEn: "03. Overlays & Modals",
    description: "Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip, DropdownMenu, ContextMenu 等模态交互",
    descriptionEn: "Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip, DropdownMenu, ContextMenu modal interactions",
    badge: "8 款",
    badgeEn: "8 items",
  },
  {
    href: "/shadcn/data",
    title: "04. 数据呈现与筛选",
    titleEn: "04. Data Display & Grids",
    description: "Table, DataTable, Calendar, Chart (Recharts + ChartContainer), Carousel, Avatar, Badge, Combobox, Command 面板",
    descriptionEn: "Table, DataTable, Calendar, Chart (Recharts + ChartContainer), Carousel, Avatar, Badge, Combobox, Command palette",
    badge: "9 款",
    badgeEn: "9 items",
  },
  {
    href: "/shadcn/navigation",
    title: "05. 页面导航体系",
    titleEn: "05. Navigation Systems",
    description: "Breadcrumb, NavigationMenu, Menubar, Pagination, 多级下拉菜单等应用级层级导航",
    descriptionEn: "Breadcrumb, NavigationMenu, Menubar, Pagination, and multi-level hierarchical application menus",
    badge: "5 款",
    badgeEn: "5 items",
  },
  {
    href: "/shadcn/feedback",
    title: "06. 状态反馈与提示",
    titleEn: "06. Feedback & Status",
    description: "Alert, Toast (Toaster), Progress, Skeleton, Spinner, Kbd, Empty 空状态, Message 消息体系",
    descriptionEn: "Alert, Toast (Toaster), Progress, Skeleton, Spinner, Kbd, Empty states, and Message system",
    badge: "8 款",
    badgeEn: "8 items",
  },
  {
    href: "/shadcn/extended",
    title: "07. AI与扩展基元",
    titleEn: "07. AI & Extended Primitives",
    description: "Attachment 附件卡、Item 结构列表、Marker 视觉标记、Direction 文字方向、Questionnaire 问卷、MessageScroller 消息流、Sidebar 侧边栏、Bubble 对话气泡、Typography 官方排版",
    descriptionEn: "Attachment cards, Item rows, Marker tags, Text direction, Questionnaire, Message stream, Sidebar, Chat bubbles, and Typography",
    badge: "9 款",
    badgeEn: "9 items",
  },
];

const allComponents = [
  "Accordion", "Alert", "AlertDialog", "AspectRatio", "Attachment", "Avatar", "Badge",
  "Breadcrumb", "Bubble", "Button", "ButtonGroup", "Calendar", "Card", "Carousel", "Chart",
  "Checkbox", "Collapsible", "Combobox", "Command", "ContextMenu", "DataTable", "DatePicker", "Dialog", "Direction", "Drawer",
  "DropdownMenu", "Empty", "Field", "HoverCard", "Input", "InputGroup", "InputOTP", "Item",
  "Kbd", "Label", "Marker", "Menubar", "Message", "MessageScroller", "NativeSelect",
  "NavigationMenu", "Pagination", "Popover", "Progress", "Questionnaire", "RadioGroup",
  "Resizable", "ScrollArea", "Select", "Separator", "Sheet", "Sidebar", "Skeleton", "Slider",
  "Spinner", "Switch", "Table", "Tabs", "Textarea", "Toast", "Toggle", "ToggleGroup", "Tooltip", "Typography"
];

export default function ShadcnOverviewPage() {
  const { isEn } = useI18n();

  return (
    <div className="space-y-14">
      <div className="space-y-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.03em] text-foreground">
            {isEn ? "shadcn/ui Official Component Matrix" : "shadcn/ui 官方全量组件体系"}
          </h1>
          <a
            href="https://ui.shadcn.com/docs/components"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 font-mono text-[12px] text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand"
          >
            <span>{isEn ? "Visit ui.shadcn.com" : "访问 ui.shadcn.com 官网"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <p className="max-w-2xl text-[16px] leading-[1.6] text-muted-foreground">
          {isEn
            ? "All 64 official core and composite components, implemented and rendered in place. Pick a category below, or use the sidebar to browse them one by one."
            : "官方 64 款基础与复合组件已全部实装，并在原地真实渲染。可从下方选择分类，或用左侧导航逐个查看。"}
        </p>
      </div>

      {/* 分类卡片 */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className="group flex h-full flex-col rounded-xl border border-black/[0.08] p-6 transition-colors hover:border-foreground/25 dark:border-white/10"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[16px] leading-[1.4] font-medium tracking-[-0.01em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                {isEn ? cat.titleEn : cat.title}
              </h2>
              <span className="shrink-0 font-mono text-[12px] tabular-nums text-muted-foreground">
                {isEn ? cat.badgeEn : cat.badge}
              </span>
            </div>
            <p className="mt-3 line-clamp-3 text-[14px] leading-[1.6] text-muted-foreground">
              {isEn ? cat.descriptionEn : cat.description}
            </p>
          </Link>
        ))}
      </div>

      {/* 全量组件清单 */}
      <div className="border-t border-black/[0.08] pt-8 dark:border-white/10">
        <h3 className="flex items-center gap-2 text-[13px] font-medium text-foreground">
          <Box className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="font-mono tabular-nums">
            {isEn
              ? `Ready components (${allComponents.length})`
              : `已就绪组件（${allComponents.length}）`}
          </span>
        </h3>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {allComponents.map((name) => (
            <span
              key={name}
              className="cursor-default rounded-sm border border-black/[0.08] px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground dark:border-white/10"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
