import { useEffect, useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";


function Login() {

  // =====================================================
  // STATES
  // =====================================================

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();


  // =====================================================
  // AUTO REDIRECT IF LOGGED IN
  // =====================================================

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    const savedRole =
      localStorage.getItem("role");

    if (token && savedRole) {

      redirectByRole(savedRole);

    }

  }, []);


  // =====================================================
  // REDIRECT BY ROLE
  // =====================================================

  const redirectByRole = (userRole) => {

    const roleLower =
      userRole?.toLowerCase();

    if (roleLower === "farmer") {

      navigate("/farmer");

    }

    else if (roleLower === "processor") {

      navigate("/processor");

    }

    else if (roleLower === "transport") {

      navigate("/transport");

    }

    else if (roleLower === "retailer") {

      navigate("/retailer");

    }

    else {

      navigate("/dashboard");

    }

  };


  // =====================================================
  // HANDLE LOGIN
  // =====================================================

  const handleLogin = async () => {

    setErrorMessage("");


    // ===================================================
    // VALIDATION
    // ===================================================

    if (
      !username.trim() ||
      !password.trim()
    ) {

      setErrorMessage(
        "Please fill all fields"
      );

      return;

    }


    try {

      setLoading(true);


      // =================================================
      // LOGIN API
      // =================================================

      const response = await fetch(
        "https://trace-backend-gsgw.onrender.com/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            username: username.trim(),

            password: password.trim()

          }),

        }
      );


      const data =
        await response.json();


      // =================================================
      // API ERROR
      // =================================================

      if (data.error) {

        setErrorMessage(data.error);

        return;

      }


      // =================================================
      // SAVE LOGIN DATA
      // =================================================

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "role",
        data.role.toLowerCase()
      );

      localStorage.setItem(
        "user",
        JSON.stringify({

          username: data.username,

          role: data.role.toLowerCase()

        })
      );


      // =================================================
      // REDIRECT
      // =================================================

      redirectByRole(data.role);

    }

    catch (error) {

      console.log(error);

      setErrorMessage(
        "Server connection failed"
      );

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================================
  // ENTER KEY SUPPORT
  // =====================================================

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      handleLogin();

    }

  };


  return (

    <div className="
      min-h-screen
      bg-gray-100
      flex
      items-center
      justify-center
      px-6
      py-10
    ">

      {/* ================================================= */}
      {/* LOGIN CARD */}
      {/* ================================================= */}

      <div className="
        w-full
        max-w-md
        bg-white
        rounded-3xl
        shadow-lg
        border
        border-gray-200
        p-8
      ">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="text-center mb-8">

          <h1 className="
            text-4xl
            font-bold
            text-green-600
            mb-3
          ">

            Smart Traceability

          </h1>

          <p className="
            text-gray-500
            text-lg
          ">

            Login to continue

          </p>

        </div>


        {/* ================================================= */}
        {/* ERROR */}
        {/* ================================================= */}

        {
          errorMessage && (

            <div className="
              bg-red-100
              border
              border-red-300
              text-red-600
              text-center
              p-4
              rounded-2xl
              mb-5
              font-medium
            ">

              {errorMessage}

            </div>

          )
        }


        {/* ================================================= */}
        {/* USERNAME */}
        {/* ================================================= */}

        <div className="mb-5">

          <label className="
            block
            mb-2
            text-sm
            font-semibold
            text-gray-700
          ">

            Username

          </label>

          <input
            type="text"

            placeholder="Enter username"

            value={username}

            onChange={(e) =>
              setUsername(e.target.value)
            }

            onKeyDown={handleKeyDown}

            className="
              w-full
              border
              border-gray-300
              rounded-xl
              p-3
              outline-none
              focus:border-green-500
            "
          />

        </div>


        {/* ================================================= */}
        {/* PASSWORD */}
        {/* ================================================= */}

        <div className="mb-7">

          <label className="
            block
            mb-2
            text-sm
            font-semibold
            text-gray-700
          ">

            Password

          </label>

          <input
            type="password"

            placeholder="Enter password"

            value={password}

            onChange={(e) =>
              setPassword(e.target.value)
            }

            onKeyDown={handleKeyDown}

            className="
              w-full
              border
              border-gray-300
              rounded-xl
              p-3
              outline-none
              focus:border-green-500
            "
          />

        </div>


        {/* ================================================= */}
        {/* LOGIN BUTTON */}
        {/* ================================================= */}

        <button
          onClick={handleLogin}

          disabled={loading}

          className="
            w-full
            bg-green-500
            hover:bg-green-600
            text-white
            py-3
            rounded-xl
            text-lg
            font-bold
            transition
            duration-300
            disabled:opacity-50
          "
        >

          {
            loading
              ? "Logging In..."
              : "Login"
          }

        </button>


        {/* ================================================= */}
        {/* BACK TO HOME */}
        {/* ================================================= */}

        <button
          onClick={() =>
            navigate("/")
          }

          className="
            w-full
            mt-4
            bg-gray-200
            hover:bg-gray-300
            text-gray-800
            py-3
            rounded-xl
            text-base
            font-semibold
            transition
          "
        >

          Back To Home

        </button>


        {/* ================================================= */}
        {/* REGISTER */}
        {/* ================================================= */}

        <div className="
          text-center
          mt-8
          text-gray-600
        ">

          Don't have an account?

          <Link
            to="/register"

            className="
              ml-2
              text-green-600
              font-bold
              hover:underline
            "
          >

            Register

          </Link>

        </div>

      </div>

    </div>

  );

}

export default Login;