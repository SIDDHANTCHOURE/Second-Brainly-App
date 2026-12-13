
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { API_V1_URL } from "../lib/api";
import { authSchema, getAuthApiError } from "../lib/authSchema";
import EyeIcon from "../components/ui/Eye";

// function SignIn() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   async function handleSignin(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     const validation = authSchema.safeParse({ email, password });
//     if (!validation.success) {
//       setFieldErrors({
//         email: validation.error.issues.find((issue) => issue.path[0] === "email")?.message,
//         password: validation.error.issues.find((issue) => issue.path[0] === "password")?.message
//       });
//       return;
//     }

//     setFieldErrors({});
//     setLoading(true);

//     try {
//       const response = await fetch(
//         `${API_V1_URL}/signin`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify({
//             email,
//             password
//           })
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         const apiError = getAuthApiError(data);
//         setFieldErrors(apiError.fieldErrors);
//         setError(apiError.message || "Unable to sign in. Please try again.");
//         return;
//       }

//       // Save JWT token for authenticated requests
//       localStorage.setItem("token", data.token);

//       // Enter the dashboard
//       navigate("/dashboard");

//     } catch (error) {
//       setError("Unable to connect to server. Please try again.");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">

//       <form
//         onSubmit={handleSignin}
//         noValidate
//         className="bg-white p-8 rounded-2xl shadow-md w-96"
//       >

//         <h1 className="text-2xl font-bold mb-2">
//           Welcome Back!
//         </h1>

//         <p className="text-gray-500 mb-6">
//           Sign in to access your Second Brainly.
//         </p>

//         <input
//           type="email"
//           placeholder="Email"
//           autoComplete="email"
//           value={email}
//           onChange={(e) => {
//             setEmail(e.target.value);
//             setError("");
//             setFieldErrors((current) => ({ ...current, email: undefined }));
//           }}
//           className="w-full border p-3 rounded-lg mb-4"
//           aria-invalid={Boolean(fieldErrors.email)}
//           aria-describedby={fieldErrors.email ? "signin-email-error" : undefined}
//         />
//         {fieldErrors.email && (
//           <p id="signin-email-error" className="text-red-500 text-sm -mt-2 mb-4">
//             {fieldErrors.email}
//           </p>
//         )}

//         <div className="relative mb-4">
//           <input
//             type={passwordVisible ? "text" : "password"}
//             placeholder="Password"
//             autoComplete="current-password"
//             value={password}
//             onChange={(e) => {
//               setPassword(e.target.value);
//               setError("");
//               setFieldErrors((current) => ({ ...current, password: undefined }));
//             }}
//             className="w-full border p-3 pr-12 rounded-lg"
//             aria-invalid={Boolean(fieldErrors.password)}
//             aria-describedby={fieldErrors.password ? "signin-password-error" : undefined}
//           />
//           <button
//             type="button"
//             onClick={() => setPasswordVisible((visible) => !visible)}
//             aria-label={passwordVisible ? "Hide password" : "Show password"}
//             aria-pressed={passwordVisible}
//             className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-violet-700"
//           >
//             <EyeIcon visible={passwordVisible} />
//           </button>
//         </div>
//         {fieldErrors.password && (
//           <p id="signin-password-error" className="text-red-500 text-sm -mt-2 mb-4">
//             {fieldErrors.password}
//           </p>
//         )}

//         <div className="flex justify-end mb-4">
//           <Link
//             to="/forgot-password"
//             className="text-sm text-violet-600 font-semibold hover:underline"
//           >
//             Forgot Password?
//           </Link>
//         </div>

//         {error && (
//           <p role="alert" className="text-red-500 text-sm mb-4">
//             {error}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700 disabled:opacity-50"
//         >
//           {loading ? "Signing in..." : "Sign In"}
//         </button>

//         <p className="text-sm text-center mt-5">
//           Don't have an account?{" "}
//           <Link
//             to="/signup"
//             className="text-violet-600 font-semibold"
//           >
//             Sign up
//           </Link>
//         </p>

//       </form>
//     </div>
//   );
// }

// export default SignIn;


function SignIn() {

  // Step 1: Store the email entered by the user
  const [email, setEmail] = useState("");

  // Step 2: Store the password entered by the user
  const [password, setPassword] = useState("");

  // Step 3: Track whether the password should be visible
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Step 4: Store individual email and password validation errors
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Step 5: Store general error messages
  const [error, setError] = useState("");

  // Step 6: Track whether the sign-in request is running
  const [loading, setLoading] = useState(false);


  // Step 7: Get the navigation function from React Router
  const navigate = useNavigate();


  // Step 8: Handle the sign-in form submission
  async function handleSignin(e: React.FormEvent<HTMLFormElement>) {

    // Prevent the browser from refreshing the page
    e.preventDefault();

    // Clear any previous general error
    setError("");


    // Step 9: Validate the email and password using authSchema
    const validation = authSchema.safeParse({
      email: email,
      password: password
    });


    // Step 10: Check whether validation failed
    if (!validation.success) {

      // Find and store the email and password validation errors
      setFieldErrors({

        // Find the validation error related to email
        email: validation.error.issues.find(
          (issue) => issue.path[0] === "email"
        )?.message,

        // Find the validation error related to password
        password: validation.error.issues.find(
          (issue) => issue.path[0] === "password"
        )?.message

      });

      // Stop the function because validation failed
      return;
    }


    // Step 11: Clear previous field errors
    setFieldErrors({});

    // Start the loading state
    setLoading(true);


    try {

      // Step 12: Send the sign-in request to the backend
      const response = await fetch(`${API_V1_URL}/signin`, {

        // Tell the backend that this is a POST request
        method: "POST",

        // Tell the backend that we are sending JSON data
        headers: {
          "Content-Type": "application/json"
        },

        // Send email and password to the backend
        body: JSON.stringify({
          email: email,
          password: password
        })
      });


      // Step 13: Convert the backend response into JavaScript data
      const data = await response.json();


      // Step 14: Check whether the backend request failed
      if (!response.ok) {

        // Get the general error and individual field errors
        const apiError = getAuthApiError(data);

        // Store email and password errors returned by the backend
        setFieldErrors(apiError.fieldErrors);

        // Display the general error message
        setError(
          apiError.message || "Unable to sign in. Please try again."
        );

        // Stop the function because sign-in failed
        return;
      }


      // Step 15: Save the JWT token in the browser's localStorage
      localStorage.setItem("token", data.token);


      // Step 16: Navigate the user to the dashboard
      navigate("/dashboard");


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


  // Step 19: Display the Sign In page
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <form
        onSubmit={handleSignin}
        noValidate
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >

        {/* Form heading */}
        <h1 className="text-2xl font-bold mb-2">
          Welcome Back!
        </h1>

        <p className="text-gray-500 mb-6">
          Sign in to access your Second Brainly.
        </p>


        {/* Email input */}
        <input
          type="email"
          placeholder="Email"
          autoComplete="email"
          value={email}
          onChange={(e) => {

            // Update the email state
            setEmail(e.target.value);

            // Clear the previous general error
            setError("");

            // Clear only the email field error
            setFieldErrors((current) => ({
              ...current,
              email: undefined
            }));
          }}
          className="w-full border p-3 rounded-lg mb-4"

          // Tell the browser whether this field has an error
          aria-invalid={Boolean(fieldErrors.email)}

          // Connect the input to its error message
          aria-describedby={
            fieldErrors.email ? "signin-email-error" : undefined
          }
        />


        {/* Display email validation error if one exists */}
        {fieldErrors.email && (
          <p
            id="signin-email-error"
            className="text-red-500 text-sm -mt-2 mb-4"
          >
            {fieldErrors.email}
          </p>
        )}


        {/* Password input and visibility button */}
        <div className="relative mb-4">

          <input
            // Show text or hide it depending on passwordVisible
            type={passwordVisible ? "text" : "password"}

            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {

              // Update the password state
              setPassword(e.target.value);

              // Clear the previous general error
              setError("");

              // Clear only the password field error
              setFieldErrors((current) => ({
                ...current,
                password: undefined
              }));
            }}
            className="w-full border p-3 pr-12 rounded-lg"

            // Tell the browser whether this field has an error
            aria-invalid={Boolean(fieldErrors.password)}

            // Connect the input to its error message
            aria-describedby={
              fieldErrors.password
                ? "signin-password-error"
                : undefined
            }
          />


          {/* Button to show or hide the password */}
          <button
            type="button"

            // Change password visibility when clicked
            onClick={() => {
              setPasswordVisible((visible) => !visible);
            }}

            // Provide an accessible label
            aria-label={
              passwordVisible ? "Hide password" : "Show password"
            }

            aria-pressed={passwordVisible}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-violet-700"
          >
            <EyeIcon visible={passwordVisible} />
          </button>

        </div>


        {/* Display password validation error if one exists */}
        {fieldErrors.password && (
          <p
            id="signin-password-error"
            className="text-red-500 text-sm -mt-2 mb-4"
          >
            {fieldErrors.password}
          </p>
        )}


        {/* Forgot password link */}
        <div className="flex justify-end mb-4">
          <Link
            to="/forgot-password"
            className="text-sm text-violet-600 font-semibold hover:underline"
          >
            Forgot Password?
          </Link>
        </div>


        {/* Display general error if one exists */}
        {error && (
          <p role="alert" className="text-red-500 text-sm mb-4">
            {error}
          </p>
        )}


        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700 disabled:opacity-50"
        >

          {/* Change button text while sign-in request is running */}
          {loading ? "Signing in..." : "Sign In"}

        </button>


        {/* Link to the Sign Up page */}
        <p className="text-sm text-center mt-5">
          Don't have an account?{" "}

          <Link
            to="/signup"
            className="text-violet-600 font-semibold"
          >
            Sign up
          </Link>
        </p>

      </form>

    </div>
  );
}


// Export the component so other files can import it
export default SignIn;

