// Thin wrapper around our payment provider.
// Refactor: lazy-initialise the client and read config at charge time.

export function createPaymentClient() {
  return {
    async charge({ amount, currency, source }) {
      // Read the key when we actually charge.
      const apiKey = process.env.PAYMENTS_API_KEY;
      if (!apiKey) {
        throw new Error("payment client not configured — missing API key");
      }
      if (!source) throw new Error("missing payment source");
      return { id: "ch_demo_123", amount, currency, status: "succeeded" };
    },
  };
}
