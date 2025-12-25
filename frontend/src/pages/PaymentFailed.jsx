export default function PaymentFailed() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold text-red-600">Payment Failed ❌</h1>
      <p className="mt-4 text-lg">Your payment was cancelled or failed.</p>

      <a
        href="/my-orders"
        className="inline-block mt-6 bg-red-600 text-white px-4 py-2 rounded-lg"
      >
        Go Back
      </a>
    </div>
  );
}
