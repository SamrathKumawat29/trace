import { useEffect, useState } from "react";
import { QRCode } from "react-qr-code";
import { useNavigate } from "react-router-dom";

function Farmer() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // =====================================================
  // STATES
  // =====================================================

  const [productName, setProductName] = useState("");
  const [cropType, setCropType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  const [farmerName] = useState(
    user?.username || ""
  );

  const [farmLocation, setFarmLocation] = useState("");

  const [seedPlantingDate, setSeedPlantingDate] =
    useState("");

  const [harvestDate, setHarvestDate] =
    useState("");

  const [growingPeriod, setGrowingPeriod] =
    useState("");

  const [fertilizersUsed, setFertilizersUsed] =
    useState("");

  const [pesticidesUsed, setPesticidesUsed] =
    useState("");

  const [generatedBatch, setGeneratedBatch] =
    useState("");

  const [qrLink, setQrLink] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState("");

  const [oldBatches, setOldBatches] =
    useState([]);

  const [searchBatch, setSearchBatch] =
    useState("");


  // =====================================================
  // AUTO GROWING PERIOD
  // =====================================================

  useEffect(() => {

    if (
      seedPlantingDate &&
      harvestDate
    ) {

      const start =
        new Date(seedPlantingDate);

      const end =
        new Date(harvestDate);

      const diff =
        end.getTime() - start.getTime();

      const days =
        Math.ceil(
          diff / (1000 * 60 * 60 * 24)
        );

      if (days >= 0) {

        setGrowingPeriod(
          `${days} Days`
        );

      }

    }

  }, [
    seedPlantingDate,
    harvestDate
  ]);


  // =====================================================
  // LOAD BATCHES
  // =====================================================

  useEffect(() => {

    fetchOldBatches();

  }, []);


  // =====================================================
  // FETCH BATCHES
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
            item?.farmer?.farmer_name ===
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
  // CREATE BATCH
  // =====================================================

  const submitFarmerData = async () => {

    setMessage("");


    if (
      !productName ||
      !cropType ||
      !quantity ||
      !farmLocation ||
      !seedPlantingDate ||
      !harvestDate ||
      !fertilizersUsed ||
      !pesticidesUsed
    ) {

      setMessageType("error");

      setMessage(
        "Please fill all fields"
      );

      return;

    }


    try {

      setLoading(true);


      // PRODUCT

      const productResponse =
        await fetch(
          "https://trace-backend-gsgw.onrender.com/products",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

              product_name:
                productName,

              crop_type:
                cropType,

              quantity:
                quantity,

              notes:
                notes

            })

          }
        );


      const productData =
        await productResponse.json();


      // FARMER

      await fetch(
        "https://trace-backend-gsgw.onrender.com/farmer",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({

            product_id:
              productData.product_id,

            farmer_name:
              farmerName,

            farm_location:
              farmLocation,

            seed_planting_date:
              seedPlantingDate,

            harvest_date:
              harvestDate,

            fertilizers_used:
              fertilizersUsed,

            pesticides_used:
              pesticidesUsed

          })

        }
      );


      const batch =
        productData.batch_number;

      const qrURL =
        `http://localhost:5173/consumer/${batch}`;

      setGeneratedBatch(batch);

      setQrLink(qrURL);

      setMessageType("success");

      setMessage(
        "Batch created successfully"
      );

      fetchOldBatches();


      // CLEAR

      setProductName("");
      setCropType("");
      setQuantity("");
      setNotes("");
      setFarmLocation("");
      setSeedPlantingDate("");
      setHarvestDate("");
      setGrowingPeriod("");
      setFertilizersUsed("");
      setPesticidesUsed("");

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
  // FILTER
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
    rounded-xl
    px-4
    py-3
    outline-none
    focus:border-green-500
  `;


  return (

    <div className="
      min-h-screen
      bg-[#f4f7ff]
      p-6
    ">

      {/* HEADER */}

      <div className="
        flex
        justify-between
        items-center
        mb-8
      ">

        <div>

          <h1 className="
            text-4xl
            font-bold
            text-[#16215c]
          ">

            Farmer Dashboard

          </h1>

          <p className="
            text-gray-500
            mt-1
          ">

            Create and manage product batches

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
            px-5
            py-3
            rounded-2xl
            font-medium
          "
        >

          Dashboard

        </button>

      </div>


      {/* MESSAGE */}

      {
        message && (

          <div className={`
            mb-6
            p-4
            rounded-2xl
            text-sm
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


      {/* FORM */}

      <div className="
        bg-white
        border
        border-gray-200
        rounded-3xl
        p-8
        shadow-md
      ">

        <h2 className="
          text-3xl
          font-bold
          text-[#16215c]
          mb-8
        ">

          Create Product Batch

        </h2>


        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-5
        ">

          <div>

            <label className="text-sm text-gray-600">
              Product Name
            </label>

            <input
              type="text"
              value={productName}
              onChange={(e) =>
                setProductName(e.target.value)
              }
              className={inputStyle}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Crop Type
            </label>

            <input
              type="text"
              value={cropType}
              onChange={(e) =>
                setCropType(e.target.value)
              }
              className={inputStyle}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Quantity
            </label>

            <input
              type="text"
              value={quantity}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
              className={inputStyle}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Farm Location
            </label>

            <input
              type="text"
              value={farmLocation}
              onChange={(e) =>
                setFarmLocation(e.target.value)
              }
              className={inputStyle}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Seed Planting Date
            </label>

            <input
              type="date"
              value={seedPlantingDate}
              onChange={(e) =>
                setSeedPlantingDate(
                  e.target.value
                )
              }
              className={inputStyle}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Harvest Date
            </label>

            <input
              type="date"
              value={harvestDate}
              onChange={(e) =>
                setHarvestDate(
                  e.target.value
                )
              }
              className={inputStyle}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Growing Period
            </label>

            <input
              type="text"
              readOnly
              value={growingPeriod}
              className={`
                ${inputStyle}
                bg-gray-100
              `}
            />

          </div>


          <div>

            <label className="text-sm text-gray-600">
              Fertilizers Used
            </label>

            <input
              type="text"
              value={fertilizersUsed}
              onChange={(e) =>
                setFertilizersUsed(
                  e.target.value
                )
              }
              className={inputStyle}
            />

          </div>


          <div className="md:col-span-2">

            <label className="text-sm text-gray-600">
              Pesticides Used
            </label>

            <input
              type="text"
              value={pesticidesUsed}
              onChange={(e) =>
                setPesticidesUsed(
                  e.target.value
                )
              }
              className={inputStyle}
            />

          </div>

        </div>


        {/* NOTES */}

        <div className="mt-5">

          <label className="text-sm text-gray-600">
            Additional Notes
          </label>

          <textarea
            rows="4"
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
            className={`
              ${inputStyle}
              mt-1
            `}
          />

        </div>


        {/* BUTTON */}

        <button
          onClick={submitFarmerData}
          disabled={loading}
          className="
            mt-8
            bg-green-500
            hover:bg-green-600
            text-white
            px-6
            py-3
            rounded-2xl
            font-semibold
          "
        >

          {
            loading
              ? "Creating..."
              : "Create Batch"
          }

        </button>


        {/* GENERATED QR */}

        {
          generatedBatch && (

            <div className="
              mt-10
              border
              border-green-300
              bg-green-50
              rounded-3xl
              p-6
            ">

              <h3 className="
                text-2xl
                font-bold
                text-green-700
                mb-5
              ">

                Batch QR Code

              </h3>

              <div className="
                bg-white
                p-4
                border
                border-gray-200
                rounded-2xl
                w-fit
              ">

                <QRCode
                  value={qrLink}
                  size={220}
                />

              </div>

              <p className="
                mt-5
                text-gray-700
                text-lg
              ">

                Batch Number:

                <span className="
                  font-bold
                  ml-2
                  text-green-700
                ">

                  {generatedBatch}

                </span>

              </p>

            </div>

          )
        }

      </div>


      {/* PREVIOUS BATCHES */}

      <div className="mt-12">

        <div className="
          flex
          justify-between
          items-center
          mb-6
        ">

          <h2 className="
            text-3xl
            font-bold
            text-[#16215c]
          ">

            Previous Batches

          </h2>


          <input
            type="text"
            placeholder="Search batch"
            value={searchBatch}
            onChange={(e) =>
              setSearchBatch(e.target.value)
            }
            className="
              border
              border-gray-300
              rounded-xl
              px-4
              py-2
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
                  border
                  border-gray-200
                  shadow-md
                  p-6
                "
              >

                {/* PRODUCT HEADER */}

                <div className="
                  flex
                  justify-between
                  items-start
                  gap-4
                  mb-5
                ">

                  <div>

                    <h3 className="
                      text-2xl
                      font-bold
                      text-[#16215c]
                    ">

                      {item.product?.product_name}

                    </h3>

                    <p className="
                      text-gray-500
                      mt-1
                    ">

                      Batch:
                      {" "}
                      {item.product?.batch_number}

                    </p>

                  </div>


                  {/* STATUS */}

                  <div
                    className={`
                      px-4
                      py-2
                      rounded-xl
                      text-sm
                      font-bold

                      ${
                        item.retailer

                          ? "bg-green-100 text-green-700"

                          : "bg-yellow-100 text-yellow-700"
                      }
                    `}
                  >

                    {
                      item.retailer
                        ? "Verified"
                        : "Pending"
                    }

                  </div>

                </div>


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
                  grid
                  grid-cols-2
                  gap-4
                  text-sm
                  mb-6
                ">

                  <div className="
                    bg-gray-50
                    p-3
                    rounded-xl
                  ">

                    <p className="text-gray-500">
                      Crop Type
                    </p>

                    <p className="
                      font-semibold
                      text-gray-800
                      mt-1
                    ">

                      {item.product?.crop_type || "N/A"}

                    </p>

                  </div>


                  <div className="
                    bg-gray-50
                    p-3
                    rounded-xl
                  ">

                    <p className="text-gray-500">
                      Quantity
                    </p>

                    <p className="
                      font-semibold
                      text-gray-800
                      mt-1
                    ">

                      {item.product?.quantity || "N/A"}

                    </p>

                  </div>


                  <div className="
                    bg-gray-50
                    p-3
                    rounded-xl
                  ">

                    <p className="text-gray-500">
                      Current Stage
                    </p>

                    <p className="
                      font-semibold
                      text-gray-800
                      mt-1
                    ">

                      {item.product?.current_stage || "Pending"}

                    </p>

                  </div>


                  <div className="
                    bg-gray-50
                    p-3
                    rounded-xl
                  ">

                    <p className="text-gray-500">
                      Farmer
                    </p>

                    <p className="
                      font-semibold
                      text-gray-800
                      mt-1
                    ">

                      {item.farmer?.farmer_name || "N/A"}

                    </p>

                  </div>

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

                      alert("Batch Number Copied");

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

export default Farmer;