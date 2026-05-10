import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";

function Scanner() {

  const navigate = useNavigate();

  useEffect(() => {

    let html5QrCode;

    const startScanner = async () => {

      try {

        html5QrCode =
          new Html5Qrcode("reader");

        // =====================================
        // GET CAMERAS
        // =====================================

        const devices =
          await Html5Qrcode.getCameras();

        if (
          !devices ||
          devices.length === 0
        ) {

          alert(
            "No camera device found"
          );

          return;

        }

        // =====================================
        // USE FIRST CAMERA
        // =====================================

        const cameraId =
          devices[0].id;

        await html5QrCode.start(

          cameraId,

          {
            fps: 10,

            qrbox: {
              width: 250,
              height: 250,
            },

            aspectRatio: 1,
          },

          // ===================================
          // SUCCESS
          // ===================================

          async (decodedText) => {

            try {

              const parts =
                decodedText.split("/");

              const batchNumber =
                parts[parts.length - 1];

              localStorage.setItem(
                "scannedBatchNumber",
                batchNumber
              );

              if (
                html5QrCode &&
                html5QrCode.isScanning
              ) {

                await html5QrCode.stop();

              }

              const user =
                JSON.parse(
                  localStorage.getItem("user")
                );

              const role =
                user?.role;

              // ===============================
              // REDIRECT
              // ===============================

              if (role === "processor") {

                navigate("/processor");

              }

              else if (
                role === "transport"
              ) {

                navigate("/transport");

              }

              else if (
                role === "retailer"
              ) {

                navigate("/retailer");

              }

              else {

                navigate(
                  `/consumer/${batchNumber}`
                );

              }

            }

            catch (error) {

              console.log(error);

            }

          },

          // ===================================
          // ERROR
          // ===================================

          (errorMessage) => {

            // ignore scan errors

          }

        );

      }

      catch (error) {

        console.log(error);

        alert(
          "Camera could not start. Close other apps using webcam."
        );

      }

    };

    startScanner();

    // =======================================
    // CLEANUP
    // =======================================

    return () => {

      if (
        html5QrCode &&
        html5QrCode.isScanning
      ) {

        html5QrCode
          .stop()
          .catch(() => {});

      }

    };

  }, []);


  return (

    <div className="
      min-h-screen
      bg-[#f4f7ff]
      flex
      items-center
      justify-center
      px-4
    ">

      <div className="
        bg-white
        border
        border-gray-200
        shadow-xl
        rounded-3xl
        p-8
        w-full
        max-w-xl
      ">

        {/* ================================ */}
        {/* TITLE */}
        {/* ================================ */}

        <div className="text-center mb-8">

          <h1 className="
            text-4xl
            font-bold
            text-[#16215c]
            mb-3
          ">

            Scan Product QR

          </h1>

          <p className="
            text-gray-500
            text-lg
          ">

            Scan QR code to continue tracking

          </p>

        </div>


        {/* ================================ */}
        {/* SCANNER */}
        {/* ================================ */}

        <div className="
          bg-gray-100
          border
          border-gray-300
          rounded-3xl
          overflow-hidden
          p-4
        ">

          <div id="reader"></div>

        </div>


        {/* ================================ */}
        {/* HELP */}
        {/* ================================ */}

        <div className="
          mt-6
          text-center
          text-gray-500
        ">

          Allow camera permission to scan QR code

        </div>

      </div>

    </div>

  );

}

export default Scanner;