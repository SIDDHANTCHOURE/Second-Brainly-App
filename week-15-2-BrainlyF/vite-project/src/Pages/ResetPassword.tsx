
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { API_V1_URL } from "../lib/api";
import { signupSchema } from "../lib/authSchema";

// function ResetPassword() {
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Get email and reset token from ForgotPassword page
//   const email = location.state?.email;
//   const resetToken = location.state?.resetToken;

//   async function handleResetPassword(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     // Check empty fields
//     if (!newPassword || !confirmPassword) {
//       setError("Please fill in both password fields");
//       return;
//     }

//     // Check password length
//     if (newPassword.length < 8) {
//       setError("Password must be at least 8 characters");
//       return;
//     }

//     // Check whether passwords match
//     if (newPassword !== confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     // Check reset token
//     if (!email || !resetToken) {
//       setError("Invalid reset session. Please try again.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(`${API_V1_URL}/reset-password`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email,
//           resetToken,
//           newPassword
//         })
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "Unable to reset password");
//         return;
//       }

//       // Go back to signin after successful reset
//       navigate("/signin", {
//         state: { message: data.message }
//       });

//     } catch (error) {
//       setError("Unable to connect to server. Please try again.");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   // If user opens this page without verifying OTP
//   if (!email || !resetToken) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="bg-white p-8 rounded-2xl shadow-md w-96 text-center">

//           <h1 className="text-xl font-bold mb-3">
//             Invalid Reset Session
//           </h1>

//           <p className="text-gray-500 mb-5">
//             Please request a new password reset OTP.
//           </p>

//           <Link
//             to="/forgot-password"
//             className="text-violet-600 font-semibold"
//           >
//             Try Again
//           </Link>

//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">

//       <form
//         onSubmit={handleResetPassword}
//         noValidate
//         className="bg-white p-8 rounded-2xl shadow-md w-96"
//       >

//         <h1 className="text-2xl font-bold mb-2">
//           Reset Password
//         </h1>

//         <p className="text-gray-500 mb-6">
//           Create a new password for your account.
//         </p>

//         <input
//           type="password"
//           placeholder="New Password"
//           autoComplete="new-password"
//           value={newPassword}
//           onChange={(e) => {
//             setNewPassword(e.target.value);
//             setError("");
//           }}
//           className="w-full border p-3 rounded-lg mb-4"
//         />

//         <input
//           type="password"
//           placeholder="Confirm Password"
//           autoComplete="new-password"
//           value={confirmPassword}
//           onChange={(e) => {
//             setConfirmPassword(e.target.value);
//             setError("");
//           }}
//           className="w-full border p-3 rounded-lg mb-4"
//         />

//         {error && (
//           <p className="text-red-500 text-sm mb-4">
//             {error}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700 disabled:opacity-50"
//         >
//           {loading ? "Resetting..." : "Reset Password"}
//         </button>

//       </form>
//     </div>
//   );
// }

// export default ResetPassword;

function ResetPassword() {

  // Step 1: Store the new password entered by the user
  const [newPassword, setNewPassword] = useState("");

  // Step 2: Store the confirmation password
  const [confirmPassword, setConfirmPassword] = useState("");

  // Step 3: Store error messages
  const [error, setError] = useState("");

  // Step 4: Track whether the password reset request is running
  const [loading, setLoading] = useState(false);


  // Step 5: Get navigation functions from React Router
  const location = useLocation();
  const navigate = useNavigate();


  // Step 6: Get email and reset token from the previous page
  const email = location.state?.email;
  const resetToken = location.state?.resetToken;


  // Step 7: Handle the password reset form submission
  async function handleResetPassword(
    e: React.FormEvent<HTMLFormElement>
  ) {

    // Prevent the browser from refreshing the page
    e.preventDefault();

    // Clear any previous error message
    setError("");


    // Step 8: Check whether both password fields are filled
    if (!newPassword || !confirmPassword) {
      setError("Please fill in both password fields");
      return;
    }


    // Apply the same password rules used when creating an account.
    const passwordValidation = signupSchema.shape.password.safeParse(newPassword);
    if (!passwordValidation.success) {
      setError(passwordValidation.error.issues[0]?.message ?? "Invalid password");
      return;
    }


    // Step 10: Check whether both passwords match
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }


    // Step 11: Check whether email and reset token are available
    if (!email || !resetToken) {
      setError("Invalid reset session. Please try again.");
      return;
    }


    // Step 12: Start the loading state
    setLoading(true);


    try {

      // Step 13: Send the password reset request to the backend
      const response = await fetch(`${API_V1_URL}/reset-password`, {

        // Tell the backend that we are sending a POST request
        method: "POST",

        // Tell the backend that the request body contains JSON
        headers: {
          "Content-Type": "application/json"
        },

        // Send email, reset token and new password
        body: JSON.stringify({
          email: email,
          resetToken: resetToken,
          newPassword: newPassword
        })
      });


      // Step 14: Convert the backend response into JavaScript data
      const data = await response.json();


      // Step 15: Check whether the backend request failed
      if (!response.ok) {

        // Display the error message returned by the backend
        setError(data.message || "Unable to reset password");

        return;
      }


      // Step 16: Password reset was successful
      // Navigate the user to the signin page
      navigate("/signin", {

        // Send the success message to the signin page
        state: {
          message: data.message
        }
      });


    } catch (error) {

      // Step 17: Handle network or unexpected errors
      setError("Unable to connect to server. Please try again.");

      // Print the actual error in the browser console
      console.error(error);

    } finally {

      // Step 18: Stop the loading state
      setLoading(false);
    }
  }


  // Step 19: Check whether the user has a valid reset session
  if (!email || !resetToken) {

    // If email or reset token is missing, show an error page
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">

        <div className="bg-white p-8 rounded-2xl shadow-md w-96 text-center">

          <h1 className="text-xl font-bold mb-3">
            Invalid Reset Session
          </h1>

          <p className="text-gray-500 mb-5">
            Please request a new password reset OTP.
          </p>

          {/* Send the user back to the forgot password page */}
          <Link
            to="/forgot-password"
            className="text-violet-600 font-semibold"
          >
            Try Again
          </Link>

        </div>

      </div>
    );
  }


  // Step 20: Display the password reset form
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <form
        onSubmit={handleResetPassword}
        noValidate
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >

        {/* Form heading */}
        <h1 className="text-2xl font-bold mb-2">
          Reset Password
        </h1>

        <p className="text-gray-500 mb-6">
          Create a new password for your account.
        </p>


        {/* New password input */}
        <input
          type="password"
          placeholder="New Password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => {

            // Update the new password state
            setNewPassword(e.target.value);

            // Clear the previous error
            setError("");
          }}
          className="w-full border p-3 rounded-lg mb-4"
        />


        {/* Confirm password input */}
        <input
          type="password"
          placeholder="Confirm Password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => {

            // Update the confirmation password state
            setConfirmPassword(e.target.value);

            // Clear the previous error
            setError("");
          }}
          className="w-full border p-3 rounded-lg mb-4"
        />


        {/* Display an error message if one exists */}
        {error && (
          <p className="text-red-500 text-sm mb-4">
            {error}
          </p>
        )}


        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700 disabled:opacity-50"
        >

          {/* Change button text while the request is running */}
          {loading ? "Resetting..." : "Reset Password"}

        </button>

      </form>

    </div>
  );
}


// Export the component so other files can import it
export default ResetPassword;
