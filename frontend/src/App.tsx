import "./App.css";
import { Layout } from "@/components/layout";
import { Chat } from "@/components/chat";
import { Toaster } from "@/components/ui/toaster";
import { IntroducingSayaPage } from "@/pages/introducing-saya";
import { LearnMorePage } from "@/pages/learn-more";

import { Navigate, Route, Routes, useParams } from "react-router";
import { DataTable } from "./components/data-table";

function HomePage() {
  return (
    <Layout>
      <Chat />
    </Layout>
  );
}

function ListPage() {
  const params = useParams();
  const generatedChatListId = params.internal_id;

  return (
    <Layout>
      {!!generatedChatListId && !!parseInt(generatedChatListId) && (
        <DataTable
          generatedChatListId={parseInt(generatedChatListId)}
          isFromSidebar={true}
        />
      )}
    </Layout>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/introducing-saya" element={<IntroducingSayaPage />} />
        <Route path="/learn-more" element={<LearnMorePage />} />

        <Route path="/" element={<HomePage />} />
        <Route path="/list/:internal_id" element={<ListPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
