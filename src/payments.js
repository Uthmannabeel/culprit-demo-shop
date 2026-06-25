// Thin wrapper around our payment provider.
// The API key is read from the environment and required to charge cards.

export function createPaymentClient() {
  const apiKey = process.env.STRIPE_API_KEY;
  if (!apiKey) {
    throw new Error("STRIPE_API_KEY is not set — cannot initialise payment client");
  }
  return {
    async charge({ amount, currency, source }) {
      // (demo) pretend to call the provider with the configured key
      if (!source) throw new Error("missing payment source");
      return { id: "ch_demo_123", amount, currency, status: "succeeded" };
    },
  };
}
