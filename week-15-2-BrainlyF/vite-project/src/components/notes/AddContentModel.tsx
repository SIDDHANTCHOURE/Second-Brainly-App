// import type { FormEvent } from "react";

// export type ContentType = "youtube" | "twitter" | "document" | "link";

// type AddContentModelProps = {
//   onSubmit: (event: FormEvent<HTMLFormElement>) => void;
//   onClose: () => void;
//   title: string;
//   onTitleChange: (value: string) => void;
//   link: string;
//   onLinkChange: (value: string) => void;
//   description: string;
//   onDescriptionChange: (value: string) => void;
//   tags: string;
//   onTagsChange: (value: string) => void;
//   type: ContentType;
//   onTypeChange: (type: ContentType) => void;
//   saving: boolean;
// };

// function AddContentModel({
//   onSubmit,
//   onClose,
//   title,
//   onTitleChange,
//   link,
//   onLinkChange,
//   description,
//   onDescriptionChange,
//   tags,
//   onTagsChange,
//   type,
//   onTypeChange,
//   saving,
// }: AddContentModelProps) {
//   return (
//     <div
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
//       onClick={onClose}
//     >
//       <form
//         onSubmit={onSubmit}
//         onClick={(event) => event.stopPropagation()}
//         className="max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8"
//       >
//         <h2 className="mb-6 text-2xl font-bold">Add content</h2>

//         <label htmlFor="content-type">Type</label>
//         <select
//           id="content-type"
//           value={type}
//           onChange={(event) => onTypeChange(event.target.value as ContentType)}
//           className="mb-4 mt-2 w-full rounded-xl border bg-[#f6f5fb] p-3"
//         >
//           <option value="youtube">YouTube</option>
//           <option value="twitter">Twitter / X</option>
//           <option value="document">Document</option>
//           <option value="link">Link</option>
//         </select>

//         <label htmlFor="content-title">Title</label>
//         <input
//           id="content-title"
//           value={title}
//           onChange={(event) => onTitleChange(event.target.value)}
//           placeholder="Give it a name you'll recognise"
//           required
//           className="mb-4 mt-2 w-full rounded-xl border bg-[#f6f5fb] p-3"
//         />

//         <label htmlFor="content-link">Content or URL</label>
//         <textarea
//           id="content-link"
//           value={link}
//           onChange={(event) => onLinkChange(event.target.value)}
//           required
//           className="mb-4 mt-2 h-24 w-full rounded-xl border bg-[#f6f5fb] p-3"
//         />

//         <label htmlFor="content-description">Why are you saving this?</label>
//         <input
//           id="content-description"
//           value={description}
//           onChange={(event) => onDescriptionChange(event.target.value)}
//           placeholder="Optional note to your future self"
//           className="mb-4 mt-2 w-full rounded-xl border bg-[#f6f5fb] p-3"
//         />

//         <label htmlFor="content-tags">Tags</label>
//         <input
//           id="content-tags"
//           value={tags}
//           onChange={(event) => onTagsChange(event.target.value)}
//           placeholder="backend, roadmap"
//           className="mb-6 mt-2 w-full rounded-xl border bg-[#f6f5fb] p-3"
//         />

//         <div className="flex justify-end gap-3">
//           <button
//             type="button"
//             onClick={onClose}
//             className="rounded-xl border px-5 py-3"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={saving}
//             className="rounded-xl bg-violet-600 px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {saving ? "Saving..." : "Save"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default AddContentModel;

// export type ContentType = "youtube" | "twitter" | "document" | "link";

// function AddContentModel(props: any) {

//   return (
//     <div
//       className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
//       onClick={props.onClose}
//     >

//       <form
//         onSubmit={props.onSubmit}
//         onClick={(e) => e.stopPropagation()}
//         className="max-h-[70vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6"
//       >

//         <h2 className="mb-6 text-2xl font-bold">
//           Add content
//         </h2>

//         {/* Content Type */}
//         <label>Type</label>

//         <select
//           value={props.type}
//           onChange={(e) => props.onTypeChange(e.target.value)}
//           className="mb-4 mt-2 w-full rounded-xl border p-3"
//         >
//           <option value="youtube">YouTube</option>
//           <option value="twitter">Twitter / X</option>
//           <option value="document">Document</option>
//           <option value="link">Link</option>
//         </select>

//         {/* Title */}
//         <label>Title</label>

//         <input
//           value={props.title}
//           onChange={(e) => props.onTitleChange(e.target.value)}
//           placeholder="Enter title"
//           required
//           className="mb-4 mt-2 w-full rounded-xl border p-3"
//         />

//         {/* Link */}
//         <label>Content or URL</label>

//         <textarea
//           value={props.link}
//           onChange={(e) => props.onLinkChange(e.target.value)}
//           required
//           className="mb-4 mt-2 h-24 w-full rounded-xl border p-3"
//         />

//         {/* Description */}
//         <label>Why are you saving this?</label>

//         <input
//           value={props.description}
//           onChange={(e) => props.onDescriptionChange(e.target.value)}
//           placeholder="Optional description"
//           className="mb-4 mt-2 w-full rounded-xl border p-3"
//         />

//         {/* Tags */}
//         <label>Tags</label>

//         <input
//           value={props.tags}
//           onChange={(e) => props.onTagsChange(e.target.value)}
//           placeholder="backend, roadmap"
//           className="mb-6 mt-2 w-full rounded-xl border p-3"
//         />

//         {/* Buttons */}
//         <div className="flex justify-end gap-3">

//           <button
//             type="button"
//             onClick={props.onClose}
//             className="rounded-xl border px-5 py-3"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={props.saving}
//             className="rounded-xl bg-violet-600 px-6 py-3 text-white disabled:opacity-50"
//           >
//             {props.saving ? "Saving..." : "Save"}
//           </button>

//         </div>

//       </form>
//     </div>
//   );
// }

// export default AddContentModel;


export type ContentType = "youtube" | "twitter" | "document" | "link";

// Step 1: Define the data and functions received from the parent component
type AddContentModelProps = {
  type: ContentType;
  title: string;
  link: string;
  description: string;
  tags: string;
  saving: boolean;

  onClose: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onTypeChange: (value: ContentType) => void;
  onTitleChange: (value: string) => void;
  onLinkChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onTagsChange: (value: string) => void;
};

function AddContentModel(props: AddContentModelProps) {

  // Step 2: Display the modal and close it when the background is clicked
  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
      onClick={props.onClose}
    >

      {/* Step 3: Form for adding new content */}
      <form
        onSubmit={props.onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[70vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6"
      >

        {/* Step 4: Modal heading */}
        <h2 className="mb-6 text-2xl font-bold">
          Add content
        </h2>

        {/* Step 5: Select the content type */}
        <label>Type</label>

        <select
          value={props.type}
          onChange={(e) => props.onTypeChange(e.target.value as ContentType)}
          className="mb-4 mt-2 w-full rounded-xl border p-3"
        >
          <option value="youtube">YouTube</option>
          <option value="twitter">Twitter / X</option>
          <option value="document">Document</option>
          <option value="link">Link</option>
        </select>

        {/* Step 6: Enter the content title */}
        <label>Title</label>

        <input
          value={props.title}
          onChange={(e) => props.onTitleChange(e.target.value)}
          placeholder="Enter title"
          required
          className="mb-4 mt-2 w-full rounded-xl border p-3"
        />

        {/* Step 7: Enter the content or URL */}
        <label>Content or URL</label>

        <textarea
          value={props.link}
          onChange={(e) => props.onLinkChange(e.target.value)}
          required
          className="mb-4 mt-2 h-24 w-full rounded-xl border p-3"
        />

        {/* Step 8: Enter an optional description */}
        <label>Why are you saving this?</label>

        <input
          value={props.description}
          onChange={(e) => props.onDescriptionChange(e.target.value)}
          placeholder="Optional description"
          className="mb-4 mt-2 w-full rounded-xl border p-3"
        />

        {/* Step 9: Enter tags */}
        <label>Tags</label>

        <input
          value={props.tags}
          onChange={(e) => props.onTagsChange(e.target.value)}
          placeholder="backend, roadmap"
          className="mb-6 mt-2 w-full rounded-xl border p-3"
        />

        {/* Step 10: Cancel and Save buttons */}
        <div className="flex justify-end gap-3">

          {/* Cancel button */}
          <button
            type="button"
            onClick={props.onClose}
            className="rounded-xl border px-5 py-3"
          >
            Cancel
          </button>

          {/* Save button */}
          <button
            type="submit"
            disabled={props.saving}
            className="rounded-xl bg-violet-600 px-6 py-3 text-white disabled:opacity-50"
          >
            {props.saving ? "Saving..." : "Save"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default AddContentModel;

