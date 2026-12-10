

// function ShareModel(props: any) {
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
//       onClick={props.onClose}
//     >
//       <div
//         className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
//         onClick={(event) => event.stopPropagation()}
//       >
//         <h2 className="mb-3 text-xl font-semibold">
//           Share your notes
//         </h2>

//         <p className="mb-4 text-sm text-slate-600">
//           Anyone with this link can view your saved content without signing in.
//         </p>

//         <input
//           type="text"
//           readOnly
//           value={props.shareUrl}
//           onFocus={(event) => event.currentTarget.select()}
//           className="mb-3 w-full rounded-lg border border-slate-300 p-3 text-sm"
//         />

//         <p className="mb-4 text-sm text-slate-600">
//           {props.message}
//         </p>

//         <div className="flex justify-end gap-2">
//           <button
//             onClick={props.onClose}
//             className="rounded-lg border border-slate-300 px-4 py-2 text-sm"
//           >
//             Close
//           </button>

//           <button
//             onClick={props.onCopy}
//             disabled={!props.shareUrl}
//             className="rounded-lg bg-violet-600 px-4 py-2 text-sm text-white hover:bg-violet-700 disabled:opacity-50"
//           >
//             Copy link
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ShareModel;


type ShareModelProps = {
  shareUrl: string;
  message: string;
  onClose: () => void;
  onCopy: () => void;
};

function ShareModel(props: ShareModelProps) {

  // Step 1: Close the modal when the user clicks outside it
  function handleBackgroundClick() {
    props.onClose();
  }

  // Step 2: Prevent the modal from closing when clicked inside
  function handleModalClick(event: React.MouseEvent<HTMLDivElement>) {
    event.stopPropagation();
  }

  // Step 3: Select the complete share link when the input is focused
  function handleInputFocus(event: React.FocusEvent<HTMLInputElement>) {
    event.currentTarget.select();
  }

  // Step 4: Check whether a share link is available
  const isCopyDisabled = !props.shareUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleBackgroundClick}
    >

      {/* Share modal box */}
      <div
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
        onClick={handleModalClick}
      >

        {/* Modal heading */}
        <h2 className="mb-3 text-xl font-semibold">
          Share your notes
        </h2>


        {/* Information about the share link */}
        <p className="mb-4 text-sm text-slate-600">
          Anyone with this link can view your saved content without signing in.
        </p>


        {/* Input field containing the share link */}
        <input
          type="text"
          readOnly
          value={props.shareUrl}
          onFocus={handleInputFocus}
          className="mb-3 w-full rounded-lg border border-slate-300 p-3 text-sm"
        />


        {/* Display success or error message */}
        <p className="mb-4 text-sm text-slate-600">
          {props.message}
        </p>


        {/* Modal buttons */}
        <div className="flex justify-end gap-2">

          {/* Close button */}
          <button
            onClick={props.onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm"
          >
            Close
          </button>


          {/* Copy link button */}
          <button
            onClick={props.onCopy}
            disabled={isCopyDisabled}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm text-white hover:bg-violet-700 disabled:opacity-50"
          >
            Copy link
          </button>

        </div>

      </div>

    </div>
  );
}

export default ShareModel;
