
import { useEffect, useRef, useState } from "react";
import { Bookmark } from "lucide-react";

import { SearchBar } from "../SearchBar";
import { ShareIcon } from "../ui/Share";
import { Button } from "../ui/Button";
import { PlusIcon } from "../ui/PlusIcon";
import DeleteIcon from "../ui/Delete";
import { HashIcon } from "../ui/Hash"
import { TwitterIcon } from "../ui/Twitter";
import { YoutubeIcon } from "../ui/Youtube";
import DocumentIcon from "../ui/Document";
import LinkIcon from "../ui/Link";

import TwitterPost from "./TwitterPost";
import { getTwitterPostId } from "./NoteHelper";
import ShareModel from "./ShareModel";
import { API_V1_URL } from "../../lib/api";

// Note type
type Note = {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "document" | "link";
  reason?: string;
  tags?: string[];
  isBookmarked?: boolean;
};

type ContentFilter =
  | "all"
  | "tags"
  | "bookmarks"
  | "twitter"
  | "youtube"
  | "documents"
  | "links";

// YouTube video ID
function getYoutubeVideoId(link: string) {
  try {
    const url = new URL(link);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1);
    }

    if (url.hostname.includes("youtube.com")) {
      return url.searchParams.get("v") ||
        url.pathname.split("/")[2] || null;
    }

    return null;
  } catch {
    return null;
  }
}

// YouTube thumbnail
function getYoutubeThumbnail(link: string) {
  const id = getYoutubeVideoId(link);

  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : null;
}

const Section2 = ({ filter }: { filter: ContentFilter }) => {

  // States
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  // Search state
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Note | null>(null);

  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [type, setType] = useState<Note["type"]>("youtube");

  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const [error, setError] = useState("");

  const [shareUrl, setShareUrl] = useState("");
  const [shareMessage, setShareMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!selectedDocument) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDocument(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDocument]);

  // 1. Fetch notes from backend
  async function fetchNotes() {
    try {
      const response = await fetch(`${API_V1_URL}/content`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load notes");
      }

      setNotes(data);
    } catch (error) {
      setError("Unable to load notes");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchNotes();
    } else {
      setError("Please sign in first");
      setLoading(false);
    }
  }, []);

  // 2. Add new content
  async function handleSaveContent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError("");

    const tags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "")
      .map((tag) => `#${tag.replace(/^#+/, "")}`);

    try {
      const response = await fetch(`${API_V1_URL}/content`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          link,
          type,
          reason: description,
          tags,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save content");
      }

      await fetchNotes();

      // Clear form
      setTitle("");
      setLink("");
      setDescription("");
      setTagsInput("");
      setType("youtube");
      setIsModalOpen(false);

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to save content"
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  // 3. Delete content
  async function handleDeleteContent(id: string) {
    try {
      const response = await fetch(`${API_V1_URL}/content`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          contentId: id,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to delete content");
      }

      setNotes(notes.filter((note) => note._id !== id));

    } catch (error) {
      setError("Unable to delete content");
      console.log(error);
    }
  }

  async function handleToggleBookmark(note: Note) {
    const isBookmarked = !note.isBookmarked;

    try {
      const response = await fetch(
        `${API_V1_URL}/content/${note._id}/bookmark`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ isBookmarked }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update bookmark");
      }

      setNotes((currentNotes) =>
        currentNotes.map((currentNote) =>
          currentNote._id === note._id
            ? { ...currentNote, isBookmarked: data.content.isBookmarked }
            : currentNote,
        ),
      );
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to update bookmark");
      console.error(error);
    }
  }

  // 4. Share notes
  async function handleShareContent() {
    setIsShareModalOpen(true);
    setShareMessage("Creating share link...");
    setShareUrl("");

    try {
      const response = await fetch(`${API_V1_URL}/brain/share`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ share: true }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof data === "object" &&
          data !== null &&
          "message" in data &&
          typeof data.message === "string"
            ? data.message
            : "Unable to create share link";
        throw new Error(message);
      }

      if (
        typeof data !== "object" ||
        data === null ||
        !("link" in data) ||
        typeof data.link !== "string"
      ) {
        throw new Error("The server returned an invalid share link");
      }

      const shareId = data.link.split("/").filter(Boolean).pop();
      if (!shareId) {
        throw new Error("The server returned an invalid share link");
      }

      setShareUrl(
        `${window.location.origin}/brain/${shareId}`
      );

      setShareMessage("Your link is ready");

    } catch (error) {
      setShareMessage(
        error instanceof Error ? error.message : "Unable to create share link",
      );
      console.error("Share link creation failed:", error);
    }
  }

  // 5. Copy share link
  async function handleCopyShareLink() {
    await navigator.clipboard.writeText(shareUrl);
    setShareMessage("Link copied!");
  }

  // 6. Filter notes
const visibleNotes = notes.filter((note) => {

  if (filter === "all") return true;
  if (filter === "tags") return note.tags?.length;
  if (filter === "bookmarks") return note.isBookmarked;
  if (filter === "twitter") return note.type === "twitter";
  if (filter === "youtube") return note.type === "youtube";
  if (filter === "documents") return note.type === "document";
  if (filter === "links") return note.type === "link";

  return true;

}).filter((note) => {

  const query = search.toLowerCase().trim();

  return (
    note.title.toLowerCase().includes(query) ||
    note.reason?.toLowerCase().includes(query) ||
    note.type.toLowerCase().includes(query) ||
    note.link.toLowerCase().includes(query) ||
    note.tags?.some((tag) =>
      tag.toLowerCase().includes(query)
    )
  );

});

  // 7. Display notes
  return (
    <>
      <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-gray-50">

        {/* Header */}
        <div className="flex h-20 shrink-0 items-center justify-between p-10">

          <h1 className="text-2xl font-semibold">All Notes</h1>

          <div className="flex items-center gap-5">

            <SearchBar
                search={search}
                setSearch={setSearch}
            />
            
            <Button
              size="md"
              title="Share"
              startIcon={<ShareIcon size="md" />}
              color="bg-purple-100 text-purple-700 hover:bg-purple-200"
              onClick={handleShareContent}
            />

            <Button
              size="md"
              title="Add content"
              startIcon={<PlusIcon size="md" />}
              color="bg-violet-600 text-white hover:bg-violet-700"
              onClick={() => setIsModalOpen(true)}
            />
          </div>
        </div>

        {/* Notes area */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4">

          {loading && <p>Loading notes...</p>}

          {error && <p className="text-red-600">{error}</p>}

          {!loading && visibleNotes.length === 0 && (
            <p className="text-gray-500">No notes found.</p>
          )}

          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">

            {visibleNotes.map((note) => (
              <div key={note._id} className="mb-6 break-inside-avoid">
                <article className="w-full min-w-0 rounded-2xl bg-white p-4 shadow-sm">

                  {/* Note header */}
                  <div className="mb-4 flex items-center justify-between gap-2">

                    <div className="shrink-0">
                      {note.type === "youtube" && <YoutubeIcon size="lg" />}
                      {note.type === "twitter" && <TwitterIcon size="md" />}
                      {note.type === "document" && <DocumentIcon />}
                      {note.type === "link" && <LinkIcon />}
                    </div>

                    <h2 className={`min-w-0 truncate font-semibold ${note.type === "document" ? "text-base text-slate-900" : ""}`}>
                      {note.title}
                    </h2>

                    <div className="flex shrink-0 items-center gap-2">

                      <a
                        href={note.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ShareIcon size="md" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleToggleBookmark(note)}
                        title={note.isBookmarked ? "Remove bookmark" : "Add bookmark"}
                        aria-label={note.isBookmarked ? `Remove ${note.title} from bookmarks` : `Bookmark ${note.title}`}
                        className="cursor-pointer text-slate-500 transition hover:text-violet-700"
                      >
                        <Bookmark
                          size={18}
                          fill={note.isBookmarked ? "currentColor" : "none"}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteContent(note._id)}
                        className="cursor-pointer"
                      >
                        <DeleteIcon />
                      </button>

                    </div>
                  </div>

                  {/* Description */}
                  {note.reason && (
                    <p className="mb-3 text-sm text-gray-600">
                      {note.reason}
                    </p>
                  )}

                  {/* YouTube thumbnail */}
                  {note.type === "youtube" && getYoutubeThumbnail(note.link) && (
                    <a href={note.link} target="_blank" rel="noreferrer">
                      <img
                        src={getYoutubeThumbnail(note.link)!}
                        alt={note.title}
                        className="mb-3 h-36 w-full rounded-lg object-cover"
                      />
                    </a>
                  )}

                  {/* Twitter post */}
                  {note.type === "twitter" && (
                    <TwitterPost
                      postId={getTwitterPostId(note.link) || ""}
                    />
                  )}

                  {/* Content link */}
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

                  {/* Tags */}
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

            ))}

          </div>
        </div>
      </div>

      {/* Share modal */}
      {isShareModalOpen && (
        <ShareModel
          shareUrl={shareUrl}
          message={shareMessage}
          onClose={() => setIsShareModalOpen(false)}
          onCopy={handleCopyShareLink}
        />
      )}

      {/* Add content modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsModalOpen(false)}
        >

          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[70vh] w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <form
              onSubmit={handleSaveContent}
              className="max-h-[70vh] overflow-y-auto p-6"
            >

            <h2 className="mb-6 text-2xl font-bold">Add content</h2>
            {error && (
              <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <label className="mb-2 block font-semibold">Type</label>

            <select
              value={type}
              onChange={(event) => setType(event.target.value as Note["type"])}
              className="mb-4 w-full rounded-xl border p-3"
            >
              <option value="youtube">YouTube</option>
              <option value="twitter">Twitter / X</option>
              <option value="document">Document</option>
              <option value="link">Link</option>
            </select>

            <label className="mb-2 block font-semibold">Title</label>

            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter title"
              required
              className="mb-4 w-full rounded-xl border p-3"
            />

            <label className="mb-2 block font-semibold">Content or URL</label>

            <textarea
              value={link}
              onChange={(event) => setLink(event.target.value)}
              required
              rows={3}
              className="mb-4 w-full rounded-xl border p-3"
            />

            <label className="mb-2 block font-semibold">
              Why are you saving this?
            </label>

            <input
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Optional description"
              className="mb-4 w-full rounded-xl border p-3"
            />

            <label className="mb-2 block font-semibold">Tags</label>

            <input
              value={tagsInput}
              onChange={(event) => setTagsInput(event.target.value)}
              placeholder="backend, roadmap"
              className="mb-6 w-full rounded-xl border p-3"
            />

            <div className="flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl border px-5 py-2"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-violet-600 px-5 py-2 text-white disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>

            </div>

            </form>
          </div>
        </div>
      )}

      {selectedDocument && (
        <div
          className="fixed inset-0 z-110 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedDocument(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-preview-title"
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
                id="document-preview-title"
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

    </>
  );
};

export default Section2;
