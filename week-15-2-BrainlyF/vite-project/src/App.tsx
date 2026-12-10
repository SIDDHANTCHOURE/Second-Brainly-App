import { useEffect, useState, type ReactNode } from "react";
import ForgotPassword from "./Pages/ForgotPassword";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";
import ResetPassword from "./Pages/ResetPassword";
import Dashboard from "./Pages/Dashboard";
import PublicBrain from "./Pages/PublicBrain";

// function getTokenExpiry(): number | null {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     return null;
//   }

//   try {
//     const parts = token.split(".");
//     if (parts.length !== 3 || !parts[1]) {
//       throw new Error("Invalid token format");
//     }

//     const encodedPayload = parts[1].replace(/-/g, "+").replace(/_/g, "/");
//     const payload: unknown = JSON.parse(
//       atob(encodedPayload.padEnd(Math.ceil(encodedPayload.length / 4) * 4, "="))
//     );

//     if (
//       typeof payload !== "object" ||
//       payload === null ||
//       !("exp" in payload) ||
//       typeof payload.exp !== "number" ||
//       payload.exp * 1000 <= Date.now()
//     ) {
//       localStorage.removeItem("token");
//       return null;
//     }

//     return payload.exp * 1000;
//   } catch {
//     localStorage.removeItem("token");
//     return null;
//   }
// }

// function ProtectedRoute({ children }: { children: ReactNode }) {
//   const [tokenExpiry, setTokenExpiry] = useState(getTokenExpiry);

//   useEffect(() => {
//     if (tokenExpiry === null) {
//       return;
//     }

//     const timeoutId = window.setTimeout(() => {
//       localStorage.removeItem("token");
//       setTokenExpiry(null);
//     }, Math.max(tokenExpiry - Date.now(), 0));

//     return () => window.clearTimeout(timeoutId);
//   }, [tokenExpiry]);

//   if (tokenExpiry === null) {
//     return <Navigate to="/signin" replace />;
//   }

//   return children;
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         <Route
//           path="/"
//           element={<Navigate to="/signup" />}
//         />

//         <Route
//           path="/signup"
//           element={<SignUp />}
//         />

//         <Route
//           path="/signin"
//           element={<SignIn />}
//         />
//         <Route
//           path="/forgot-password"
//           element={<ForgotPassword />}
//         />
//         <Route
//           path="/reset-password"
//           element={<ResetPassword />}
//         />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/brain/:shareLink"
//           element={<PublicBrain />}
//         />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


function getTokenExpiry(): number | null {
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const tokenParts = token.split(".");

    if (tokenParts.length !== 3 || !tokenParts[1]) {
      throw new Error("Invalid token");
    }

    let encodedPayload = tokenParts[1];

    encodedPayload = encodedPayload.replace(/-/g, "+");
    encodedPayload = encodedPayload.replace(/_/g, "/");

    const padding = "=".repeat(
      (4 - (encodedPayload.length % 4)) % 4
    );

    const decodedPayload = atob(encodedPayload + padding);

    const payload: unknown = JSON.parse(decodedPayload);

    if (
      typeof payload !== "object" ||
      payload === null ||
      !("exp" in payload) ||
      typeof payload.exp !== "number"
    ) {
      throw new Error("Invalid token payload");
    }

    const expiryTime = payload.exp * 1000;

    if (expiryTime <= Date.now()) {
      return null;
    }

    return expiryTime;

  } catch {
    localStorage.removeItem("token");
    return null;
  }
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const [tokenExpiry, setTokenExpiry] = useState(getTokenExpiry);

  useEffect(() => {
    if (tokenExpiry === null) {
      return;
    }

    const remainingTime = tokenExpiry - Date.now();

    const timeoutId = window.setTimeout(() => {
      localStorage.removeItem("token");
      setTokenExpiry(null);
    }, Math.max(remainingTime, 0));

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [tokenExpiry]);

  if (tokenExpiry === null) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" replace />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/brain/:shareLink" element={<PublicBrain />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
