// import { useEffect, useRef, useState } from "react";
// import ReactMarkdown from "react-markdown";

// export interface SavedNote {
//   id?: string;
//   title: string;
//   type: string;
//   reason?: string;
//   link?: string;
//   tags?: string[];
// }

// export interface ChatReply {
//   answer: string;
//   notes?: SavedNote[];
// }

// interface Message {
//   id: number;
//   role: "user" | "bot";
//   text: string;
//   notes?: SavedNote[];
// }

// interface Props {
//   onAsk?: (question: string) => Promise<ChatReply>;
// }

// interface SearchMatch {
//   _id?: string;
//   title?: string;
//   type?: string;
//   reason?: string;
//   link?: string;
//   tags?: string[];
// }

// interface SearchResponse {
//   answer?: string;
//   message?: string;
//   matches?: SearchMatch[];
// }

// const SUGGESTIONS = [
//   "Show saved links",
//   "Find notes by tag",
// ];

// const ACTION_LABELS: Record<string, string> = {
//   twitter: "View original post ↗",
//   youtube: "Watch video ↗",
//   document: "Read document",
//   link: "Open website ↗",
// };

// const WELCOME: Message = {
//   id: 0,
//   role: "bot",
//   text: "Hi! Ask me anything about your saved notes, links and tweets.",
// };

// function linkifyBareUrls(text: string): string {
//   return text.replace(/https?:\/\/[^\s<>)]+/g, (rawUrl, offset, source) => {
//     const precedingText = source.slice(0, offset);
//     const openBracket = precedingText.lastIndexOf("[");
//     const closeBracket = precedingText.lastIndexOf("]");
//     const isMarkdownLinkText =
//       openBracket > closeBracket && source.indexOf("](", offset) !== -1;

//     if (
//       precedingText.endsWith("](") ||
//       precedingText.endsWith("<") ||
//       isMarkdownLinkText
//     ) {
//       return rawUrl;
//     }

//     const punctuation = rawUrl.match(/[.,!?;:]+$/)?.[0] ?? "";
//     const url = rawUrl.slice(0, rawUrl.length - punctuation.length);
//     return `[${url}](${url})${punctuation}`;
//   });
// }

// async function searchBrain(question: string): Promise<ChatReply> {
//   const response = await fetch("http://localhost:3000/api/v1/brain/search", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${localStorage.getItem("token")}`,
//     },
//     body: JSON.stringify({ query: question }),
//   });

//   const data: SearchResponse = await response.json();

//   if (!response.ok) {
//     throw new Error(data.message || "Search request failed");
//   }

//   return {
//     answer: data.answer || "I couldn't generate an answer.",
//     notes: (data.matches ?? []).map((match) => ({
//       id: match._id,
//       title: match.title || "Untitled note",
//       type: match.type || "link",
//       reason: match.reason,
//       link: match.link,
//       tags: match.tags ?? [],
//     })),
//   };
// }

// export function ChatWidget() {
//   return <SecondBrainChatbot onAsk={searchBrain} />;
// }

// export default function SecondBrainChatbot({ onAsk }: Props) {
//   const [open, setOpen] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([WELCOME]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const bottomRef = useRef<HTMLDivElement>(null);
//   const idRef = useRef(1);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading, open]);

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setOpen(false);
//     };

//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   const send = async (text: string) => {
//     const question = text.trim();
//     if (!question || loading) return;

//     setMessages((current) => [
//       ...current,
//       { id: idRef.current++, role: "user", text: question },
//     ]);
//     setInput("");
//     setLoading(true);

//     try {
//       const reply = onAsk
//         ? await onAsk(question)
//         : await new Promise<ChatReply>((resolve) =>
//             setTimeout(
//               () =>
//                 resolve({
//                   answer: "Demo reply. Connect onAsk to your backend.",
//                 }),
//               900,
//             ),
//           );

//       setMessages((current) => [
//         ...current,
//         {
//           id: idRef.current++,
//           role: "bot",
//           text: reply.answer,
//           notes: reply.notes,
//         },
//       ]);
//     } catch {
//       setMessages((current) => [
//         ...current,
//         {
//           id: idRef.current++,
//           role: "bot",
//           text: "Something went wrong while searching your notes. Please try again.",
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const clearChat = () => setMessages([WELCOME]);

//   return (
//     <>
//       <div
//         role="dialog"
//         aria-label="Second Brain AI"
//         className={`fixed right-6 bottom-24 z-50 flex h-[min(30rem,calc(100dvh-8rem))] max-h-[calc(100dvh-8rem)] w-[min(340px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[#A78BFA]/40 bg-[#FAF7FF] shadow-2xl shadow-[#7C3AED]/20 transition duration-200 ${
//           open
//             ? "scale-100 opacity-100"
//             : "pointer-events-none scale-90 opacity-0"
//         }`}
//       >
//         {/* Header: Purple gradient + AI icon with Light purple background */}
//         <div className="flex items-center gap-3 bg-linear-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-3 text-white">
//           <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#A78BFA]/30">
//             <SparkIcon />
//           </div>

//           <div className="flex-1 leading-tight">
//             <p className="text-[15px] font-semibold">Second Brain AI</p>
//             <p className="flex items-center gap-1.5 text-xs text-[#F3E8FF]">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
//               Searches your saved notes
//             </p>
//           </div>

//           <button
//             onClick={clearChat}
//             className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium transition hover:bg-white/25"
//             aria-label="Clear chat"
//           >
//             Clear
//           </button>

//           <button
//             onClick={() => setOpen(false)}
//             className="grid h-8 w-8 place-items-center rounded-lg bg-white/15 transition hover:bg-white/25"
//             aria-label="Close chat"
//           >
//             ✕
//           </button>
//         </div>

//         {/* Chatbot body: Very light lavender (#FAF7FF) */}
//         <div className="flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden bg-[#FAF7FF] p-4">
//           {messages.map((message) => (
//             <div key={message.id} className="flex min-w-0 flex-col gap-2">
//               <div
//                 className={`w-fit min-w-0 max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
//                   message.role === "user"
//                     ? "self-end whitespace-pre-wrap rounded-br-sm bg-[#A78BFA]/30 font-medium text-[#1F2937]"
//                     : "self-start rounded-bl-sm border border-[#F3E8FF] bg-white text-[#1F2937] shadow-xs"
//                 }`}
//                 style={{ overflowWrap: "anywhere" }}
//               >
//                 {message.role === "user" ? (
//                   message.text
//                 ) : (
//                   <ReactMarkdown
//                     components={{
//                       h1: ({ children }) => (
//                         <h1 className="mb-2 text-base font-bold text-[#1F2937]">
//                           {children}
//                         </h1>
//                       ),
//                       h2: ({ children }) => (
//                         <h2 className="mb-2 mt-3 text-sm font-bold text-[#7C3AED]">
//                           {children}
//                         </h2>
//                       ),
//                       p: ({ children }) => (
//                         <p className="mb-1.5 last:mb-0 leading-snug text-[#1F2937]">
//                           {children}
//                         </p>
//                       ),
//                       ul: ({ children }) => (
//                         <ul className="mb-1.5 list-disc space-y-1 pl-4">
//                           {children}
//                         </ul>
//                       ),
//                       li: ({ children }) => (
//                         <li className="text-sm leading-snug text-[#1F2937]">
//                           {children}
//                         </li>
//                       ),
//                       strong: ({ children }) => (
//                         <strong className="font-semibold text-[#1F2937]">
//                           {children}
//                         </strong>
//                       ),
//                       a: ({ href, children }) => (
//                         <a
//                           href={href}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="inline-block max-w-full break-all font-medium text-[#7C3AED] hover:underline"
//                           style={{
//                             overflowWrap: "anywhere",
//                             wordBreak: "break-all",
//                           }}
//                         >
//                           {children}
//                         </a>
//                       ),
//                     }}
//                   >
//                     {linkifyBareUrls(message.text)}
//                   </ReactMarkdown>
//                 )}
//               </div>

//               {message.notes && message.notes.length > 0 && (
//                 <div className="min-w-0 space-y-2">
//                   <p className="text-xs font-semibold text-[#7C3AED]">
//                     Saved notes ({message.notes.length})
//                   </p>

//                   {message.notes.map((note, index) => (
//                     <NoteCard
//                       key={note.id ?? index}
//                       note={note}
//                       index={index + 1}
//                     />
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}

//           {loading && (
//             <div className="flex w-fit gap-1 self-start rounded-2xl rounded-bl-sm border border-[#F3E8FF] bg-white px-4 py-3">
//               {[0, 150, 300].map((delay) => (
//                 <span
//                   key={delay}
//                   style={{ animationDelay: `${delay}ms` }}
//                   className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#7C3AED]"
//                 />
//               ))}
//             </div>
//           )}

//           <div ref={bottomRef} />
//         </div>

//         {/* Suggestion chips */}
//         {messages.length === 1 && (
//           <div className="flex flex-wrap gap-2 bg-[#FAF7FF] px-4 pb-3">
//             {SUGGESTIONS.map((suggestion) => (
//               <button
//                 key={suggestion}
//                 onClick={() => send(suggestion)}
//                 className="rounded-full border border-[#A78BFA]/50 bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#7C3AED] transition hover:bg-[#F3E8FF]"
//               >
//                 {suggestion}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Input area: White with lavender border + Primary purple Send button */}
//         <div className="flex gap-2 border-t border-[#F3E8FF] bg-white p-3">
//           <input
//             value={input}
//             onChange={(event) => setInput(event.target.value)}
//             onKeyDown={(event) => {
//               if (event.key === "Enter") void send(input);
//             }}
//             placeholder="Ask about your notes..."
//             aria-label="Ask a question"
//             className="flex-1 rounded-xl border border-[#F3E8FF] bg-white px-3 py-2.5 text-sm text-[#1F2937] placeholder-[#6B7280] outline-none transition focus:border-[#A78BFA] focus:ring-2 focus:ring-[#F3E8FF]"
//           />

//           <button
//             onClick={() => void send(input)}
//             disabled={loading || !input.trim()}
//             className="rounded-xl bg-[#7C3AED] px-4 text-sm font-semibold text-white transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:bg-[#A78BFA]/50"
//           >
//             Send
//           </button>
//         </div>
//       </div>

//       <button
//         onClick={() => setOpen((isOpen) => !isOpen)}
//         aria-label="Toggle chat"
//         className="fixed right-6 bottom-6 z-50 grid h-15 w-15 place-items-center rounded-full bg-linear-to-br from-[#7C3AED] to-[#6D28D9] text-white shadow-lg shadow-[#7C3AED]/40 transition hover:scale-105 focus-visible:outline-4 focus-visible:outline-[#A78BFA]"
//       >
//         <ChatIcon />
//       </button>
//     </>
//   );
// }

// function NoteCard({
//   note,
//   index,
// }: {
//   note: SavedNote;
//   index: number;
// }) {
//   const typeKey = note.type?.toLowerCase() || "link";

//   return (
//     <div className="w-full min-w-0 rounded-2xl border border-[#A78BFA]/50 bg-white p-3 shadow-xs transition hover:border-[#7C3AED]">
//       {/* Header: Title + Type Badge */}
//       <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#1F2937]">
//         <span className="truncate">
//           {index}. {note.title}
//         </span>
//         <span className="shrink-0 rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7C3AED] capitalize">
//           {typeKey}
//         </span>
//       </div>

//       {/* Reason */}
//       <p className="mt-1 text-xs text-[#6B7280]">
//         Reason: {note.reason?.trim() ? note.reason : "Not provided"}
//       </p>

//       {/* Documents may contain saved text rather than a URL. */}
//       {note.link && typeKey === "document" ? (
//         <details className="my-2">
//           <summary className="cursor-pointer text-[12.5px] font-medium text-[#7C3AED]">
//             {ACTION_LABELS[typeKey]}
//           </summary>
//           <p className="mt-2 whitespace-pre-wrap wrap-break-word text-xs text-[#4B5563]">
//             {note.link}
//           </p>
//         </details>
//       ) : note.link ? (
//         <a
//           href={note.link}
//           target="_blank"
//           rel="noreferrer"
//           className="my-2 inline-block text-[12.5px] font-medium text-[#7C3AED] underline-offset-2 hover:underline"
//         >
//           {ACTION_LABELS[typeKey] || "Open website ↗"}
//         </a>
//       ) : (
//         <span className="my-2 inline-block text-[12.5px] text-slate-400">
//           No link provided
//         </span>
//       )}

//       {/* Tags */}
//       {note.tags && note.tags.length > 0 && (
//         <div className="mt-1 flex flex-wrap gap-1.5">
//           {note.tags.map((tag) => (
//             <span
//               key={tag}
//               className="inline-block rounded-lg bg-[#F3E8FF] px-2 py-0.5 text-xs font-medium text-[#7C3AED]"
//             >
//               #{tag.replace(/^#+/, "")}
//             </span>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function ChatIcon() {
//   return (
//     <svg
//       width="26"
//       height="26"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
//     </svg>
//   );
// }

// function SparkIcon() {
//   return (
//     <svg
//       width="20"
//       height="20"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z" />
//       <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
//     </svg>
//   );
// }


import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";


// ============================================
// STEP 1: Define TypeScript interfaces
// ============================================

// Structure of one saved note
export interface SavedNote {
  id?: string;
  title: string;
  type: string;
  reason?: string;
  link?: string;
  tags?: string[];
}


// Structure of the chatbot's reply
export interface ChatReply {
  answer: string;
  notes?: SavedNote[];
}


// Structure of one chat message
interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  notes?: SavedNote[];
}


// Props received by the chatbot
interface Props {
  onAsk?: (question: string) => Promise<ChatReply>;
}


// Structure of one note returned by the backend
interface SearchMatch {
  _id?: string;
  title?: string;
  type?: string;
  reason?: string;
  link?: string;
  tags?: string[];
}


// Structure of the backend response
interface SearchResponse {
  answer?: string;
  message?: string;
  matches?: SearchMatch[];
}


// ============================================
// STEP 2: Store chatbot suggestions and labels
// ============================================

// Suggested questions shown to the user
const SUGGESTIONS = [
  "Show saved links",
  "Find notes by tag",
];


// Labels displayed for different note types
const ACTION_LABELS: Record<string, string> = {
  twitter: "View original post ↗",
  youtube: "Watch video ↗",
  document: "Read document",
  link: "Open website ↗",
};


// Initial chatbot welcome message
const WELCOME: Message = {
  id: 0,
  role: "bot",
  text: "Hi! Ask me anything about your saved notes, links and tweets.",
};


// ============================================
// STEP 3: Convert normal URLs into Markdown links
// ============================================

function linkifyBareUrls(text: string): string {

  // Find URLs inside the text
  return text.replace(
    /https?:\/\/[^\s<>)]+/g,

    (rawUrl, offset, source) => {

      // Get the text before the current URL
      const precedingText = source.slice(0, offset);

      // Find the last opening and closing square brackets
      const openBracket = precedingText.lastIndexOf("[");
      const closeBracket = precedingText.lastIndexOf("]");

      // Check whether the URL is already part of a Markdown link
      const isMarkdownLinkText =
        openBracket > closeBracket &&
        source.indexOf("](", offset) !== -1;


      // Do not convert URLs that are already formatted
      if (
        precedingText.endsWith("](") ||
        precedingText.endsWith("<") ||
        isMarkdownLinkText
      ) {
        return rawUrl;
      }


      // Separate punctuation from the URL
      const punctuation = rawUrl.match(/[.,!?;:]+$/)?.[0] ?? "";

      // Remove punctuation from the URL
      const url = rawUrl.slice(
        0,
        rawUrl.length - punctuation.length
      );


      // Convert URL into a Markdown link
      return `[${url}](${url})${punctuation}`;
    }
  );
}


// ============================================
// STEP 4: Send a question to the backend
// ============================================

async function searchBrain(question: string): Promise<ChatReply> {

  // Send a POST request to the backend
  const response = await fetch(
    "http://localhost:3000/api/v1/brain/search",
    {
      method: "POST",

      // Request headers
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },

      // Send the user's question
      body: JSON.stringify({
        query: question,
      }),
    }
  );


  // Convert the backend response into JSON
  const data: SearchResponse = await response.json();


  // Check whether the request was successful
  if (!response.ok) {
    throw new Error(
      data.message || "Search request failed"
    );
  }


  // Return the answer and matching notes
  return {
    answer: data.answer || "I couldn't generate an answer.",

    notes: (data.matches ?? []).map((match) => {

      return {
        id: match._id,
        title: match.title || "Untitled note",
        type: match.type || "link",
        reason: match.reason,
        link: match.link,
        tags: match.tags ?? [],
      };

    }),
  };
}


// ============================================
// STEP 5: Connect the chatbot to the backend
// ============================================

// This component provides the backend search function
export function ChatWidget() {

  return (
    <SecondBrainChatbot onAsk={searchBrain} />
  );
}


// ============================================
// STEP 6: Main chatbot component
// ============================================

export default function SecondBrainChatbot({ onAsk }: Props) {


  // ------------------------------------------
  // STEP 6.1: Create React state
  // ------------------------------------------

  // Is the chatbot open?
  const [open, setOpen] = useState(false);

  // Store all chat messages
  const [messages, setMessages] = useState<Message[]>([
    WELCOME,
  ]);

  // Store the user's input
  const [input, setInput] = useState("");

  // Is the chatbot waiting for a response?
  const [loading, setLoading] = useState(false);


  // ------------------------------------------
  // STEP 6.2: Create references
  // ------------------------------------------

  // Reference to the bottom of the chat
  const bottomRef = useRef<HTMLDivElement>(null);

  // Store the ID of the next message
  const idRef = useRef(1);


  // ==========================================
  // STEP 6.3: Automatically scroll to bottom
  // ==========================================

  useEffect(() => {

    // Find the bottom element and scroll to it
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading, open]);


  // ==========================================
  // STEP 6.4: Close chatbot using Escape key
  // ==========================================

  useEffect(() => {

    // Function that runs when a keyboard key is pressed
    const handleKeyDown = (event: KeyboardEvent) => {

      // Close chatbot if Escape is pressed
      if (event.key === "Escape") {
        setOpen(false);
      }

    };


    // Listen for keyboard events
    window.addEventListener("keydown", handleKeyDown);


    // Remove the event listener during cleanup
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };

  }, []);


  // ==========================================
  // STEP 6.5: Send a message
  // ==========================================

  const send = async (text: string) => {

    // Remove extra spaces from the question
    const question = text.trim();


    // Stop if the question is empty or chatbot is loading
    if (!question || loading) {
      return;
    }


    // Add the user's question to the chat
    setMessages((currentMessages) => [

      ...currentMessages,

      {
        id: idRef.current++,
        role: "user",
        text: question,
      },

    ]);


    // Clear the input field
    setInput("");

    // Show loading animation
    setLoading(true);


    try {

      // Get the chatbot's reply
      let reply: ChatReply;


      // If onAsk exists, use the backend function
      if (onAsk) {

        reply = await onAsk(question);

      } else {

        // Otherwise, show a demo reply
        reply = await new Promise<ChatReply>((resolve) => {

          setTimeout(() => {

            resolve({
              answer: "Demo reply. Connect onAsk to your backend.",
            });

          }, 900);

        });

      }


      // Add the bot's response to the chat
      setMessages((currentMessages) => [

        ...currentMessages,

        {
          id: idRef.current++,
          role: "bot",
          text: reply.answer,
          notes: reply.notes,
        },

      ]);

    } catch {

      // Show an error message if something goes wrong
      setMessages((currentMessages) => [

        ...currentMessages,

        {
          id: idRef.current++,
          role: "bot",
          text: "Something went wrong while searching your notes. Please try again.",
        },

      ]);

    } finally {

      // Hide loading animation
      setLoading(false);

    }

  };


  // ==========================================
  // STEP 6.6: Clear chat messages
  // ==========================================

  const clearChat = () => {

    // Restore the initial welcome message
    setMessages([WELCOME]);

  };


  // ==========================================
  // STEP 6.7: Display chatbot UI
  // ==========================================

  return (

    <>

      {/* ====================================
          CHATBOT WINDOW
      ==================================== */}

      <div
        role="dialog"
        aria-label="Second Brain AI"

        className={`fixed right-6 bottom-24 z-50 flex h-[min(30rem,calc(100dvh-8rem))] max-h-[calc(100dvh-8rem)] w-[min(340px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[#A78BFA]/40 bg-[#FAF7FF] shadow-2xl shadow-[#7C3AED]/20 transition duration-200 ${
          open
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-90 opacity-0"
        }`}
      >


        {/* ====================================
            CHATBOT HEADER
        ==================================== */}

        <div className="flex items-center gap-3 bg-linear-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-3 text-white">

          {/* AI icon */}
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#A78BFA]/30">
            <SparkIcon />
          </div>


          {/* Chatbot title */}
          <div className="flex-1 leading-tight">

            <p className="text-[15px] font-semibold">
              Second Brain AI
            </p>

            <p className="flex items-center gap-1.5 text-xs text-[#F3E8FF]">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />

              Searches your saved notes

            </p>

          </div>


          {/* Clear chat button */}
          <button
            onClick={clearChat}
            className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium transition hover:bg-white/25"
            aria-label="Clear chat"
          >
            Clear
          </button>


          {/* Close chatbot button */}
          <button
            onClick={() => setOpen(false)}
            className="grid h-8 w-8 place-items-center rounded-lg bg-white/15 transition hover:bg-white/25"
            aria-label="Close chat"
          >
            ✕
          </button>

        </div>


        {/* ====================================
            CHAT MESSAGES AREA
        ==================================== */}

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden bg-[#FAF7FF] p-4">

          {/* Display all messages */}
          {messages.map((message) => (

            <div
              key={message.id}
              className="flex min-w-0 flex-col gap-2"
            >


              {/* ====================================
                  MESSAGE BUBBLE
              ==================================== */}

              <div

                className={`w-fit min-w-0 max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  message.role === "user"

                    ? "self-end whitespace-pre-wrap rounded-br-sm bg-[#A78BFA]/30 font-medium text-[#1F2937]"

                    : "self-start rounded-bl-sm border border-[#F3E8FF] bg-white text-[#1F2937] shadow-xs"
                }`}

                style={{
                  overflowWrap: "anywhere",
                }}
              >


                {/* User messages are displayed as plain text */}
                {message.role === "user" ? (

                  message.text

                ) : (

                  // Bot messages support Markdown
                  <ReactMarkdown

                    components={{

                      // Heading 1
                      h1: ({ children }) => (

                        <h1 className="mb-2 text-base font-bold text-[#1F2937]">
                          {children}
                        </h1>

                      ),


                      // Heading 2
                      h2: ({ children }) => (

                        <h2 className="mb-2 mt-3 text-sm font-bold text-[#7C3AED]">
                          {children}
                        </h2>

                      ),


                      // Paragraph
                      p: ({ children }) => (

                        <p className="mb-1.5 last:mb-0 leading-snug text-[#1F2937]">
                          {children}
                        </p>

                      ),


                      // Unordered list
                      ul: ({ children }) => (

                        <ul className="mb-1.5 list-disc space-y-1 pl-4">
                          {children}
                        </ul>

                      ),


                      // List item
                      li: ({ children }) => (

                        <li className="text-sm leading-snug text-[#1F2937]">
                          {children}
                        </li>

                      ),


                      // Bold text
                      strong: ({ children }) => (

                        <strong className="font-semibold text-[#1F2937]">
                          {children}
                        </strong>

                      ),


                      // Links
                      a: ({ href, children }) => (

                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block max-w-full break-all font-medium text-[#7C3AED] hover:underline"

                          style={{
                            overflowWrap: "anywhere",
                            wordBreak: "break-all",
                          }}
                        >
                          {children}
                        </a>

                      ),

                    }}

                  >

                    {/* Convert normal URLs into clickable links */}
                    {linkifyBareUrls(message.text)}

                  </ReactMarkdown>

                )}

              </div>


              {/* ====================================
                  SAVED NOTES
              ==================================== */}

              {message.notes && message.notes.length > 0 && (

                <div className="min-w-0 space-y-2">

                  <p className="text-xs font-semibold text-[#7C3AED]">
                    Saved notes ({message.notes.length})
                  </p>


                  {/* Display each saved note */}
                  {message.notes.map((note, index) => (

                    <NoteCard
                      key={note.id ?? index}
                      note={note}
                      index={index + 1}
                    />

                  ))}

                </div>

              )}

            </div>

          ))}


          {/* ====================================
              LOADING ANIMATION
          ==================================== */}

          {loading && (

            <div className="flex w-fit gap-1 self-start rounded-2xl rounded-bl-sm border border-[#F3E8FF] bg-white px-4 py-3">

              {[0, 150, 300].map((delay) => (

                <span
                  key={delay}
                  style={{
                    animationDelay: `${delay}ms`,
                  }}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#7C3AED]"
                />

              ))}

            </div>

          )}


          {/* Empty element used for automatic scrolling */}
          <div ref={bottomRef} />

        </div>


        {/* ====================================
            SUGGESTED QUESTIONS
        ==================================== */}

        {messages.length === 1 && (

          <div className="flex flex-wrap gap-2 bg-[#FAF7FF] px-4 pb-3">

            {SUGGESTIONS.map((suggestion) => (

              <button
                key={suggestion}

                onClick={() => send(suggestion)}

                className="rounded-full border border-[#A78BFA]/50 bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#7C3AED] transition hover:bg-[#F3E8FF]"
              >

                {suggestion}

              </button>

            ))}

          </div>

        )}


        {/* ====================================
            INPUT AREA
        ==================================== */}

        <div className="flex gap-2 border-t border-[#F3E8FF] bg-white p-3">


          {/* User question input */}
          <input

            value={input}

            onChange={(event) => {
              setInput(event.target.value);
            }}

            // Send question when Enter is pressed
            onKeyDown={(event) => {

              if (event.key === "Enter") {
                void send(input);
              }

            }}

            placeholder="Ask about your notes..."
            aria-label="Ask a question"

            className="flex-1 rounded-xl border border-[#F3E8FF] bg-white px-3 py-2.5 text-sm text-[#1F2937] placeholder-[#6B7280] outline-none transition focus:border-[#A78BFA] focus:ring-2 focus:ring-[#F3E8FF]"

          />


          {/* Send button */}
          <button

            onClick={() => {
              void send(input);
            }}

            disabled={loading || !input.trim()}

            className="rounded-xl bg-[#7C3AED] px-4 text-sm font-semibold text-white transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:bg-[#A78BFA]/50"
          >
            Send
          </button>

        </div>

      </div>


      {/* ====================================
          FLOATING CHATBOT BUTTON
      ==================================== */}

      <button

        onClick={() => {
          setOpen((isOpen) => !isOpen);
        }}

        aria-label="Toggle chat"

        className="fixed right-6 bottom-6 z-50 grid h-15 w-15 place-items-center rounded-full bg-linear-to-br from-[#7C3AED] to-[#6D28D9] text-white shadow-lg shadow-[#7C3AED]/40 transition hover:scale-105 focus-visible:outline-4 focus-visible:outline-[#A78BFA]"
      >

        <ChatIcon />

      </button>

    </>

  );

}


// ============================================
// STEP 7: Display one saved note card
// ============================================

function NoteCard({

  note,
  index,

}: {

  note: SavedNote;
  index: number;

}) {


  // Convert note type to lowercase
  const typeKey = note.type?.toLowerCase() || "link";


  return (

    <div className="w-full min-w-0 rounded-2xl border border-[#A78BFA]/50 bg-white p-3 shadow-xs transition hover:border-[#7C3AED]">


      {/* ====================================
          NOTE TITLE AND TYPE
      ==================================== */}

      <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#1F2937]">

        {/* Note title */}
        <span className="truncate">
          {index}. {note.title}
        </span>


        {/* Note type */}
        <span className="shrink-0 rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7C3AED] capitalize">
          {typeKey}
        </span>

      </div>


      {/* ====================================
          NOTE REASON
      ==================================== */}

      <p className="mt-1 text-xs text-[#6B7280]">

        Reason: {note.reason?.trim() ? note.reason : "Not provided"}

      </p>


      {/* ====================================
          NOTE LINK OR DOCUMENT CONTENT
      ==================================== */}

      {note.link && typeKey === "document" ? (

        // Documents show their saved text in an expandable section
        <details className="my-2">

          <summary className="cursor-pointer text-[12.5px] font-medium text-[#7C3AED]">
            {ACTION_LABELS[typeKey]}
          </summary>

          <p className="mt-2 whitespace-pre-wrap wrap-break-word text-xs text-[#4B5563]">
            {note.link}
          </p>

        </details>

      ) : note.link ? (

        // Other note types open their saved URL
        <a
          href={note.link}
          target="_blank"
          rel="noreferrer"
          className="my-2 inline-block text-[12.5px] font-medium text-[#7C3AED] underline-offset-2 hover:underline"
        >

          {ACTION_LABELS[typeKey] || "Open website ↗"}

        </a>

      ) : (

        // Display when no link exists
        <span className="my-2 inline-block text-[12.5px] text-slate-400">
          No link provided
        </span>

      )}


      {/* ====================================
          NOTE TAGS
      ==================================== */}

      {note.tags && note.tags.length > 0 && (

        <div className="mt-1 flex flex-wrap gap-1.5">

          {note.tags.map((tag) => (

            <span
              key={tag}
              className="inline-block rounded-lg bg-[#F3E8FF] px-2 py-0.5 text-xs font-medium text-[#7C3AED]"
            >

              #{tag.replace(/^#+/, "")}

            </span>

          ))}

        </div>

      )}

    </div>

  );

}


// ============================================
// STEP 8: Chatbot icon
// ============================================

function ChatIcon() {

  return (

    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >

      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />

    </svg>

  );

}


// ============================================
// STEP 9: AI sparkle icon
// ============================================

function SparkIcon() {

  return (

    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >

      <path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z" />

      <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />

    </svg>

  );

}
