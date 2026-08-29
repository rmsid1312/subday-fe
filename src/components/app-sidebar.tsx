import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SidebarMenu } from "./ui/sidebar";

export function AppSidebar() {
  return (
    <Sidebar side="left">
      <SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="flex items-center justify-center">
            <SidebarGroupLabel className="text-center text-3xl font-semibold text-black py-10">
              Subday
            </SidebarGroupLabel>
          </SidebarGroup>
        </SidebarContent>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                test
                <SidebarMenuButton>+</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupLabel>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>Footer</SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
