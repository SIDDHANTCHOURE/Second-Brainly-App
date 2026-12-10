
import { Bookmark } from "lucide-react";

import { HashIcon } from "../ui/Hash";
import { ShareIcon } from "../ui/Share";
import { TwitterIcon } from "../ui/Twitter";
import { YoutubeIcon } from "../ui/Youtube";
import DocumentIcon from "../ui/Document";
import LinkIcon from "../ui/Link";
import DeleteIcon from "../ui/Delete";

import TwitterPost from "./TwitterPost";

export type ContentType = "youtube" | "twitter" | "document" | "link";

// Step 1: Define the structure of a note
type Note = {
  _id: string;
  title: string;
  link: string;
  type: ContentType;
  reason?: string;
  isBookmarked: boolean;
  tags?: string[];
  createdAt?: string;
};

// Step 2: Define the props received from the parent component
type NoteCardProps = {
  note: Note;
  videoId?: string;
  youtubeUrl?: string;
  twitterPostId?: string;

  onToggleBookmark: (note: Note) => void;
  onDelete: (noteId: string) => void;
};

function NoteCard(props: NoteCardProps) {

  // Step 3: Get the note data from props
  const note = props.note;

  return (
    <article className="w-full min-w-0 rounded-xl bg-white p-4 shadow-sm">

      {/* Step 4: Header section */}
      <div className="mb-3 flex items-center justify-between gap-3">

        {/* Show the correct icon and note title */}
        <div className="flex min-w-0 items-center gap-2">

          {note.type === "youtube" && <YoutubeIcon size="md" />}
          {note.type === "twitter" && <TwitterIcon size="md" />}
          {note.type === "document" && <DocumentIcon />}
          {note.type === "link" && <LinkIcon />}

          <h2 className="truncate font-semibold">
            {note.title}
          </h2>

        </div>

        {/* Step 5: Share, bookmark and delete buttons */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Share button */}
          <a
            href={note.link}
            target="_blank"
            rel="noreferrer"
          >
            <ShareIcon size="md" />
          </a>

          {/* Bookmark button */}
          <button
            onClick={() => props.onToggleBookmark(note)}
            title="Bookmark"
          >
            <Bookmark
              size={16}
              fill={note.isBookmarked ? "currentColor" : "none"}
            />
          </button>

          {/* Delete button */}
          <button onClick={() => props.onDelete(note._id)}>
            <DeleteIcon />
          </button>

        </div>
      </div>

      {/* Step 6: Show description if it exists */}
      {note.reason && (
        <p className="mb-3 text-sm text-gray-600">
          {note.reason}
        </p>
      )}

      {/* Step 7: Show YouTube thumbnail */}
      {props.videoId && (
        <a
          href={props.youtubeUrl}
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={`https://img.youtube.com/vi/${props.videoId}/hqdefault.jpg`}
            alt={note.title}
            loading="lazy"
            className="mb-3 h-36 w-full rounded-lg object-cover"
          />
        </a>
      )}

      {/* Step 8: Show Twitter post */}
      {props.twitterPostId && (
        <div className="my-3 w-full min-w-0">
          <TwitterPost postId={props.twitterPostId} />
        </div>
      )}

      {/* Step 9: Link to open the saved content */}
      <a
        href={note.type === "youtube" ? props.youtubeUrl : note.link}
        target="_blank"
        rel="noreferrer"
        className="break-all text-sm text-violet-600 hover:underline"
      >
        {note.type === "youtube" && "Watch Video"}
        {note.type === "twitter" && "Open post on X"}
        {note.type === "document" && "Open Document"}
        {note.type === "link" && "Open Link"}
      </a>

      {/* Step 10: Show tags */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">

        <div className="flex flex-wrap gap-2">

          {note.tags?.map((tag: string, index: number) => (
            <span
              key={index}
              className="flex items-center gap-1 rounded bg-purple-100 px-2 py-1 text-sm"
            >
              <HashIcon size="sm" />
              {tag.replace(/^#+/, "")}
            </span>
          ))}

        </div>

        {/* Step 11: Show the date when the note was created */}
        {note.createdAt && (
          <p className="text-xs text-gray-500">
            Added on {new Date(note.createdAt).toLocaleDateString()}
          </p>
        )}

      </div>

    </article>
  );
}

export default NoteCard;
