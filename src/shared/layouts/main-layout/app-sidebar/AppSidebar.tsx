import { Link } from "react-router";
import { LuChevronRight, LuCommand } from "react-icons/lu";
import { navLinksGroups } from "@/shared/data/nav.data";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/shared/components/ui/Sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/Collapsible";
import AppSidebarUser from "./AppSidebarUser";

const AppSidebar = () => {
  const pathname = "/";
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" render={<a href="#" />}>
                <>
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <LuCommand className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">Acme Inc</span>
                    <span className="truncate text-xs">Enterprise</span>
                  </div>
                </>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        {navLinksGroups.map((group, index) => {
          return (
            <SidebarGroup key={index}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>

              <SidebarGroupContent>
                <SidebarMenu>
                  {group.links.map((link, index) => {
                    if (link.items && link.items.length > 0) {
                      return (
                        <Collapsible
                          key={index}
                          className="group/collapsible"
                          defaultOpen={link.items.some(
                            (item) => item.href === pathname,
                          )}
                        >
                          <SidebarMenuItem>
                            <CollapsibleTrigger
                              render={(props) => (
                                <SidebarMenuButton
                                  tooltip={link.label}
                                  {...props}
                                />
                              )}
                            >
                              {link.Icon && <link.Icon />}
                              <Link to={link.href as string}>{link.label}</Link>
                              <LuChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                              {/* <SidebarMenuButton tooltip={link.label}> */}
                              {/* </SidebarMenuButton> */}
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub>
                                {link.items.map((subItem, index) => (
                                  <SidebarMenuSubItem key={index}>
                                    <SidebarMenuSubButton
                                      isActive={subItem.href === pathname}
                                    >
                                      <Link to={subItem.href as string}>
                                        {subItem.label}
                                      </Link>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                ))}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </SidebarMenuItem>
                        </Collapsible>
                      );
                    }

                    return (
                      <SidebarMenuItem key={index}>
                        <SidebarMenuButton isActive={pathname === link.href}>
                          {link.Icon ? <link.Icon /> : null}
                          <Link to={link.href as string}>{link.label}</Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
      <SidebarFooter>
        <AppSidebarUser />
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
