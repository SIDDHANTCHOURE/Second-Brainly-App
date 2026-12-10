

// export function getVideoId(link: string) {

//   try {
//     const url = new URL(link);

//     // YouTube short link
//     if (url.hostname.includes("youtu.be")) {
//       return url.pathname.slice(1);
//     }

//     // Normal YouTube link
//     if (url.hostname.includes("youtube.com")) {

//       // Example: youtube.com/watch?v=VIDEO_ID
//       if (url.searchParams.get("v")) {
//         return url.searchParams.get("v");
//       }

//       // Example: youtube.com/shorts/VIDEO_ID
//       // Example: youtube.com/embed/VIDEO_ID
//       return url.pathname.split("/")[2] || null;
//     }

//     return null;

//   } catch {
//     return null;
//   }
// }


// // Get Twitter/X post ID
// export function getTwitterPostId(link: string) {

//   try {
//     const url = new URL(link);

//     if (
//       !url.hostname.includes("twitter.com") &&
//       !url.hostname.includes("x.com")
//     ) {
//       return null;
//     }

//     const path = url.pathname.split("/");

//     const statusIndex = path.indexOf("status");

//     if (statusIndex === -1) {
//       return null;
//     }

//     return path[statusIndex + 1] || null;

//   } catch {
//     return null;
//   }
// }


// Step 1: Get the YouTube video ID from a URL
export function getVideoId(link: string) {

  try {

    // Step 2: Convert the link into a URL object
    const url = new URL(link);

    // Step 3: Check if it is a YouTube short link
    if (url.hostname.includes("youtu.be")) {

      // Remove the first "/" from the path
      const videoId = url.pathname.slice(1);

      return videoId;
    }

    // Step 4: Check if it is a normal YouTube link
    if (url.hostname.includes("youtube.com")) {

      // Get the video ID from the "v" query parameter
      const videoId = url.searchParams.get("v");

      // If the video ID exists, return it
      if (videoId) {
        return videoId;
      }

      // Step 5: Handle YouTube Shorts and Embed links
      const pathParts = url.pathname.split("/");

      // Get the third part of the URL path
      const videoIdFromPath = pathParts[2];

      return videoIdFromPath || null;
    }

    // Step 6: If it is not a YouTube link, return null
    return null;

  } catch {

    // Step 7: If the URL is invalid, return null
    return null;
  }
}


// Get Twitter/X post ID
export function getTwitterPostId(link: string) {

  try {

    // Step 1: Convert the link into a URL object
    const url = new URL(link);

    // Step 2: Check whether the URL belongs to Twitter or X
    const isTwitter = url.hostname.includes("twitter.com");
    const isX = url.hostname.includes("x.com");

    if (!isTwitter && !isX) {
      return null;
    }

    // Step 3: Split the URL path into parts
    const pathParts = url.pathname.split("/");

    // Step 4: Find the position of "status"
    const statusIndex = pathParts.indexOf("status");

    // Step 5: If "status" does not exist, return null
    if (statusIndex === -1) {
      return null;
    }

    // Step 6: Get the post ID after "status"
    const postId = pathParts[statusIndex + 1];

    return postId || null;

  } catch {

    // If the URL is invalid, return null
    return null;
  }
}

