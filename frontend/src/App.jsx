import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import {
  useEffect,
  useState
} from "react";


// =====================================================
// IMPORT PAGES
// =====================================================

import Home from "./pages/Home";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Farmer from "./pages/Farmer";

import Processor from "./pages/Processor";

import Transport from "./pages/Transport";

import Retailer from "./pages/Retailer";

import Consumer from "./pages/Consumer";

import ScanPage from "./pages/ScanPage";


// =====================================================
// PROTECTED ROUTE
// =====================================================

function ProtectedRoute({

  children,
  allowedRole

}) {

  const token =
    localStorage.getItem("token");

  const role =
    localStorage.getItem("role");


  // ===================================================
  // NOT LOGGED IN
  // ===================================================

  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  // ===================================================
  // ROLE CHECK
  // ===================================================

  if (

    allowedRole &&

    role?.toLowerCase() !==
    allowedRole.toLowerCase()

  ) {

    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );

  }


  return children;

}


// =====================================================
// APP
// =====================================================

function App() {

  const [checkingAuth, setCheckingAuth] =
    useState(true);

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);


  // ===================================================
  // CHECK AUTH
  // ===================================================

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    if (token) {

      setIsLoggedIn(true);

    }

    setCheckingAuth(false);

  }, []);


  // ===================================================
  // LOADING
  // ===================================================

  if (checkingAuth) {

    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gray-100
      ">

        <h1 className="
          text-3xl
          font-bold
          text-gray-700
        ">

          Loading...

        </h1>

      </div>

    );

  }


  return (

    <BrowserRouter>

      <Routes>


        {/* ========================================= */}
        {/* HOME */}
        {/* ========================================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* ========================================= */}
        {/* LOGIN */}
        {/* ========================================= */}

        <Route
          path="/login"
          element={

            isLoggedIn

              ? (
                  <Navigate
                    to="/dashboard"
                    replace
                  />
                )

              : <Login />

          }
        />


        {/* ========================================= */}
        {/* REGISTER */}
        {/* ========================================= */}

        <Route
          path="/register"
          element={<Register />}
        />


        {/* ========================================= */}
        {/* DASHBOARD */}
        {/* ========================================= */}

        <Route
          path="/dashboard"
          element={

            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>

          }
        />


        {/* ========================================= */}
        {/* FARMER */}
        {/* ========================================= */}

        <Route
          path="/farmer"
          element={

            <ProtectedRoute
              allowedRole="farmer"
            >

              <Farmer />

            </ProtectedRoute>

          }
        />


        {/* ========================================= */}
        {/* PROCESSOR */}
        {/* ========================================= */}

        <Route
          path="/processor"
          element={

            <ProtectedRoute
              allowedRole="processor"
            >

              <Processor />

            </ProtectedRoute>

          }
        />


        {/* ========================================= */}
        {/* TRANSPORT */}
        {/* ========================================= */}

        <Route
          path="/transport"
          element={

            <ProtectedRoute
              allowedRole="transport"
            >

              <Transport />

            </ProtectedRoute>

          }
        />


        {/* ========================================= */}
        {/* RETAILER */}
        {/* ========================================= */}

        <Route
          path="/retailer"
          element={

            <ProtectedRoute
              allowedRole="retailer"
            >

              <Retailer />

            </ProtectedRoute>

          }
        />


        {/* ========================================= */}
        {/* CONSUMER TRACKING */}
        {/* ========================================= */}

        <Route
          path="/consumer/:batchNumber"
          element={<Consumer />}
        />


        {/* ========================================= */}
        {/* QR SCANNER */}
        {/* ========================================= */}

        <Route
          path="/scan"
          element={<ScanPage />}
        />


        {/* ========================================= */}
        {/* INVALID ROUTE */}
        {/* ========================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;