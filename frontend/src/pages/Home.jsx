import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  QrCode,
  Search,
  Sprout,
  Factory,
  Truck,
  Store,
  ShieldCheck,
  Warehouse
} from "lucide-react";


function Home() {

  // =====================================================
  // NAVIGATION
  // =====================================================

  const navigate = useNavigate();


  // =====================================================
  // STATES
  // =====================================================

  const [batchNumber, setBatchNumber] =
    useState("");


  // =====================================================
  // TRACK PRODUCT
  // =====================================================

  const handleTrack = () => {

    if (!batchNumber.trim()) {

      alert("Please enter batch number");

      return;

    }

    navigate(`/consumer/${batchNumber}`);

  };


  return (

    <div className="
      min-h-screen
      bg-[#f5f7fc]
      text-gray-800
    ">

      {/* ================================================= */}
      {/* NAVBAR */}
      {/* ================================================= */}

      <div className="
        w-full
        flex
        justify-between
        items-center
        px-6
        md:px-16
        py-6
      ">

        <div>

          <h1 className="
            text-3xl
            font-bold
            text-[#1d2b64]
          ">

            Trace System

          </h1>

          <p className="
            text-gray-500
            text-sm
          ">

            Blockchain Food Traceability

          </p>

        </div>


        <div className="
          flex
          gap-3
        ">

          <button
            onClick={() =>
              navigate("/login")
            }
            className="
              bg-white
              shadow-md
              px-5
              py-2
              rounded-2xl
              font-semibold
              hover:scale-105
              transition
            "
          >

            Login

          </button>


          <button
            onClick={() =>
              navigate("/register")
            }
            className="
              bg-white
              shadow-md
              px-5
              py-2
              rounded-2xl
              font-semibold
              hover:scale-105
              transition
            "
          >

            Signup

          </button>

        </div>

      </div>


      {/* ================================================= */}
      {/* HERO SECTION */}
      {/* ================================================= */}

      <div className="
        px-6
        md:px-16
        py-10
        grid
        md:grid-cols-2
        gap-12
        items-center
      ">

        {/* LEFT */}
        <div>

          <h1 className="
            text-6xl
            md:text-7xl
            font-extrabold
            leading-tight
            text-[#1d2b64]
          ">

            Smart Food

            <br />

            <span className="text-blue-600">

              Tracking

            </span>

          </h1>


          <p className="
            mt-8
            text-xl
            text-gray-600
            leading-relaxed
            max-w-xl
          ">

            Track every product journey from
            farmer to retail using blockchain
            technology and live QR tracking.

          </p>


          {/* SEARCH */}
          <div className="
            mt-10
            flex
            flex-col
            md:flex-row
            gap-4
          ">

            <input
              type="text"
              placeholder="Enter Batch ID"

              value={batchNumber}

              onChange={(e) =>
                setBatchNumber(
                  e.target.value
                )
              }

              className="
                flex-1
                bg-white
                border
                border-gray-200
                rounded-2xl
                px-5
                py-4
                outline-none
                text-lg
                shadow-sm
              "
            />


            <button
              onClick={handleTrack}
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-8
                py-4
                rounded-2xl
                font-bold
                flex
                items-center
                justify-center
                gap-2
                transition
              "
            >

              <Search size={20} />

              Track

            </button>

          </div>

        </div>


        {/* RIGHT */}
        <div className="
          bg-white
          rounded-[35px]
          shadow-xl
          p-10
          text-center
        ">

          <div className="
            w-24
            h-24
            rounded-full
            bg-blue-100
            flex
            items-center
            justify-center
            mx-auto
            mb-6
          ">

            <QrCode
              size={50}
              className="text-blue-600"
            />

          </div>


          <h2 className="
            text-4xl
            font-bold
            text-[#1d2b64]
            mb-4
          ">

            Scan QR Code

          </h2>


          <p className="
            text-gray-500
            text-lg
            leading-relaxed
          ">

            Scan product QR to instantly
            track complete food journey.

          </p>


          <button
            onClick={() =>
              navigate("/scan")
            }
            className="
              mt-8
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-8
              py-4
              rounded-2xl
              font-bold
              transition
            "
          >

            Start Scanner

          </button>

        </div>

      </div>


      {/* ================================================= */}
      {/* FEATURES */}
      {/* ================================================= */}

      <div className="
        px-6
        md:px-16
        py-20
      ">

        <div className="text-center">

          <h2 className="
            text-5xl
            font-bold
            text-[#1d2b64]
            mb-5
          ">

            Supply Chain Features

          </h2>

          <p className="
            text-gray-500
            text-xl
          ">

            Transparent and secure
            food supply chain system

          </p>

        </div>


        {/* GRID */}
        <div className="
          mt-16
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
        ">

          {/* CARD */}
          <div className="
            bg-white
            p-10
            rounded-[30px]
            shadow-md
            hover:-translate-y-2
            transition
          ">

            <Sprout
              size={55}
              className="text-blue-600"
            />

            <h3 className="
              text-3xl
              font-bold
              mt-6
              text-[#1d2b64]
            ">

              Farming Stage

            </h3>

            <p className="
              mt-4
              text-gray-500
              text-lg
              leading-relaxed
            ">

              Monitor seed date,
              harvest details and
              fertilizer usage.

            </p>

          </div>


          {/* CARD */}
          <div className="
            bg-white
            p-10
            rounded-[30px]
            shadow-md
            hover:-translate-y-2
            transition
          ">

            <Factory
              size={55}
              className="text-blue-600"
            />

            <h3 className="
              text-3xl
              font-bold
              mt-6
              text-[#1d2b64]
            ">

              Factory Processing

            </h3>

            <p className="
              mt-4
              text-gray-500
              text-lg
              leading-relaxed
            ">

              Track processing and
              packaging information
              securely.

            </p>

          </div>


          {/* CARD */}
          <div className="
            bg-white
            p-10
            rounded-[30px]
            shadow-md
            hover:-translate-y-2
            transition
          ">

            <Warehouse
              size={55}
              className="text-blue-600"
            />

            <h3 className="
              text-3xl
              font-bold
              mt-6
              text-[#1d2b64]
            ">

              Warehouse Storage

            </h3>

            <p className="
              mt-4
              text-gray-500
              text-lg
              leading-relaxed
            ">

              Monitor storage
              temperature and
              warehouse conditions.

            </p>

          </div>


          {/* CARD */}
          <div className="
            bg-white
            p-10
            rounded-[30px]
            shadow-md
            hover:-translate-y-2
            transition
          ">

            <Truck
              size={55}
              className="text-blue-600"
            />

            <h3 className="
              text-3xl
              font-bold
              mt-6
              text-[#1d2b64]
            ">

              Transport Tracking

            </h3>

            <p className="
              mt-4
              text-gray-500
              text-lg
              leading-relaxed
            ">

              Track shipment location,
              driver and vehicle details.

            </p>

          </div>


          {/* CARD */}
          <div className="
            bg-white
            p-10
            rounded-[30px]
            shadow-md
            hover:-translate-y-2
            transition
          ">

            <Store
              size={55}
              className="text-blue-600"
            />

            <h3 className="
              text-3xl
              font-bold
              mt-6
              text-[#1d2b64]
            ">

              Retail Monitoring

            </h3>

            <p className="
              mt-4
              text-gray-500
              text-lg
              leading-relaxed
            ">

              Verify retail shop,
              pricing and expiry
              information.

            </p>

          </div>


          {/* CARD */}
          <div className="
            bg-white
            p-10
            rounded-[30px]
            shadow-md
            hover:-translate-y-2
            transition
          ">

            <ShieldCheck
              size={55}
              className="text-blue-600"
            />

            <h3 className="
              text-3xl
              font-bold
              mt-6
              text-[#1d2b64]
            ">

              Blockchain Security

            </h3>

            <p className="
              mt-4
              text-gray-500
              text-lg
              leading-relaxed
            ">

              Tamper-proof blockchain
              system for trusted
              food tracking.

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Home;