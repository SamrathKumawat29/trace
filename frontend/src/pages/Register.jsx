import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";


function Register() {

  // =====================================================
  // STATES
  // =====================================================

  const [role, setRole] =
    useState("");

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const navigate = useNavigate();


  // =====================================================
  // HANDLE REGISTER
  // =====================================================

  const handleRegister = async () => {

    setErrorMessage("");

    setSuccessMessage("");


    // ===================================================
    // VALIDATION
    // ===================================================

    if (
      !role ||
      !username.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {

      setErrorMessage(
        "Please fill all fields"
      );

      return;

    }


    if (
      username.trim().length < 3
    ) {

      setErrorMessage(
        "Username must be at least 3 characters"
      );

      return;

    }


    if (
      password.length < 6
    ) {

      setErrorMessage(
        "Password must be at least 6 characters"
      );

      return;

    }


    if (
      password !== confirmPassword
    ) {

      setErrorMessage(
        "Passwords do not match"
      );

      return;

    }


    try {

      setLoading(true);


      // =================================================
      // REGISTER API
      // =================================================

      const response = await fetch(
        "https://trace-backend-gsgw.onrender.com/register",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            role:
              role.toLowerCase(),

            username:
              username.trim(),

            password:
              password.trim(),

          }),

        }
      );


      const data =
        await response.json();


      // =================================================
      // API ERROR
      // =================================================

      if (data.error) {

        setErrorMessage(
          data.error
        );

        return;

      }


      // =================================================
      // SUCCESS
      // =================================================

      setSuccessMessage(
        "Account created successfully"
      );


      // =================================================
      // CLEAR FORM
      // =================================================

      setRole("");

      setUsername("");

      setPassword("");

      setConfirmPassword("");


      // =================================================
      // REDIRECT
      // =================================================

      setTimeout(() => {

        navigate("/");

      }, 1500);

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

      handleRegister();

    }

  };


  // =====================================================
  // ROLE CARD
  // =====================================================

  const RoleCard = ({
    value,
    icon,
    title
  }) => (

    <button
      type="button"

      onClick={() =>
        setRole(value)
      }

      className={`
        border
        rounded-2xl
        p-5
        transition
        text-center
        font-semibold

        ${
          role === value

            ? "border-green-500 bg-green-100 text-green-700"

            : "border-gray-300 bg-white text-gray-700 hover:border-green-400"
        }
      `}
    >

      <div className="
        text-4xl
        mb-3
      ">
        {icon}
      </div>

      <div className="text-lg">
        {title}
      </div>

    </button>

  );


  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-gray-100
      to-green-100
      flex
      items-center
      justify-center
      px-6
      py-10
    ">

      {/* ================================================= */}
      {/* MAIN CARD */}
      {/* ================================================= */}

      <div className="
        w-full
        max-w-2xl
        bg-white
        rounded-3xl
        shadow-2xl
        border
        border-gray-200
        p-8
      ">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="
          text-center
          mb-8
        ">

          <h1 className="
            text-4xl
            font-bold
            text-green-600
            mb-3
          ">

            Create Account

          </h1>

          <p className="
            text-gray-500
            text-lg
          ">

            Register your supply chain role

          </p>

        </div>


        {/* ================================================= */}
        {/* ERROR MESSAGE */}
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
        {/* SUCCESS MESSAGE */}
        {/* ================================================= */}

        {
          successMessage && (

            <div className="
              bg-green-100
              border
              border-green-300
              text-green-700
              text-center
              p-4
              rounded-2xl
              mb-5
              font-semibold
            ">

              {successMessage}

            </div>

          )
        }


        {/* ================================================= */}
        {/* ROLE SELECTION */}
        {/* ================================================= */}

        <div className="mb-8">

          <label className="
            block
            mb-4
            text-gray-700
            font-semibold
            text-lg
          ">

            Select Role

          </label>

          <div className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-4
          ">

            <RoleCard
              value="farmer"
              icon="🚜"
              title="Farmer"
            />

            <RoleCard
              value="processor"
              icon="🏭"
              title="Processor"
            />

            <RoleCard
              value="transport"
              icon="🚚"
              title="Transport"
            />

            <RoleCard
              value="retailer"
              icon="🛒"
              title="Retailer"
            />

          </div>

        </div>


        {/* ================================================= */}
        {/* USERNAME */}
        {/* ================================================= */}

        <div className="mb-5">

          <label className="
            block
            mb-2
            text-gray-700
            font-semibold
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
              rounded-2xl
              p-4
              text-lg
              outline-none
              focus:border-green-500
            "
          />

        </div>


        {/* ================================================= */}
        {/* PASSWORD */}
        {/* ================================================= */}

        <div className="mb-5">

          <label className="
            block
            mb-2
            text-gray-700
            font-semibold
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
              rounded-2xl
              p-4
              text-lg
              outline-none
              focus:border-green-500
            "
          />

        </div>


        {/* ================================================= */}
        {/* CONFIRM PASSWORD */}
        {/* ================================================= */}

        <div className="mb-7">

          <label className="
            block
            mb-2
            text-gray-700
            font-semibold
          ">

            Confirm Password

          </label>

          <input
            type="password"

            placeholder="Confirm password"

            value={confirmPassword}

            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }

            onKeyDown={handleKeyDown}

            className="
              w-full
              border
              border-gray-300
              rounded-2xl
              p-4
              text-lg
              outline-none
              focus:border-green-500
            "
          />

        </div>


        {/* ================================================= */}
        {/* REGISTER BUTTON */}
        {/* ================================================= */}

        <button
          onClick={handleRegister}

          disabled={loading}

          className="
            w-full
            bg-green-500
            hover:bg-green-600
            text-white
            py-4
            rounded-2xl
            text-xl
            font-bold
            transition
            duration-300
            disabled:opacity-50
          "
        >

          {
            loading

              ? "Creating Account..."

              : "Create Account"
          }

        </button>


        {/* ================================================= */}
        {/* LOGIN LINK */}
        {/* ================================================= */}

        <div className="
          text-center
          mt-8
          text-gray-600
        ">

          Already have an account?

          <Link
            to="/"

            className="
              ml-2
              text-green-600
              font-bold
              hover:underline
            "
          >

            Login

          </Link>

        </div>

      </div>

    </div>

  );

}

export default Register;