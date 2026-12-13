import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { API_V1_URL } from "../lib/api";
import { getAuthApiError, signupSchema } from "../lib/authSchema";
import EyeIcon from "../components/ui/Eye";

// function SignUp() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     const validation = signupSchema.safeParse({ email, password });
//     if (!validation.success) {
//       setFieldErrors({
//         email: validation.error.issues.find((issue) => issue.path[0] === "email")?.message,
//         password: validation.error.issues.find((issue) => issue.path[0] === "password")?.message
//       });
//       return;
//     }

//     setFieldErrors({});
//     const { email: normalizedEmail, password: validatedPassword } = validation.data;

//     try {
//       const response = await fetch(
//         `${API_V1_URL}/signup`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify({
//               email: normalizedEmail,
//               password: validatedPassword
//           })
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         const apiError = getAuthApiError(data);
//         setFieldErrors(apiError.fieldErrors);
//         setError(
//           Object.keys(apiError.fieldErrors).length > 0
//             ? ""
//             : apiError.message || "Unable to create your account. Please try again."
//         );
//         return;
//       }

//       alert("Account created successfully!");
//       navigate("/signin");

//     } catch (error) {
//       console.error(error);
//       setError("Unable to connect to server. Please try again.");
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">

//       <form
//         onSubmit={handleSignup}
//         noValidate
//         className="bg-white p-8 rounded-2xl shadow-md w-96"
//       >

//         <h1 className="text-2xl font-bold mb-2">
//           Create your account
//         </h1>

//         <p className="text-gray-500 mb-6">
//           Start building your Second Brainly.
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
//           aria-describedby={fieldErrors.email ? "signup-email-error" : undefined}
//         />
//         {fieldErrors.email && (
//           <p id="signup-email-error" className="text-red-500 text-sm -mt-2 mb-4">
//             {fieldErrors.email}
//           </p>
//         )}

//         <div className="relative mb-5">
//           <input
//             type={passwordVisible ? "text" : "password"}
//             placeholder="Password"
//             autoComplete="new-password"
//             value={password}
//             onChange={(e) => {
//               setPassword(e.target.value);
//               setError("");
//               setFieldErrors((current) => ({ ...current, password: undefined }));
//             }}
//             className="w-full border p-3 pr-12 rounded-lg"
//             aria-invalid={Boolean(fieldErrors.password)}
//             aria-describedby={fieldErrors.password ? "signup-password-error" : undefined}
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
//           <p id="signup-password-error" className="text-red-500 text-sm -mt-3 mb-4">
//             {fieldErrors.password}
//           </p>
//         )}
//         {error && (
//           <p role="alert" className="text-red-500 text-sm mb-4">
//             {error}
//           </p>
//         )}

//         <button
//           type="submit"
//           className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700"
//         >
//           Create Account
//         </button>

//         <p className="text-sm text-center mt-5">
//           Already have an account?{" "}
//           <Link to="/signin" className="text-violet-600 font-semibold">
//             Sign in
//           </Link>
//         </p>

//       </form>
//     </div>
//   );
// }

// export default SignUp;


function SignUp() {

  // Step 1: Store the email entered by the user
  const [email, setEmail] = useState("");

  // Step 2: Store the password entered by the user
  const [password, setPassword] = useState("");

  // Step 3: Track whether the password should be visible
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Step 4: Store validation errors for individual fields
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Step 5: Store general error messages
  const [error, setError] = useState("");

  // Step 6: Get the navigation function from React Router
  const navigate = useNavigate();

  // Step 7: Handle the Sign Up form submission
  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {

    // Prevent the browser from reloading the page
    e.preventDefault();

    // Clear any previous general error
    setError("");

    // Step 8: Validate the email and password using Zod
    const validation = signupSchema.safeParse({
      email: email,
      password: password
    });

    // Step 9: Check whether validation failed
    if (!validation.success) {

      // Find and store the email and password validation errors
      setFieldErrors({
        email: validation.error.issues.find(
          (issue) => issue.path[0] === "email"
        )?.message,

        password: validation.error.issues.find(
          (issue) => issue.path[0] === "password"
        )?.message
      });

      // Stop the function because validation failed
      return;
    }

    // Step 10: Clear previous field errors
    setFieldErrors({});

    // Step 11: Extract the validated and normalized values
    const {
      email: normalizedEmail,
      password: validatedPassword
    } = validation.data;

    // Step 12: Send the signup request to the backend
    try {

      const response = await fetch(`${API_V1_URL}/signup`, {

        // Tell the backend that we are sending data using POST
        method: "POST",

        // Tell the backend that the request body contains JSON
        headers: {
          "Content-Type": "application/json"
        },

        // Convert the email and password into JSON
        body: JSON.stringify({
          email: normalizedEmail,
          password: validatedPassword
        })
      });

      // Step 13: Convert the backend response into JavaScript data
      const data = await response.json();

      // Step 14: Check whether the backend returned an error
      if (!response.ok) {

        // Extract useful error information from the backend response
        const apiError = getAuthApiError(data);

        // Store any email or password specific errors
        setFieldErrors(apiError.fieldErrors);

        // Display a general error only when there are no field errors
        setError(
          Object.keys(apiError.fieldErrors).length > 0
            ? ""
            : apiError.message || "Unable to create your account. Please try again."
        );

        // Stop the function because signup failed
        return;
      }

      // Step 15: Show a success message
      alert("Account created successfully!");

      // Step 16: Navigate the user to the Sign In page
      navigate("/signin");

    } catch (error) {

      // Step 17: Handle unexpected errors, such as connection failures
      console.error(error);

      // Display a connection error message
      setError("Unable to connect to server. Please try again.");
    }
  }

  // Step 18: Display the Sign Up page
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      {/* Sign Up form */}
      <form
        onSubmit={handleSignup}
        noValidate
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >

        {/* Page heading */}
        <h1 className="text-2xl font-bold mb-2">
          Create your account
        </h1>

        {/* Page description */}
        <p className="text-gray-500 mb-6">
          Start building your Second Brainly.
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
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={
            fieldErrors.email
              ? "signup-email-error"
              : undefined
          }
        />

        {/* Display email validation error */}
        {fieldErrors.email && (
          <p
            id="signup-email-error"
            className="text-red-500 text-sm -mt-2 mb-4"
          >
            {fieldErrors.email}
          </p>
        )}

        {/* Password input and visibility button */}
        <div className="relative mb-5">

          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="Password"
            autoComplete="new-password"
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
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={
              fieldErrors.password
                ? "signup-password-error"
                : undefined
            }
          />

          {/* Show or hide password button */}
          <button
            type="button"
            onClick={() => {
              setPasswordVisible((visible) => !visible);
            }}
            aria-label={
              passwordVisible
                ? "Hide password"
                : "Show password"
            }
            aria-pressed={passwordVisible}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-violet-700"
          >
            <EyeIcon visible={passwordVisible} />
          </button>

        </div>

        {/* Display password validation error */}
        {fieldErrors.password && (
          <p
            id="signup-password-error"
            className="text-red-500 text-sm -mt-3 mb-4"
          >
            {fieldErrors.password}
          </p>
        )}

        {/* Display general error message */}
        {error && (
          <p role="alert" className="text-red-500 text-sm mb-4">
            {error}
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700"
        >
          Create Account
        </button>

        {/* Link for existing users */}
        <p className="text-sm text-center mt-5">
          Already have an account?{" "}

          <Link
            to="/signin"
            className="text-violet-600 font-semibold"
          >
            Sign in
          </Link>
        </p>

      </form>
    </div>
  );
}

// Make the SignUp component available to other files
export default SignUp;
