import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QRCode } from "react-qr-code";

function Transport() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // =====================================================
  // STATES
  // =====================================================

  const [batchNumber, setBatchNumber] =
    useState("");

  const [productId, setProductId] =
    useState("");

  const [productDetails, setProductDetails] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState("");

  const [generatedQR, setGeneratedQR] =
    useState("");

  const [oldBatches, setOldBatches] =
    useState([]);

  const [searchBatch, setSearchBatch] =
    useState("");


  // =====================================================
  // FORM STATES
  // =====================================================

  const [vehicleNumber, setVehicleNumber] =
    useState("");

  const [driverName, setDriverName] =
    useState(user?.username || "");

  const [temperature, setTemperature] =
    useState("");

  const [dispatchDate, setDispatchDate] =
    useState("");

  const [destination, setDestination] =
    useState("");

  const [source, setSource] =
    useState("");

  const [deliveryStatus, setDeliveryStatus] =
    useState("");

  const [liveStatus, setLiveStatus] =
    useState("");


  // =====================================================
  // AUTO LOAD QR
  // =====================================================

  useEffect(() => {

    const scannedBatch =
      localStorage.getItem(
        "scannedBatchNumber"
      );

    if (scannedBatch) {

      setBatchNumber(scannedBatch);

      fetchProductDetails(scannedBatch);

    }

  }, []);


  // =====================================================
  // LOAD HISTORY
  // =====================================================

  useEffect(() => {

    fetchOldBatches();

  }, []);


  // =====================================================
  // FETCH HISTORY
  // =====================================================

  const fetchOldBatches = async () => {

    try {

      const response = await fetch(
        "https://trace-backend-gsgw.onrender.com/all-batches"
      );

      const data =
        await response.json();

      if (Array.isArray(data)) {

        const filtered = data.filter(
          (item) =>
            item.transport?.driver_name ===
            user?.username
        );

        setOldBatches(
          filtered.reverse()
        );

      }

    }

    catch (error) {

      console.log(error);

    }

  };


  // =====================================================
  // FETCH PRODUCT
  // =====================================================

  const fetchProductDetails = async (
    customBatch = batchNumber
  ) => {

    if (!customBatch) {

      setMessageType("error");

      setMessage(
        "Please enter batch number"
      );

      return;

    }

    try {

      setLoading(true);

      const response = await fetch(
        `https://trace-backend-gsgw.onrender.com/trace/${customBatch}`
      );

      const data =
        await response.json();

      if (
        data.error ||
        !data.product
      ) {

        setMessageType("error");

        setMessage(
          "Product not found"
        );

        setProductDetails(null);

        return;

      }

      setProductDetails(data);

      setProductId(
        data.product.id
      );

      setMessageType("success");

      setMessage(
        "Product loaded successfully"
      );

    }

    catch (error) {

      console.log(error);

      setMessageType("error");

      setMessage(
        "Failed to load product"
      );

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================================
  // SUBMIT
  // =====================================================

  const submitTransportData = async () => {

    if (
      !productId ||
      !vehicleNumber ||
      !driverName ||
      !temperature ||
      !dispatchDate ||
      !destination ||
      !source ||
      !deliveryStatus ||
      !liveStatus
    ) {

      setMessageType("error");

      setMessage(
        "Please fill all fields"
      );

      return;

    }

    try {

      setLoading(true);

      const response = await fetch(
        "https://trace-backend-gsgw.onrender.com/transport",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({

            product_id:
              Number(productId),

            vehicle_number:
              vehicleNumber,

            driver_name:
              driverName,

            source:
              source,

            temperature:
              temperature,

            dispatch_date:
              dispatchDate,

            destination:
              destination,

            delivery_status:
              deliveryStatus,

            live_status:
              liveStatus

          })

        }
      );

      const data =
        await response.json();

      if (data.error) {

        setMessageType("error");

        setMessage(data.error);

        return;

      }

      const qrURL =
        `http://localhost:5173/consumer/${batchNumber}`;

      setGeneratedQR(qrURL);

      setMessageType("success");

      setMessage(
        "Transport details added successfully"
      );

      fetchOldBatches();


      // CLEAR

      setVehicleNumber("");
      setTemperature("");
      setDispatchDate("");
      setDestination("");
      setSource("");
      setDeliveryStatus("");
      setLiveStatus("");

    }

    catch (error) {

      console.log(error);

      setMessageType("error");

      setMessage(
        "Server connection failed"
      );

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================================
  // FILTER HISTORY
  // =====================================================

  const filteredBatches =
    oldBatches.filter((item) => {

      return (

        item.product?.product_name
          ?.toLowerCase()
          .includes(
            searchBatch.toLowerCase()
          )

        ||

        item.product?.batch_number
          ?.toLowerCase()
          .includes(
            searchBatch.toLowerCase()
          )

      );

    });


  // =====================================================
  // COMMON INPUT STYLE
  // =====================================================

  const inputStyle = `
    w-full
    border
    border-gray-300
    rounded-2xl
    px-4
    py-3
    outline-none
    focus:border-blue-500
  `;


  return (

    <div className="
      min-h-screen
      bg-[#f4f7ff]
      p-6
      md:p-10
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
            text-4xl
            font-bold
            text-[#16215c]
          ">

            Transport Dashboard

          </h1>

          <p className="
            text-gray-500
            mt-2
          ">

            Update shipment and delivery details

          </p>

        </div>

        <button
          onClick={() =>
            navigate("/dashboard")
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

          ← Dashboard

        </button>

      </div>


      {/* MESSAGE */}

      {
        message && (

          <div className={`
            mb-6
            p-4
            rounded-2xl
            font-medium

            ${
              messageType === "success"

                ? "bg-green-100 text-green-700"

                : "bg-red-100 text-red-700"
            }
          `}>

            {message}

          </div>

        )
      }


      {/* SEARCH */}

      <div className="
        bg-white
        rounded-3xl
        shadow-md
        p-8
        mb-10
      ">

        <h2 className="
          text-2xl
          font-bold
          text-[#16215c]
          mb-6
        ">

          Load Product

        </h2>

        <div className="
          flex
          flex-col
          md:flex-row
          gap-4
        ">

          <input
            type="text"
            placeholder="Enter Batch Number"
            value={batchNumber}
            onChange={(e) =>
              setBatchNumber(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <button
            onClick={() =>
              fetchProductDetails()
            }
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-8
              py-3
              rounded-2xl
              font-bold
            "
          >

            {
              loading
                ? "Loading..."
                : "Load Product"
            }

          </button>

        </div>

      </div>


      {/* PRODUCT DETAILS */}

      {
        productDetails && (

          <div className="
            bg-white
            rounded-3xl
            shadow-md
            p-8
            mb-10
          ">

            <h2 className="
              text-2xl
              font-bold
              text-[#16215c]
              mb-6
            ">

              Product Details

            </h2>

            <div className="
              grid
              md:grid-cols-2
              gap-5
              text-gray-700
            ">

              <p>
                <strong>Product:</strong>
                {" "}
                {productDetails.product?.product_name}
              </p>

              <p>
                <strong>Batch:</strong>
                {" "}
                {productDetails.product?.batch_number}
              </p>

              <p>
                <strong>Farmer:</strong>
                {" "}
                {
                  productDetails.farmer?.farmer_name
                }
              </p>

              <p>
                <strong>Processor:</strong>
                {" "}
                {
                  productDetails.processor?.processor_name
                }
              </p>

            </div>

          </div>

        )
      }


      {/* FORM */}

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
          mb-8
        ">

          Add Transport Details

        </h2>


        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-5
        ">

          <input
            type="text"
            placeholder="Vehicle Number"
            value={vehicleNumber}
            onChange={(e) =>
              setVehicleNumber(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Driver Name"
            value={driverName}
            onChange={(e) =>
              setDriverName(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Source"
            value={source}
            onChange={(e) =>
              setSource(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) =>
              setDestination(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Temperature"
            value={temperature}
            onChange={(e) =>
              setTemperature(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="date"
            value={dispatchDate}
            onChange={(e) =>
              setDispatchDate(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Delivery Status"
            value={deliveryStatus}
            onChange={(e) =>
              setDeliveryStatus(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Live Status"
            value={liveStatus}
            onChange={(e) =>
              setLiveStatus(
                e.target.value
              )
            }
            className={inputStyle}
          />

        </div>


        {/* LIVE QR */}

        {
          batchNumber && (

            <div className="
              mt-8
              flex
              justify-center
            ">

              <div className="
                bg-gray-50
                border
                border-gray-200
                rounded-3xl
                p-6
                text-center
              ">

                <div className="
                  bg-white
                  p-4
                  rounded-2xl
                ">

                  <QRCode
                    value={
                      `http://localhost:5173/consumer/${batchNumber}`
                    }
                    size={180}
                  />

                </div>

                <p className="
                  mt-4
                  text-gray-600
                  font-medium
                ">

                  Live QR Preview

                </p>

              </div>

            </div>

          )
        }


        {/* BUTTON */}

        <button
          onClick={submitTransportData}
          disabled={loading}
          className="
            mt-8
            bg-green-500
            hover:bg-green-600
            text-white
            px-8
            py-4
            rounded-2xl
            text-lg
            font-bold
          "
        >

          {
            loading
              ? "Submitting..."
              : "Submit Transport"
          }

        </button>

      </div>


      {/* HISTORY */}

      <div className="mt-14">

        <div className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          mb-6
        ">

          <h2 className="
            text-3xl
            font-bold
            text-[#16215c]
          ">

            Transport History

          </h2>

          <input
            type="text"
            placeholder="Search Batch"
            value={searchBatch}
            onChange={(e) =>
              setSearchBatch(e.target.value)
            }
            className="
              border
              border-gray-300
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>


        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
        ">

          {
            filteredBatches.map((item, index) => (

              <div
                key={index}
                className="
                  bg-white
                  rounded-3xl
                  shadow-md
                  border
                  border-gray-200
                  p-6
                "
              >

                <h3 className="
                  text-2xl
                  font-bold
                  text-[#16215c]
                  mb-2
                ">

                  {item.product?.product_name}

                </h3>

                <p className="
                  text-gray-500
                  mb-5
                ">

                  Batch:
                  {" "}
                  {item.product?.batch_number}

                </p>


                {/* QR */}

                <div className="
                  flex
                  justify-center
                  mb-6
                ">

                  <div className="
                    bg-gray-50
                    border
                    border-gray-200
                    rounded-2xl
                    p-4
                  ">

                    <QRCode
                      value={
                        `http://localhost:5173/consumer/${item.product?.batch_number}`
                      }
                      size={150}
                    />

                  </div>

                </div>


                {/* DETAILS */}

                <div className="
                  space-y-3
                  text-gray-700
                  mb-6
                ">

                  <p>
                    <strong>Driver:</strong>
                    {" "}
                    {
                      item.transport?.driver_name
                    }
                  </p>

                  <p>
                    <strong>Vehicle:</strong>
                    {" "}
                    {
                      item.transport?.vehicle_number
                    }
                  </p>

                  <p>
                    <strong>Destination:</strong>
                    {" "}
                    {
                      item.transport?.destination
                    }
                  </p>

                  <p>
                    <strong>Status:</strong>
                    {" "}
                    {
                      item.transport?.delivery_status
                    }
                  </p>

                </div>


                {/* BUTTONS */}

                <div className="
                  flex
                  flex-col
                  gap-3
                ">

                  <button
                    onClick={() =>
                      navigate(
                        `/consumer/${item.product?.batch_number}`
                      )
                    }
                    className="
                      w-full
                      bg-blue-600
                      hover:bg-blue-700
                      text-white
                      py-3
                      rounded-2xl
                      font-bold
                    "
                  >

                    View Product Journey

                  </button>


                  <button
                    onClick={() => {

                      navigator.clipboard.writeText(
                        item.product?.batch_number
                      );

                      alert(
                        "Batch Number Copied"
                      );

                    }}
                    className="
                      w-full
                      bg-gray-100
                      hover:bg-gray-200
                      text-gray-800
                      py-3
                      rounded-2xl
                      font-semibold
                    "
                  >

                    Copy Batch Number

                  </button>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>

  );

}

export default Transport;