// PaypalReturn.jsx
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api";

export default function PaypalReturn() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const capture = async () => {
      const token = searchParams.get("token"); // PayPal order id
      const orderId = searchParams.get("orderId"); // our order id appended on create
      if (!token || !orderId) {
        alert("Missing PayPal token or orderId");
        navigate("/home");
        return;
      }

      try {
        const res = await api.post("/paypal/capture", null, {
          params: { paypalOrderId: token, orderId }
        });

        // on success redirect to order summary page
        navigate(`/order-summary/${orderId}`, { replace: true });
      } catch (e) {
        console.error("Capture failed", e);
        alert("Payment verification failed");
        navigate(`/order-summary/${orderId}`);
      }
    };

    capture();
  }, [searchParams, navigate]);

  return <div className="p-6">Verifying payment, please wait...</div>;
}
