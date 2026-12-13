// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Section1 from "../components/layout/Sidebar";
// import Section2 from "../components/notes/NotesSection";
// import ProfileMenu from "../components/layout/ProfileMenu";
// import { ChatWidget } from "../components/ChatWidget";



// function getUserEmail(): string {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     return "Account";
//   }

//   try {
//     const encodedPayload = token.split(".")[1];

//     if (!encodedPayload) {
//       return "Account";
//     }

//     const normalizedPayload = encodedPayload
//       .replace(/-/g, "+")
//       .replace(/_/g, "/");

//     const padding = "=".repeat(
//       (4 - (normalizedPayload.length % 4)) % 4
//     );

//     const decodedPayload = atob(normalizedPayload + padding);

//     const payload: unknown = JSON.parse(decodedPayload);

//     if (
//       typeof payload === "object" &&
//       payload !== null &&
//       "email" in payload &&
//       typeof payload.email === "string"
//     ) {
//       return payload.email;
//     }

//     return "Account";

//   } catch {
//     return "Account";
//   }
// }

// function Dashboard() {
//   const navigate = useNavigate();

//   const [noteFilter, setNoteFilter] = useState<
//     "all" | "tags" | "bookmarks" | "twitter" | "youtube" | "documents" | "links"
//   >("all");

//   function handleLogout() {
//     localStorage.removeItem("token");
//     navigate("/signin");
//   }

//   return (
//     <div className="relative grid h-screen w-full grid-cols-[15%_85%] overflow-hidden">

//       {/* Sidebar */}
//       <aside className="flex h-full flex-col overflow-hidden">

//         <div className="min-h-0 flex-1">
//           <Section1
//             onAllItemsClick={() => setNoteFilter("all")}
//             onTwitterClick={() => setNoteFilter("twitter")}
//             onYoutubeClick={() => setNoteFilter("youtube")}
//             onDocumentsClick={() => setNoteFilter("documents")}
//             onLinksClick={() => setNoteFilter("links")}
//             onTagsClick={() => setNoteFilter("tags")}
//             onBookmarksClick={() => setNoteFilter("bookmarks")}
//           />
//         </div>

//         {/* User profile and logout */}
//         <ProfileMenu
//           email={getUserEmail()}
//           onLogout={handleLogout}
//         />

//       </aside>

//       {/* Main notes section */}
//       <Section2 filter={noteFilter} />

//       {/* AI Chatbot */}
//       <ChatWidget />

//     </div>
//   );
// }

// export default Dashboard;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Section1 from "../components/layout/Sidebar";
import Section2 from "../components/notes/NotesSection";
import ProfileMenu from "../components/layout/ProfileMenu";
import { ChatWidget } from "../components/ChatWidget";

function getUserEmail(): string {
  const token = localStorage.getItem("token");

  if (!token) {
    return "Account";
  }

  try {
    const encodedPayload = token.split(".")[1];

    if (!encodedPayload) {
      return "Account";
    }

    const normalizedPayload = encodedPayload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const padding = "=".repeat(
      (4 - (normalizedPayload.length % 4)) % 4
    );

    const decodedPayload = atob(normalizedPayload + padding);

    const payload: unknown = JSON.parse(decodedPayload);

    if (
      typeof payload === "object" &&
      payload !== null &&
      "email" in payload &&
      typeof payload.email === "string"
    ) {
      return payload.email;
    }

    return "Account";

  } catch {
    return "Account";
  }
}

function Dashboard() {
  const navigate = useNavigate();

  // Sidebar filter state
  const [noteFilter, setNoteFilter] = useState<
    "all" | "tags" | "bookmarks" | "twitter" |
    "youtube" | "documents" | "links"
  >("all");

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/signin");
  }

  return (
    <div className="relative grid h-screen w-full grid-cols-[15%_85%] overflow-hidden">

      {/* Sidebar */}
      <aside className="flex h-full flex-col overflow-hidden">

        <div className="min-h-0 flex-1">
          <Section1
            onAllItemsClick={() => setNoteFilter("all")}
            onTwitterClick={() => setNoteFilter("twitter")}
            onYoutubeClick={() => setNoteFilter("youtube")}
            onDocumentsClick={() => setNoteFilter("documents")}
            onLinksClick={() => setNoteFilter("links")}
            onTagsClick={() => setNoteFilter("tags")}
            onBookmarksClick={() => setNoteFilter("bookmarks")}
          />
        </div>

        {/* User profile and logout */}
        <ProfileMenu
          email={getUserEmail()}
          onLogout={handleLogout}
        />

      </aside>

      {/* Main notes section */}
      <Section2 filter={noteFilter} />

      {/* AI Chatbot */}
      <ChatWidget />

    </div>
  );
}

export default Dashboard;