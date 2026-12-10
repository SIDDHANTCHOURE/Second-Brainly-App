
// import { useEffect, useRef, useState } from "react";

// // Tell TypeScript about the Twitter script
// declare global {
//   interface Window {
//     twttr?: any;
//   }
// }

// // Load Twitter script
// function loadTwitterScript() {
//   return new Promise<void>((resolve, reject) => {
//     if (window.twttr?.widgets) {
//       resolve();
//       return;
//     }

//     const script = document.createElement("script");
//     script.src = "https://platform.twitter.com/widgets.js";
//     script.async = true;

//     script.onload = () => resolve();
//     script.onerror = () => reject();

//     document.body.appendChild(script);
//   });
// }

// function TwitterPost(props: any) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [failed, setFailed] = useState(false);

//   useEffect(() => {
//     let isMounted = true;

//     async function showTweet() {
//       try {
//         await loadTwitterScript();

//         if (containerRef.current && isMounted) {
//           // Clear any existing tweet widget to prevent duplication
//           containerRef.current.innerHTML = "";

//           await window.twttr.widgets.createTweet(
//             props.postId,
//             containerRef.current,
//             {
//               align: "center",
//               dnt: true,
//               width: 550,
//             }
//           );
//         }
//       } catch {
//         if (isMounted) {
//           setFailed(true);
//         }
//       }
//     }

//     showTweet();

//     return () => {
//       isMounted = false;
//     };
//   }, [props.postId]);

//   return (
//     <div className="my-3 w-full">
//       <div ref={containerRef} />

//       {failed && (
//         <a
//           href={`https://x.com/i/status/${props.postId}`}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-sm text-violet-600 hover:underline"
//         >
//           Tweet could not load. Open on X
//         </a>
//       )}
//     </div>
//   );
// }

// export default TwitterPost;


import { useEffect, useRef, useState } from "react";


// Step 1: Tell TypeScript that the browser window can have a Twitter object
declare global {
  interface Window {
    twttr?: any;
  }
}


// Step 2: Load the Twitter/X script
function loadTwitterScript() {

  return new Promise<void>((resolve, reject) => {

    // Check whether the Twitter script is already loaded
    if (window.twttr?.widgets) {
      resolve();
      return;
    }

    // Create a script element
    const script = document.createElement("script");

    // Set the Twitter script URL
    script.src = "https://platform.twitter.com/widgets.js";

    // Load the script without blocking the page
    script.async = true;


    // Run when the script loads successfully
    script.onload = () => {
      resolve();
    };


    // Run if the script fails to load
    script.onerror = () => {
      reject();
    };


    // Add the script to the webpage
    document.body.appendChild(script);

  });
}


// Step 3: Define the props received by TwitterPost
type TwitterPostProps = {
  postId: string;
};


// Step 4: Create the TwitterPost component
function TwitterPost(props: TwitterPostProps) {

  // Store a reference to the div where the tweet will appear
  const containerRef = useRef<HTMLDivElement>(null);

  // Track whether the tweet failed to load
  const [failed, setFailed] = useState(false);


  // Step 5: Load and display the tweet
  useEffect(() => {

    // Check whether the component is still on the screen
    let isMounted = true;


    // Create a function to display the tweet
    async function displayTweet() {

      try {

        // Load the Twitter script first
        await loadTwitterScript();


        // Stop if the div does not exist or the component was removed
        if (!containerRef.current || !isMounted) {
          return;
        }


        // Clear any previously displayed tweet
        containerRef.current.innerHTML = "";


        // Display the tweet inside the div
        await window.twttr.widgets.createTweet(
          props.postId,
          containerRef.current,
          {
            align: "center",
            dnt: true,
            width: 550,
          }
        );

      } catch {

        // Show the fallback link if something goes wrong
        if (isMounted) {
          setFailed(true);
        }

      }
    }


    // Run the tweet display function
    displayTweet();


    // Cleanup when the component is removed
    return () => {
      isMounted = false;
    };

  }, [props.postId]);


  // Step 6: Display the tweet container and fallback link
  return (
    <div className="my-3 w-full">

      {/* Twitter/X will display the tweet here */}
      <div ref={containerRef} />


      {/* Display this link if the tweet fails to load */}
      {failed && (
        <a
          href={`https://x.com/i/status/${props.postId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-violet-600 hover:underline"
        >
          Tweet could not load. Open on X
        </a>
      )}

    </div>
  );
}


// Step 7: Export the component
export default TwitterPost;
