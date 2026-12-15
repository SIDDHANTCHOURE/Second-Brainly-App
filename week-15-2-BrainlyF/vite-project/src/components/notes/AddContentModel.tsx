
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

