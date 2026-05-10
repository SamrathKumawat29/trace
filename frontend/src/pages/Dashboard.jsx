import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { QRCode } from "react-qr-code";

function Dashboard() {

  // =====================================================
  // STATES
  // =====================================================

  const [batchNumber, setBatchNumber] = useState("");

  const [user, setUser] = useState(null);

  const [stats, setStats] = useState({
    total_batches: 0,
    completed_batches: 0,
    pending_batches: 0
  });

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();


  // =====================================================
  // LOAD USER
  // =====================================================

  useEffect(() => {

    const savedUser =
      localStorage.getItem("user");

    if (savedUser) {

      setUser(JSON.parse(savedUser));

    }

  }, []);


  // =====================================================
  // FETCH DASHBOARD STATS
  // =====================================================

  useEffect(() => {

    fetchDashboardStats();

  }, []);


  // =====================================================
  // FETCH STATS
  // =====================================================

  const fetchDashboardStats = async () => {

    try {

      const response = await fetch(
        "https://trace-backend-gsgw.onrender.com/dashboard/stats"
      );

      const data = await response.json();

      setStats(data);

    }

    catch (error) {

      console.log(error);

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {

    localStorage.clear();

    navigate("/");

  };


  // =====================================================
  // TRACK PRODUCT
  // =====================================================

  const handleTrackProduct = () => {

    if (!batchNumber.trim()) {

      alert("Please enter batch number");

      return;

    }

    navigate(`/consumer/${batchNumber}`);

  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gray-100
      ">

        <div className="
          text-3xl
          font-bold
          text-gray-700
        ">

          Loading Dashboard...

        </div>

      </div>

    );

  }


  return (

    <div className="
      min-h-screen
      bg-[#f4f7ff]
    ">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="
        bg-white
        border-b
        border-gray-200
        shadow-sm
      ">

        <div className="
          max-w-7xl
          mx-auto
          px-6
          py-5
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-5
        ">

          <div>

            <h1 className="
              text-4xl
              font-bold
              text-[#16215c]
            ">

              Smart Traceability

            </h1>

            <p className="
              text-gray-500
              mt-1
            ">

              Blockchain Supply Chain System

            </p>

          </div>


          <div className="
            flex
            items-center
            gap-4
          ">

            <div className="text-right">

              <p className="
                text-sm
                text-gray-500
              ">

                Logged in as

              </p>

              <p className="
                font-bold
                text-[#16215c]
                capitalize
              ">

                {user?.username}

              </p>

            </div>

            <button
              onClick={handleLogout}
              className="
                bg-red-500
                hover:bg-red-600
                text-white
                px-5
                py-3
                rounded-2xl
                font-semibold
              "
            >

              Logout

            </button>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* MAIN */}
      {/* ================================================= */}

      <div className="
        max-w-7xl
        mx-auto
        px-6
        py-10
      ">

        {/* ================================================= */}
        {/* STATS */}
        {/* ================================================= */}

        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-6
          mb-10
        ">

          <div className="
            bg-gradient-to-r
            from-blue-600
            to-blue-500
            text-white
            rounded-3xl
            p-8
            shadow-lg
          ">

            <p className="text-lg opacity-90">
              Total Batches
            </p>

            <h2 className="
              text-5xl
              font-bold
              mt-3
            ">

              {stats.total_batches}

            </h2>

          </div>


          <div className="
            bg-gradient-to-r
            from-green-600
            to-green-500
            text-white
            rounded-3xl
            p-8
            shadow-lg
          ">

            <p className="text-lg opacity-90">
              Verified Products
            </p>

            <h2 className="
              text-5xl
              font-bold
              mt-3
            ">

              {stats.completed_batches}

            </h2>

          </div>


          <div className="
            bg-gradient-to-r
            from-yellow-500
            to-orange-400
            text-white
            rounded-3xl
            p-8
            shadow-lg
          ">

            <p className="text-lg opacity-90">
              Pending Products
            </p>

            <h2 className="
              text-5xl
              font-bold
              mt-3
            ">

              {stats.pending_batches}

            </h2>

          </div>

        </div>


        {/* ================================================= */}
        {/* WORKSPACE */}
        {/* ================================================= */}

        <h2 className="
          text-3xl
          font-bold
          text-[#16215c]
          mb-6
        ">

          Your Workspace

        </h2>


        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-6
          mb-12
        ">

          {
            user?.role === "farmer" && (

              <Link
                to="/farmer"
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-md
                  hover:shadow-xl
                  transition
                "
              >

                <div className="text-6xl mb-5">
                  🚜
                </div>

                <h3 className="
                  text-2xl
                  font-bold
                  text-[#16215c]
                  mb-3
                ">

                  Farmer Dashboard

                </h3>

                <p className="text-gray-500">
                  Create product batches and manage farming records
                </p>

              </Link>

            )
          }


          {
            user?.role === "processor" && (

              <Link
                to="/processor"
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-md
                  hover:shadow-xl
                  transition
                "
              >

                <div className="text-6xl mb-5">
                  🏭
                </div>

                <h3 className="
                  text-2xl
                  font-bold
                  text-[#16215c]
                  mb-3
                ">

                  Processor Dashboard

                </h3>

                <p className="text-gray-500">
                  Add processing and packaging details
                </p>

              </Link>

            )
          }


          {
            user?.role === "transport" && (

              <Link
                to="/transport"
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-md
                  hover:shadow-xl
                  transition
                "
              >

                <div className="text-6xl mb-5">
                  🚚
                </div>

                <h3 className="
                  text-2xl
                  font-bold
                  text-[#16215c]
                  mb-3
                ">

                  Transport Dashboard

                </h3>

                <p className="text-gray-500">
                  Manage shipment tracking and delivery updates
                </p>

              </Link>

            )
          }


          {
            user?.role === "retailer" && (

              <Link
                to="/retailer"
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-md
                  hover:shadow-xl
                  transition
                "
              >

                <div className="text-6xl mb-5">
                  🛒
                </div>

                <h3 className="
                  text-2xl
                  font-bold
                  text-[#16215c]
                  mb-3
                ">

                  Retailer Dashboard

                </h3>

                <p className="text-gray-500">
                  Final verification and retail management
                </p>

              </Link>

            )
          }

        </div>


        {/* ================================================= */}
        {/* TRACK PRODUCT */}
        {/* ================================================= */}

        <div className="
          bg-white
          rounded-3xl
          shadow-md
          p-8
        ">

          <h2 className="
            text-3xl
            font-bold
            text-[#16215c]
            mb-3
          ">

            Track Product Journey

          </h2>

          <p className="
            text-gray-500
            mb-8
          ">

            Enter batch number or scan QR code

          </p>


          <div className="
            grid
            lg:grid-cols-2
            gap-10
            items-center
          ">

            {/* LEFT */}

            <div>

              <input
                type="text"
                placeholder="Enter Batch Number"
                value={batchNumber}
                onChange={(e) =>
                  setBatchNumber(e.target.value)
                }
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  focus:border-blue-500
                  mb-5
                "
              />


              <div className="
                flex
                flex-col
                md:flex-row
                gap-4
              ">

                <button
                  onClick={handleTrackProduct}
                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-6
                    py-4
                    rounded-2xl
                    font-bold
                    flex-1
                  "
                >

                  Track Product

                </button>


                <Link
                  to="/scan"
                  className="
                    bg-[#16215c]
                    hover:bg-black
                    text-white
                    px-6
                    py-4
                    rounded-2xl
                    font-bold
                    text-center
                    flex-1
                  "
                >

                  📷 Scan QR

                </Link>

              </div>

            </div>


            {/* RIGHT QR */}

            <div className="
              flex
              justify-center
            ">

              <div className="
                bg-gray-50
                border
                border-gray-200
                rounded-3xl
                p-8
                text-center
              ">

                <div className="
                  bg-white
                  p-4
                  rounded-2xl
                ">

                  <QRCode
                    value={
                      batchNumber
                        ? `http://localhost:5173/consumer/${batchNumber}`
                        : "Smart Traceability"
                    }
                    size={200}
                  />

                </div>

                <p className="
                  mt-5
                  text-gray-600
                  font-medium
                ">

                  Live QR Preview

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;