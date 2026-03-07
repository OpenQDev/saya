import { Search } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

interface GeneratedChatList {
  id: number;
  internal_id: number;
  chat_name: string;
}

const VITE_API_URL = import.meta.env.VITE_API_URL;

export function AppSidebar() {
  const [generatedChatLists, setGeneratedChatLists] = useState<
    GeneratedChatList[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const params = useParams();
  const currentListId = params.internal_id;

  useEffect(() => {
    const fetchGeneratedChatLists = async (retryCount = 0) => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${VITE_API_URL}/api/get-generated-chat-list-by-user-id`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch generated chat lists");
        }

        const data = await response.json();
        setGeneratedChatLists(data.lists);
      } catch (error) {
        console.error("Error fetching generated chat lists:", error);

        if (retryCount < 5) {
          console.log(`Retrying... Attempt ${retryCount + 1}/5`);
          setTimeout(() => {
            fetchGeneratedChatLists(retryCount + 1);
          }, 200);
          return;
        }

        setError(error as Error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGeneratedChatLists();
  }, []);

  return (
    <Sidebar>
      <div className="flex items-center gap-2 p-4 border-b border-sidebar-accent">
        <a
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <img
            src="/saya.png"
            alt="Saya Logo"
            className="h-6 w-6 object-contain"
          />
          <span className="text-sidebar-foreground text-sm font-medium -ml-1 mb-[2px]">
            saya
          </span>
        </a>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Actions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/" className="text-sidebar-foreground no-underline">
                    <Search className="h-4 w-4 text-sidebar-foreground" />
                    <span className="text-sidebar-foreground">
                      Start new search
                    </span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Generated lists</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {isLoading ? (
                <SidebarMenuItem>
                  <div className="flex items-center gap-2 px-3 py-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-sidebar-foreground border-t-transparent"></div>
                    <span className="text-sidebar-foreground">
                      Loading...
                    </span>
                  </div>
                </SidebarMenuItem>
              ) : error ? (
                <SidebarMenuItem>
                  <div className="px-3 py-2 text-red-500">
                    error loading lists
                  </div>
                </SidebarMenuItem>
              ) : generatedChatLists.length === 0 ? (
                <SidebarMenuItem>
                  <div className="px-3 py-2 text-sidebar-foreground/60">
                    no generated lists
                  </div>
                </SidebarMenuItem>
              ) : (
                generatedChatLists.map((list) => {
                  const isActive =
                    currentListId === list.internal_id.toString();
                  return (
                    <SidebarMenuItem key={list.id}>
                      <SidebarMenuButton asChild>
                        <a
                          href={`/list/${list.internal_id}`}
                          className={`text-sidebar-foreground no-underline ${
                            isActive
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : ""
                          }`}
                        >
                          {list.chat_name && list.chat_name.length > 20 ? (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span className="text-sidebar-foreground">
                                  {`${list.chat_name.slice(0, 20)}...`}
                                </span>
                              </TooltipTrigger>
                              <TooltipContent className="">
                                <p>{list.chat_name}</p>
                              </TooltipContent>
                            </Tooltip>
                          ) : (
                            <span className="text-sidebar-foreground">
                              {list.chat_name || `List ${list.id}`}
                            </span>
                          )}
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
