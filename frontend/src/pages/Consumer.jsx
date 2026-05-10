import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import { QRCode } from "react-qr-code";


function Consumer() {

  const { batchNumber } = useParams();

  const navigate = useNavigate();


  // =====================================================
  // STATES
  // =====================================================

  const [productData, setProductData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [lastUpdated, setLastUpdated] =
    useState("");


  // =====================================================
  // FETCH PRODUCT
  // =====================================================

  const fetchProductDetails = async () => {

    try {

      const response = await fetch(
        `https://trace-backend-gsgw.onrender.com/trace/${batchNumber}`
      );

      const data =
        await response.json();

      if (data.error) {

        setError(data.error);

        return;

      }

      setProductData(data);

      setLastUpdated(
        new Date().toLocaleString()
      );

    }

    catch (err) {

      console.log(err);

      setError(
        "Failed to load product"
      );

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================================
  // AUTO LOAD
  // =====================================================

  useEffect(() => {

    fetchProductDetails();

    const interval =
      setInterval(() => {

        fetchProductDetails();

      }, 5000);

    return () =>
      clearInterval(interval);

  }, [batchNumber]);


  // =====================================================
  // CURRENT STAGE
  // =====================================================

  const getCurrentStage = () => {

    if (productData?.retailer) {
      return "Retail Stage";
    }

    if (productData?.transport) {
      return "Transport Stage";
    }

    if (productData?.processor) {
      return "Processing Stage";
    }

    if (productData?.farmer) {
      return "Farming Stage";
    }

    return "Pending";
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
        bg-[#f4f7ff]
      ">

        <div className="
          text-3xl
          font-bold
          text-[#16215c]
        ">

          Loading Product...

        </div>

      </div>

    );

  }


  // =====================================================
  // ERROR
  // =====================================================

  if (error) {

    return (

      <div className="
        min-h-screen
        bg-[#f4f7ff]
        flex
        items-center
        justify-center
        px-5
      ">

        <div className="
          bg-white
          rounded-3xl
          shadow-xl
          p-10
          max-w-xl
          text-center
        ">

          <h1 className="
            text-4xl
            font-bold
            text-red-500
            mb-4
          ">

            Product Not Found

          </h1>

          <p className="
            text-gray-500
            text-lg
          ">

            {error}

          </p>

          <button
            onClick={() =>
              navigate("/")
            }
            className="
              mt-8
              bg-[#16215c]
              hover:bg-black
              text-white
              px-8
              py-4
              rounded-2xl
              font-bold
            "
          >

            Back Home

          </button>

        </div>

      </div>

    );

  }


  // =====================================================
  // COMMON CARD
  // =====================================================

  const DetailCard = ({
    title,
    items
  }) => (

    <div className="
      bg-white
      rounded-3xl
      shadow-md
      p-8
      hover:shadow-xl
      transition
    ">

      <h2 className="
        text-2xl
        font-bold
        text-[#16215c]
        mb-6
      ">

        {title}

      </h2>

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-5
      ">

        {
          items.map((item, index) => (

            <div
              key={index}
              className="
                bg-gray-50
                rounded-2xl
                p-4
              "
            >

              <p className="
                text-sm
                text-gray-500
                mb-1
              ">

                {item.label}

              </p>

              <p className="
                text-lg
                font-bold
                text-gray-800
                break-words
              ">

                {
                  item.value ||
                  "Pending"
                }

              </p>

            </div>

          ))
        }

      </div>

    </div>

  );


  return (

    <div className="
      min-h-screen
      bg-[#f4f7ff]
      px-5
      py-10
    ">

      <div className="
        max-w-7xl
        mx-auto
      ">

        {/* HEADER */}

        <div className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-5
          mb-10
        ">

          <div>

            <h1 className="
              text-5xl
              font-bold
              text-[#16215c]
            ">

              Product Journey

            </h1>

            <p className="
              text-gray-500
              mt-2
              text-lg
            ">

              Smart Traceability System

            </p>

          </div>

          <button
            onClick={() =>
              navigate("/")
            }
            className="
              bg-[#16215c]
              hover:bg-black
              text-white
              px-6
              py-3
              rounded-2xl
              font-semibold
            "
          >

            ← Home

          </button>

        </div>


        {/* HERO */}

        <div className="
          bg-white
          rounded-3xl
          shadow-lg
          p-8
          mb-10
        ">

          <div className="
            grid
            lg:grid-cols-2
            gap-10
            items-center
          ">

            {/* LEFT */}

            <div>

              <p className="
                text-sm
                text-gray-500
                mb-2
              ">

                Batch Number

              </p>

              <div className="
                flex
                items-center
                gap-3
                mb-5
              ">

                <h2 className="
                  text-3xl
                  font-bold
                  text-[#16215c]
                ">

                  {
                    productData?.product?.batch_number
                  }

                </h2>

                <button
                  onClick={() => {

                    navigator.clipboard.writeText(
                      productData?.product?.batch_number
                    );

                    alert(
                      "Batch Number Copied"
                    );

                  }}
                  className="
                    bg-gray-100
                    hover:bg-gray-200
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    font-medium
                  "
                >

                  Copy

                </button>

              </div>

              <h1 className="
                text-5xl
                font-bold
                text-green-600
                mb-6
              ">

                {
                  productData?.product?.product_name
                }

              </h1>

              <div className="
                space-y-3
                text-lg
                text-gray-600
              ">

                <p>

                  Current Stage:
                  {" "}
                  <strong>
                    {getCurrentStage()}
                  </strong>

                </p>

                <p>

                  Last Updated:
                  {" "}
                  <strong>
                    {lastUpdated}
                  </strong>

                </p>

              </div>


              {/* STATUS */}

              <div className="
                mt-6
              ">

                <div className={`
                  inline-block
                  px-6
                  py-3
                  rounded-2xl
                  font-bold
                  text-lg

                  ${
                    productData?.retailer

                    ? "bg-green-100 text-green-700"

                    : "bg-yellow-100 text-yellow-700"
                  }
                `}>

                  {
                    productData?.retailer

                    ? "✅ Verified Product"

                    : "⏳ Verification Pending"
                  }

                </div>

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
                  p-5
                  rounded-2xl
                ">

                  <QRCode
                    value={
                      `http://localhost:5173/consumer/${batchNumber}`
                    }
                    size={220}
                  />

                </div>

                <p className="
                  mt-5
                  text-gray-600
                  font-semibold
                ">

                  Consumer QR Code

                </p>

              </div>

            </div>

          </div>

        </div>


        {/* TIMELINE */}

        <div className="
          bg-white
          rounded-3xl
          shadow-md
          p-8
          mb-10
        ">

          <h2 className="
            text-3xl
            font-bold
            text-[#16215c]
            mb-8
          ">

            Supply Chain Progress

          </h2>

          <div className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-5
          ">

            <div className={`
              rounded-2xl
              p-5
              text-center
              ${
                productData?.farmer
                  ? "bg-green-100"
                  : "bg-gray-100"
              }
            `}>

              <div className="text-5xl mb-3">
                🚜
              </div>

              <h3 className="
                font-bold
                text-lg
              ">

                Farming

              </h3>

            </div>


            <div className={`
              rounded-2xl
              p-5
              text-center
              ${
                productData?.processor
                  ? "bg-green-100"
                  : "bg-gray-100"
              }
            `}>

              <div className="text-5xl mb-3">
                🏭
              </div>

              <h3 className="
                font-bold
                text-lg
              ">

                Processing

              </h3>

            </div>


            <div className={`
              rounded-2xl
              p-5
              text-center
              ${
                productData?.transport
                  ? "bg-green-100"
                  : "bg-gray-100"
              }
            `}>

              <div className="text-5xl mb-3">
                🚚
              </div>

              <h3 className="
                font-bold
                text-lg
              ">

                Transport

              </h3>

            </div>


            <div className={`
              rounded-2xl
              p-5
              text-center
              ${
                productData?.retailer
                  ? "bg-green-100"
                  : "bg-gray-100"
              }
            `}>

              <div className="text-5xl mb-3">
                🛒
              </div>

              <h3 className="
                font-bold
                text-lg
              ">

                Retail

              </h3>

            </div>

          </div>

        </div>


        {/* STAGES */}

        <div className="space-y-8">

          <DetailCard

            title="🚜 Farmer Details"

            items={[

              {
                label: "Farmer Name",
                value:
                  productData?.farmer?.farmer_name
              },

              {
                label: "Farm Location",
                value:
                  productData?.farmer?.farm_location
              },

              {
                label: "Planting Date",
                value:
                  productData?.farmer?.seed_planting_date
              },

              {
                label: "Harvest Date",
                value:
                  productData?.farmer?.harvest_date
              },

              {
                label: "Growing Period",
                value:
                  productData?.farmer?.growing_period
              },

              {
                label: "Fertilizers",
                value:
                  productData?.farmer?.fertilizers_used
              }

            ]}

          />


          <DetailCard

            title="🏭 Processing Details"

            items={[

              {
                label: "Processor",
                value:
                  productData?.processor?.processor_name
              },

              {
                label: "Method",
                value:
                  productData?.processor?.processing_method
              },

              {
                label: "Packaging",
                value:
                  productData?.processor?.packaging_details
              },

              {
                label: "Quality Check",
                value:
                  productData?.processor?.quality_check
              },

              {
                label: "Manufacturing Date",
                value:
                  productData?.processor?.manufacturing_date
              },

              {
                label: "Expiry Date",
                value:
                  productData?.processor?.expiry_date
              }

            ]}

          />


          <DetailCard

            title="🚚 Transport Details"

            items={[

              {
                label: "Driver",
                value:
                  productData?.transport?.driver_name
              },

              {
                label: "Vehicle Number",
                value:
                  productData?.transport?.vehicle_number
              },

              {
                label: "Destination",
                value:
                  productData?.transport?.destination
              },

              {
                label: "Temperature",
                value:
                  productData?.transport?.temperature
              },

              {
                label: "Dispatch Date",
                value:
                  productData?.transport?.dispatch_date
              },

              {
                label: "Delivery Status",
                value:
                  productData?.transport?.delivery_status
              }

            ]}

          />


          <DetailCard

            title="🛒 Retail Details"

            items={[

              {
                label: "Retailer",
                value:
                  productData?.retailer?.retailer_name
              },

              {
                label: "Shop Location",
                value:
                  productData?.retailer?.shop_location
              },

              {
                label: "Shelf Date",
                value:
                  productData?.retailer?.shelf_date
              },

              {
                label: "Selling Status",
                value:
                  productData?.retailer?.selling_status
              },

              {
                label: "Expiry Information",
                value:
                  productData?.retailer?.expiry_information
              }

            ]}

          />

        </div>


        {/* FOOTER */}

        <div className="
          text-center
          mt-14
          text-gray-500
        ">

          Smart Product Traceability System

        </div>

      </div>

    </div>

  );

}

export default Consumer;