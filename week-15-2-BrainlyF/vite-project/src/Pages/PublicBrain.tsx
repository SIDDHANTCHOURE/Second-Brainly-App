import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DocumentIcon from "../components/ui/Document";
import LinkIcon from "../components/ui/Link";
import { HashIcon } from "../components/ui/Hash";
import { TwitterIcon } from "../components/ui/Twitter";
import { YoutubeIcon } from "../components/ui/Youtube";
import { API_V1_URL } from "../lib/api";
import TwitterPost from "../components/notes/TwitterPost";
import { getTwitterPostId } from "../components/notes/NoteHelper";


type SharedNote = {
  _id: string;
  title: string;
  link: string;
  reason?: string;
  type: "youtube" | "twitter" | "document" | "link";
  tags?: string[];
  createdAt?: string;
};

type SharedBrain = {
  content: SharedNote[];
};

// Extract YouTube video ID from a YouTube URL
function getVideoId(link: string): string | null {
  try {
    // Convert the link into a URL object
    const url = new URL(link);

    // Get the domain name
    const host = url.hostname.toLowerCase();

    // Split the URL path into parts and remove empty values
    const parts = url.pathname.split("/").filter(Boolean);

    // Store the extracted video ID
    let videoId: string | null = null;

    // Handle shortened YouTube URLs
    if (host === "youtu.be" || host === "www.youtu.be") {
      videoId = parts[0];
    }

    // Handle normal YouTube URLs
    else if (
      ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(host)
    ) {
      // Handle normal watch URLs
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      }

      // Handle Shorts, Embed and Live URLs
      else if (
        ["shorts", "embed", "live"].includes(parts[0] ?? "")
      ) {
        videoId = parts[1];
      }
    }

    // Check whether the video ID has the correct format
    if (videoId && /^[\w-]{11}$/.test(videoId)) {
      return videoId;
    }

    // Return null if the video ID is invalid
    return null;
  } catch {
    // Return null if the URL is invalid
    return null;
  }
}

function PublicBrain() {
  // Get the share link ID from the URL parameters
  const { shareLink } = useParams();

  // Store the shared notes
  const [brain, setBrain] = useState<SharedBrain | null>(null);

  // Store error messages
  const [error, setError] = useState("");

  // Track whether shared notes are loading
  const [loading, setLoading] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState<SharedNote | null>(null);

  // Fetch shared notes when the share link changes
  useEffect(() => {
    const id = shareLink;

    // Check whether the share link exists
    if (!id) {
      setError("This share link is invalid.");
      setLoading(false);
      return;
    }

    // Encode the share link before adding it to the URL
    const encodedShareLink = encodeURIComponent(id);

    // Prevent state updates if the component has been removed
    let cancelled = false;

    // Function to fetch shared notes from the backend
    async function loadSharedBrain() {
      try {
        // Send a request to the backend
        const response = await fetch(
          `${API_V1_URL}/brain/${encodedShareLink}`
        );

        // Read the server response as JSON
        const data: unknown = await response.json();

        // Check whether the request was successful
        if (!response.ok) {
          let message = "Unable to load shared notes.";

          // Get the error message returned by the backend
          if (
            typeof data === "object" &&
            data !== null &&
            "message" in data
          ) {
            message = String(data.message);
          }

          throw new Error(message);
        }

        // Check whether the server returned valid shared content
        if (
          typeof data !== "object" ||
          data === null ||
          !("content" in data) ||
          !Array.isArray(data.content)
        ) {
          throw new Error("The server returned invalid shared content.");
        }

        // Update the state only if the component is still active
        if (!cancelled) {
          setBrain(data as SharedBrain);
          setError("");
        }
      } catch (loadError) {
        // Print the error in the browser console
        console.error(loadError);

        // Update the error state if the component is still active
        if (!cancelled) {
          if (loadError instanceof Error) {
            setError(loadError.message);
          } else {
            setError("Unable to load shared notes.");
          }
        }
      } finally {
        // Stop the loading indicator
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    // Start fetching the shared notes
    void loadSharedBrain();

    // Cleanup function
    return () => {
      cancelled = true;
    };
  }, [shareLink]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8">
      <div className="mx-auto w-full max-w-none">

        {/* Page heading */}
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">
            Shared Second Brainly
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Shared notes
          </h1>
        </header>

        {/* Show loading message */}
        {loading && (
          <p className="text-slate-600">
            Loading shared notes...
          </p>
        )}

        {/* Show error message */}
        {!loading && error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-4 text-red-700"
          >
            {error}
          </p>
        )}

        {/* Show message when there are no shared notes */}
        {!loading && brain && brain.content.length === 0 && (
          <p className="rounded-lg bg-white p-4 text-slate-600">
            No content has been shared yet.
          </p>
        )}

        {/* Display all shared notes */}
        <div className="w-[calc(85vw-2rem)] columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">

          {brain?.content.map((note) => {
            // Store the YouTube video ID
            let videoId: string | null = null;

            // Store the Twitter post ID
            let tweetId: string | null = null;

            // Extract YouTube video ID if the note is from YouTube
            if (note.type === "youtube") {
              videoId = getVideoId(note.link);
            }

            // Extract Twitter post ID if the note is from Twitter
            if (note.type === "twitter") {
              tweetId = getTwitterPostId(note.link);
            }

            return (
              <div
                key={note._id}
                className="mb-6 break-inside-avoid"
              >
                <article className="w-full min-w-0 rounded-2xl bg-white p-4 shadow-sm">

                  {/* Note title */}
                  <div className="mb-4 flex min-w-0 items-center gap-2">

                    {/* Show the correct icon based on note type */}
                    {note.type === "youtube" && <YoutubeIcon size="md" />}

                    {note.type === "twitter" && <TwitterIcon size="md" />}

                    {note.type === "document" && <DocumentIcon />}

                    {note.type === "link" && <LinkIcon />}

                    <h2 className={`min-w-0 truncate font-semibold ${note.type === "document" ? "text-base text-slate-900" : ""}`}>
                      {note.title}
                    </h2>
                  </div>

                  {/* Show the reason if it exists */}
                  {note.reason && (
                    <p className="mb-3 text-sm text-gray-600">
                      {note.reason}
                    </p>
                  )}

                  {/* Show YouTube thumbnail */}
                  {videoId && (
                    <a
                      href={note.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                        alt={note.title}
                        loading="lazy"
                        className="mb-3 h-36 w-full rounded-lg object-cover"
                      />
                    </a>
                  )}

                  {/* Show Twitter post */}
                  {tweetId && (
                    <TwitterPost postId={tweetId} />
                  )}

                  {/* Show document text or other content link */}
                  {note.type === "document" ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="line-clamp-6 whitespace-pre-wrap wrap-break-word text-[15px] leading-relaxed text-slate-700">
                        {note.link}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedDocument(note)}
                        className="mt-3 text-sm font-semibold text-violet-700 hover:text-violet-900 hover:underline"
                        aria-label={`Read full document: ${note.title}`}
                      >
                        Read more
                      </button>
                    </div>
                  ) : (
                    <a
                      href={note.link}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-sm text-violet-700"
                    >
                      {note.link}
                    </a>
                  )}

                  {/* Display note tags */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-600">

                    {note.tags?.length ? (
                      note.tags.map((tag, index) => (
                        <span key={index} className="flex items-center gap-1">
                          <HashIcon size="md" />
                          {tag.replace(/^#+/, "")}
                        </span>
                      ))
                    ) : (
                      <span className="flex items-center gap-1">
                        <HashIcon size="md" />
                        {note.type}
                      </span>
                    )}

                  </div>
                </article>
              </div>
            );
          })}

        </div>
      </div>

      {selectedDocument && (
        <div
          className="fixed inset-0 z-110 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedDocument(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="shared-document-preview-title"
            onClick={(event) => event.stopPropagation()}
            className="document-modal flex flex-col shadow-xl"
          >
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
              <div className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-500">
                <DocumentIcon />
                <span>Document</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDocument(null)}
                className="shrink-0 rounded-lg px-3 py-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close document"
              >
                Close
              </button>
            </header>
            <div className="document-content">
              <h2
                id="shared-document-preview-title"
                className="document-title wrap-break-word text-slate-900"
              >
                {selectedDocument.title}
              </h2>
              <p className="whitespace-pre-wrap wrap-break-word">
                {selectedDocument.link}
              </p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default PublicBrain;

