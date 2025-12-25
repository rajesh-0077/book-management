import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      const orderId = params.get("orderId");
      const paymentId = params.get("paymentId");
      const payerId = params.get("PayerID");

      if (!orderId || !paymentId || !payerId) {
        alert("Invalid payment response");
        navigate("/home");
        return;
      }

      const res = await api.get(`/paypal/success`, {
        params: { orderId, paymentId, PayerID: payerId },
      });

      if (res.data.status === "success") {
        navigate(`/order-summary/${orderId}`);
      } else {
        alert("Payment failed");
        navigate(`/home`);
      }
    };

    verify();
  }, []);

  return <p className="p-6">Verifying payment...</p>;
}
