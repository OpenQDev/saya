import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import Papa from "papaparse";
import { toast } from "./ui/use-toast";

interface GeneratedListItem {
  user_id: number;
  login: string;
  name: string;
  avatar_url: string;
  company: string;
  location: string;
  bio: string;
  blog: string;
  hireable: boolean;
  twitter_username: string;
  followers: number;
  following: number;
  type: string;
  emails: string;
  email_revealed: boolean;
  created_at: string;
}
const VITE_API_URL = import.meta.env.VITE_API_URL;
export interface DataTableProps {
  generatedChatListId: number;
  isFromSidebar?: boolean;
}

const fetchGeneratedList = async (generatedChatListId: number) => {
  try {
    const response = await fetch(`${VITE_API_URL}/api/get-generated-list`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        generated_list_id: generatedChatListId,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch generated list");
    }

    const data = (await response.json()) as GeneratedListItem[];

    return data?.sort((a, b) => a.login.localeCompare(b.login));
  } catch (err) {
    console.error("Error fetching generated list:", err);
  }
};
export function DataTable({
  generatedChatListId,
  isFromSidebar = false,
}: DataTableProps) {
  const [items, setItems] = useState<GeneratedListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    if (generatedChatListId) {
      setIsLoading(true);
      try {
        const results = await fetchGeneratedList(generatedChatListId);

        if (results) {
          setItems(
            results.map((item) => {
              return {
                ...item,
                emails: item.emails ?? "_",
                isDecrypted: item.email_revealed,
              };
            })
          );
        }
      } catch (error) {
        setError(error as Error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, [generatedChatListId]);

  const refetch = async () => {
    await fetchData();
  };

  const cleanBioText = (bio: string | null | undefined): string => {
    if (!bio) return "-";
    return bio.replace(/[\r\n]+/g, " ").trim() || "-";
  };

  const extractYear = (dateString: string | null | undefined): string => {
    if (!dateString) return "-";
    try {
      const date = new Date(dateString);
      return date.getFullYear().toString();
    } catch {
      return "-";
    }
  };

  const getDecryptedEmailsBatch = async (
    userIdsToReveal: number[],
    generatedChatListId?: number
  ) => {
    try {
      if (!generatedChatListId) {
        throw new Error("Generated chat list ID is required");
      }
      const limit = 100;
      const results = [];
      for (let i = 0; i < userIdsToReveal.length; i += limit) {
        const chunk = userIdsToReveal.slice(i, i + limit);
        const response = await fetch(`${VITE_API_URL}/api/reveal-emails`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            githubUserIds: chunk,
            generatedChatListId,
          }),
        });

        const data = await response.json();
        if (data.error === "Insufficient credits") {
          throw new Error("Insufficient credits");
        }
        results.push(...data);
      }
      return results;
    } catch (error) {
      if (error instanceof Error && error.message === "Insufficient credits") {
        toast({
          title: "Insufficient Credits",
          description:
            "You don't have enough credits to download CSV files. Please contact support.",
          variant: "destructive",
        });
        throw error;
      }
      toast({
        title: "Error Decrypting Emails",
        description: "Please try again later.",
        variant: "destructive",
      });
      throw error;
    }
  };

  const decryptRow = async (id?: number) => {
    if (!id) {
      return;
    }
    await getDecryptedEmailsBatch([id], generatedChatListId);

    await refetch();
  };
  const decryptAllRows = async () => {
    await getDecryptedEmailsBatch(
      items.filter((item) => !!item.user_id).map((item) => item.user_id),
      generatedChatListId
    );
    await refetch();
  };

  if (isLoading) {
    return (
      <div className={`w-full pr-0 ${isFromSidebar ? "p-3" : ""}`}>
        <Card className="bg-gray-50 border-gray-200 w-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Query Results</CardTitle>
            <CardDescription>
              <div className="flex justify-between">
                <div>Here are the results from the database:</div>
                <Button disabled>Download CSV</Button>
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent className="w-full p-0">
            <div className="w-full max-h-[calc(100vh-140px)] overflow-auto">
              <div className="relative w-full">
                <table className="w-full caption-bottom text-sm">
                  <thead className="sticky top-0 bg-gray-50 z-10 [&_tr]:border-b">
                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Username
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        GitHub
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Name
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Bio
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Emails
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Company
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Location
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Followers
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                        Joined
                      </th>
                    </tr>
                  </thead>
                  <tbody className="[&_tr:last-child]:border-0">
                    {Array.from({ length: 5 }).map((_, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                      >
                        {Array.from({ length: 9 }).map((_, cellIndex) => (
                          <td key={cellIndex} className="p-4 align-middle">
                            <div className="h-4 w-20 bg-gray-300 rounded-md animate-pulse" />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return null;
  }
  return (
    <div className={`w-full pr-0 ${isFromSidebar ? "p-3" : ""}`}>
      <Card className="bg-gray-50 border-gray-200 w-full">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Query Results</CardTitle>
          <CardDescription>
            <div className="flex justify-between">
              <div>Here are the results from the database:</div>
              <Button
                onClick={async () => {
                  const processedItems = items?.map((item) => {
                    const optionalEmails =
                      item.emails.length > 0 ? item.emails : [];

                    return {
                      ...item,
                      login: item.login || "-",
                      name: item.name || "-",
                      bio: cleanBioText(item.bio),
                      all_emails: optionalEmails,
                      company: item.company || "-",
                      location: item.location || "-",
                      followers: item.followers || "-",
                    };
                  });

                  const csv = Papa.unparse(processedItems || []);
                  const blob = new Blob([csv], {
                    type: "text/csv",
                  });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "data.csv";
                  a.click();
                }}
              >
                Download CSV
              </Button>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="w-full p-0">
          <div className="w-full max-h-[calc(100vh-140px)] overflow-auto">
            <div className="relative w-full">
              <table className="w-full caption-bottom text-sm">
                <thead className="sticky top-0 bg-gray-50 z-10 [&_tr]:border-b">
                  <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Username
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      GitHub
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Name
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Bio
                    </th>
                    <th className="flex content-center gap-4 items-center h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Emails{" "}
                      {items.some((item) => !item.email_revealed) && (
                        <div
                          onClick={() => decryptAllRows()}
                          className="text-[11px] bg-gray-300/20 backdrop-blur-sm rounded-md border border-gray-400/50 px-3 py-1.5 h-auto cursor-pointer hover:bg-gray-300/30 transition-all duration-200 shadow-sm whitespace-nowrap"
                        >
                          Get all emails (
                          {items.filter((item) => !item.email_revealed).length}{" "}
                          Credits)
                        </div>
                      )}
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Company
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Location
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Followers
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground bg-gray-50 sticky top-0 z-20">
                      Joined
                    </th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {items?.map((row, rowIndex) => {
                    const rowDecrypted = row.email_revealed;

                    return (
                      <tr
                        key={rowIndex}
                        className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                      >
                        <td className="p-4 align-middle">{row.login || "-"}</td>
                        <td className="p-4 align-middle">
                          {row.login ? (
                            <a
                              href={`https://github.com/${row.login}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-2 hover:underline"
                            >
                              <svg
                                className="w-5 h-5 text-black"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </a>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td className="p-4 align-middle">{row.name || "-"}</td>
                        <td className="p-4 align-middle max-w-xs whitespace-normal break-words">
                          {cleanBioText(row.bio)}
                        </td>
                        <td className="p-4 align-middle">
                          {rowDecrypted ? (
                            row.emails.length > 0 ? (
                              <>
                                {row.emails
                                  .split(",")
                                  .filter((email: string) => {
                                    return (
                                      email.trim() && email.trim() !== '""'
                                    );
                                  })
                                  .slice(0, 10)
                                  .map((email: string, index: number) => (
                                    <div key={index} className="text-sm">
                                      {email.trim()}
                                    </div>
                                  ))}
                              </>
                            ) : (
                              "-"
                            )
                          ) : (
                            <div
                              onClick={() => decryptRow(row.user_id)}
                              className="cursor-pointer select-none"
                            >
                              <div className="text-sm text-gray-400 blur-[2.5px]">
                                uncover-email@saya.so
                              </div>
                            </div>
                          )}
                        </td>

                        <td className="p-4 align-middle">
                          {row.company || "-"}
                        </td>
                        <td className="p-4 align-middle">
                          {row.location || "-"}
                        </td>
                        <td className="p-4 align-middle">
                          {row.followers || "-"}
                        </td>
                        <td className="p-4 align-middle">
                          {extractYear(row.created_at) || "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
