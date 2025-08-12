"use client";

import { useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  ChartColumnStacked,
  ChartSpline,
  BookHeart,
  Link,
  Youtube,
  Images,
  LayoutDashboard,
  ChartNoAxesCombined,
  User2,
  ChevronUp,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

export function AppSidebar({ onSelectView }: { onSelectView: (view: string) => void }) {
  const router = useRouter();

  const handleLogout = () => {
    console.log("Logout function called.");
    
    // Check if the token exists before removing it
    const tokenExists = localStorage.getItem("token");
    console.log("Token before removal:", tokenExists);

    localStorage.removeItem("token");
    console.log("Token after removal:", localStorage.getItem("token"));
    
    // Check if the redirection is being triggered
    console.log("Redirecting to /admin/login");
    router.push("/admin/login");
  };
  const analytics = [
    { name: "Release", view: "release", icon: ChartColumnStacked },
    { name: "Catalog", view: "catalog", icon: ChartSpline },
    { name: "Web Visits", view: "webvisits", icon: BookHeart },
  ];

  const dashboardPages = [
    { name: "Link", view: "link", icon: Link },
    { name: "Content", view: "content", icon: Images },
  ];

  return (
    <div className="bg-amber-400">
    <Sidebar className="">
      <SidebarHeader>
        <SidebarTrigger /> {/* toggle inside sidebar */}
        <SidebarMenu>Admin Panel</SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroupLabel><ChartNoAxesCombined /> Analytics</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {analytics.map((item) => (
              <SidebarMenuItem key={item.view}>
                <SidebarMenuButton onClick={() => onSelectView(item.view)}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>

        <SidebarGroupLabel><LayoutDashboard /> Dashboard / Edits</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {dashboardPages.map((item) => (
              <SidebarMenuItem key={item.view}>
                <SidebarMenuButton onClick={() => onSelectView(item.view)}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>

  <SidebarFooter>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton>
            <User2 /> Gauri Paighan
            <ChevronUp className="ml-auto" />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" className="w-[--radix-popper-anchor-width]">
          <DropdownMenuItem asChild>
            <button className="w-full text-left p-2">Account</button>
          </DropdownMenuItem>
          {/* ⬅️ Changed this to a standard button with an onClick handler */}
          <DropdownMenuItem asChild>
            <button className="w-full text-left p-2" onClick={handleLogout}>Logout</button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</SidebarFooter>

      <SidebarRail />
    </Sidebar>
    </div>
  );
}
