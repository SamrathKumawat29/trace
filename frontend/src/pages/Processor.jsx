import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QRCode } from "react-qr-code";

function Processor() {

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
  // FORM
  // =====================================================

  const [processingMethod, setProcessingMethod] =
    useState("");

  const [packagingDetails, setPackagingDetails] =
    useState("");

  const [qualityCheck, setQualityCheck] =
    useState("");

  const [manufacturingDate, setManufacturingDate] =
    useState("");

  const [expiryDate, setExpiryDate] =
    useState("");

  const [packetQuantity, setPacketQuantity] =
    useState("");

  const [storageDetails, setStorageDetails] =
    useState("");

  const [additionalNotes, setAdditionalNotes] =
    useState("");


  // =====================================================
  // AUTO LOAD SCAN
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
  // LOAD OLD BATCHES
  // =====================================================

  useEffect(() => {

    fetchOldBatches();

  }, []);


  // =====================================================
  // FETCH OLD BATCHES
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
            item.processor?.processor_name ===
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
  // SUBMIT PROCESSOR
  // =====================================================

  const submitProcessorData = async () => {

    if (
      !productId ||
      !processingMethod ||
      !packagingDetails ||
      !qualityCheck ||
      !manufacturingDate ||
      !expiryDate ||
      !packetQuantity
    ) {

      setMessageType("error");

      setMessage(
        "Please fill all required fields"
      );

      return;

    }

    try {

      setLoading(true);

      const response = await fetch(
        "https://trace-backend-gsgw.onrender.com/processor",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({

            product_id:
              Number(productId),

            processor_name:
              user?.username,

            processing_method:
              processingMethod,

            packaging_details:
              packagingDetails,

            quality_check:
              qualityCheck,

            manufacturing_date:
              manufacturingDate,

            expiry_date:
              expiryDate,

            packet_quantity:
              packetQuantity,

            storage_details:
              storageDetails,

            additional_notes:
              additionalNotes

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
        "Processing details added successfully"
      );

      fetchOldBatches();


      // CLEAR FORM

      setProcessingMethod("");
      setPackagingDetails("");
      setQualityCheck("");
      setManufacturingDate("");
      setExpiryDate("");
      setPacketQuantity("");
      setStorageDetails("");
      setAdditionalNotes("");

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
  // FILTER BATCHES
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
  // INPUT STYLE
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

            Processor Dashboard

          </h1>

          <p className="
            text-gray-500
            mt-2
          ">

            Add processing and packaging details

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
                {productDetails.farmer?.farmer_name}
              </p>

              <p>
                <strong>Farm Location:</strong>
                {" "}
                {productDetails.farmer?.farm_location}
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

          Add Processing Details

        </h2>


        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-5
        ">

          <input
            type="text"
            placeholder="Processing Method"
            value={processingMethod}
            onChange={(e) =>
              setProcessingMethod(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Packaging Details"
            value={packagingDetails}
            onChange={(e) =>
              setPackagingDetails(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Quality Check"
            value={qualityCheck}
            onChange={(e) =>
              setQualityCheck(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="text"
            placeholder="Packet Quantity"
            value={packetQuantity}
            onChange={(e) =>
              setPacketQuantity(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="date"
            value={manufacturingDate}
            onChange={(e) =>
              setManufacturingDate(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <input
            type="date"
            value={expiryDate}
            onChange={(e) =>
              setExpiryDate(
                e.target.value
              )
            }
            className={inputStyle}
          />

          <div className="md:col-span-2">

            <input
              type="text"
              placeholder="Storage Details"
              value={storageDetails}
              onChange={(e) =>
                setStorageDetails(
                  e.target.value
                )
              }
              className={inputStyle}
            />

          </div>

        </div>


        {/* NOTES */}

        <textarea
          rows="4"
          placeholder="Additional Notes"
          value={additionalNotes}
          onChange={(e) =>
            setAdditionalNotes(
              e.target.value
            )
          }
          className={`
            ${inputStyle}
            mt-5
          `}
        />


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


        {/* SUBMIT */}

        <button
          onClick={submitProcessorData}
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
              : "Submit Processing"
          }

        </button>

      </div>


      {/* ================================================= */}
      {/* PROCESSING HISTORY */}
      {/* ================================================= */}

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

            Processing History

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
                    <strong>Processing:</strong>
                    {" "}
                    {
                      item.processor?.processing_method
                    }
                  </p>

                  <p>
                    <strong>Packaging:</strong>
                    {" "}
                    {
                      item.processor?.packaging_details
                    }
                  </p>

                  <p>
                    <strong>Quality:</strong>
                    {" "}
                    {
                      item.processor?.quality_check
                    }
                  </p>

                  <p>
                    <strong>Expiry:</strong>
                    {" "}
                    {
                      item.processor?.expiry_date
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

export default Processor;