
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_V1_URL } from "../lib/api";
import OtpInput from "../components/ui/OtpInput";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [step, setStep] = useState(1);
//   const [resendCooldown, setResendCooldown] = useState(0);
//   const [resendLoading, setResendLoading] = useState(false);

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {
//     if (resendCooldown <= 0) return;

//     const timer = setTimeout(() => {
//       setResendCooldown((prev) => prev - 1);
//     }, 1000);

//     return () => clearTimeout(timer);
//   }, [resendCooldown]);

//   // Step 1: Send OTP
//   async function handleSendOTP(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     if (!email.trim()) {
//       setError("Please enter your email");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(`${API_V1_URL}/forgot-password`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email }),
//       });

//       const data = await response.json();

//       if (response.status === 429) {
//         setError(data.message || "Too many requests. Please try again later.");
//         return;
//       }

//       if (!response.ok) {
//         setError(data.message || "Something went wrong");
//         return;
//       }

//       // Move to OTP step
//       setStep(2);
//       setResendCooldown(30);
//     } catch (error) {
//       setError("Unable to connect to server. Please try again.");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function handleResendOTP() {
//     setError("");
//     setResendLoading(true);

//     try {
//       const response = await fetch(`${API_V1_URL}/forgot-password`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "Unable to resend OTP");
//         return;
//       }

//       setResendCooldown(30);
//     } catch (error) {
//       setError("Unable to connect to server. Please try again.");
//       console.error(error);
//     } finally {
//       setResendLoading(false);
//     }
//   }

//   // Step 2: Verify OTP
//   async function handleVerifyOTP(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     if (!/^\d{6}$/.test(otp)) {
//       setError("Please enter a valid 6-digit OTP");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(`${API_V1_URL}/verify-reset-otp`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email,
//           otp
//         })
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "Invalid OTP");
//         return;
//       }

//       // Move to reset password page
//       navigate("/reset-password", {
//         state: {
//           email,
//           resetToken: data.resetToken
//         }
//       });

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
//         onSubmit={step === 1 ? handleSendOTP : handleVerifyOTP}
//         noValidate
//         className="bg-white p-8 rounded-2xl shadow-md w-96"
//       >

//         <h1 className="text-2xl font-bold mb-2">
//           {step === 1 ? "Forgot Password?" : "Verify OTP"}
//         </h1>

//         <p className="text-gray-500 mb-6">
//           {step === 1
//             ? "Enter your registered email address. We'll send you an OTP."
//             : `Enter the 6-digit OTP sent to ${email}`}
//         </p>

//         {step === 1 ? (
//           <input
//             type="email"
//             placeholder="Email"
//             autoComplete="email"
//             value={email}
//             onChange={(e) => {
//               setEmail(e.target.value);
//               setError("");
//             }}
//             className="w-full border p-3 rounded-lg mb-4"
//           />
//         ) : (
//           <>
//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={6}
//               placeholder="Enter 6-digit OTP"
//               value={otp}
//               onChange={(e) => {
//                 setOtp(e.target.value.replace(/\D/g, ""));
//                 setError("");
//               }}
//               className="w-full border p-3 rounded-lg mb-4"
//             />
//             <button
//               type="button"
//               onClick={handleResendOTP}
//               disabled={resendCooldown > 0 || resendLoading}
//               className="w-full text-sm text-violet-600 font-semibold mb-4 disabled:text-gray-400 disabled:cursor-not-allowed"
//             >
//               {resendLoading
//                 ? "Sending OTP..."
//                 : resendCooldown > 0
//                   ? `Resend OTP in ${resendCooldown}s`
//                   : "Resend OTP"}
//             </button>
//           </>
//         )}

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
//           {loading
//             ? step === 1 ? "Sending OTP..." : "Verifying..."
//             : step === 1 ? "Send OTP" : "Verify OTP"}
//         </button>

//         <p className="text-sm text-center mt-5">
//           Remember your password?{" "}
//           <Link
//             to="/signin"
//             className="text-violet-600 font-semibold"
//           >
//             Sign in
//           </Link>
//         </p>

//       </form>
//     </div>
//   );
// }

// export default ForgotPassword;


function ForgotPassword() {
  // Store email, OTP and current step
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);

  // Store resend OTP timer and loading states
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendLoading, setResendLoading] = useState(false);

  // Store error and loading information
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Countdown timer for Resend OTP
  useEffect(() => {
    if (resendCooldown <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setResendCooldown(resendCooldown - 1);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [resendCooldown]);


  // STEP 1: Send OTP to user's email
  async function handleSendOTP(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Check whether email is empty
    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_V1_URL}/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      // Check if too many OTP requests were made
      if (response.status === 429) {
        setError(data.message || "Too many requests. Please try again later.");
        return;
      }

      // Check if request failed
      if (!response.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      // Move to OTP verification step
      setStep(2);
      setResendCooldown(30);

    } catch (error) {
      setError("Unable to connect to server. Please try again.");
      console.error(error);

    } finally {
      setLoading(false);
    }
  }


  // Resend OTP to the same email
  async function handleResendOTP() {
    setError("");
    setResendLoading(true);

    try {
      const response = await fetch(`${API_V1_URL}/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      // Check if request failed
      if (!response.ok) {
        setError(data.message || "Unable to resend OTP");
        return;
      }

      // Start the 30-second countdown again
      setResendCooldown(30);

    } catch (error) {
      setError("Unable to connect to server. Please try again.");
      console.error(error);

    } finally {
      setResendLoading(false);
    }
  }


  // STEP 2: Verify OTP entered by user
  async function handleVerifyOTP(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Check whether OTP contains exactly 6 digits
    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_V1_URL}/verify-reset-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          otp
        })
      });

      const data = await response.json();

      // Check if OTP verification failed
      if (!response.ok) {
        const message =
          typeof data.message === "string" ? data.message : "Invalid OTP";
        if (message.toLowerCase().includes("expired")) {
          setOtp("");
        }
        setError(message);
        return;
      }

      // Go to reset password page
      navigate("/reset-password", {
        state: {
          email,
          resetToken: data.resetToken
        }
      });

    } catch (error) {
      setError("Unable to connect to server. Please try again.");
      console.error(error);

    } finally {
      setLoading(false);
    }
  }


  // UI starts here
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <form
        onSubmit={step === 1 ? handleSendOTP : handleVerifyOTP}
        noValidate
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >

        <h1 className="text-2xl font-bold mb-2">
          {step === 1 ? "Forgot Password?" : "Verify OTP"}
        </h1>

        <p className="text-gray-500 mb-6">
          {step === 1
            ? "Enter your registered email address. We'll send you an OTP."
            : `Enter the 6-digit OTP sent to ${email}`}
        </p>

        {/* Show email input in step 1 */}
        {step === 1 ? (
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            className="w-full border p-3 rounded-lg mb-4"
          />
        ) : (
          <>
            {/* Show OTP input in step 2 */}
            <OtpInput
              value={otp}
              onChange={(value) => {
                setOtp(value);
                setError("");
              }}
              disabled={loading}
            />

            {/* Resend OTP button */}
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={resendCooldown > 0 || resendLoading}
              className="w-full text-sm text-violet-600 font-semibold mb-4 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              {resendLoading
                ? "Sending OTP..."
                : resendCooldown > 0
                  ? `Resend OTP in ${resendCooldown}s`
                  : "Resend OTP"}
            </button>
          </>
        )}

        {/* Show error message if there is an error */}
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
          {loading
            ? step === 1 ? "Sending OTP..." : "Verifying..."
            : step === 1 ? "Send OTP" : "Verify OTP"}
        </button>

        {/* Sign in link */}
        <p className="text-sm text-center mt-5">
          Remember your password?{" "}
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

export default ForgotPassword;

