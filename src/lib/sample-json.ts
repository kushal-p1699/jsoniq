export const SAMPLE_JSON = JSON.stringify(
  {
    service: "jsoniq-api",
    version: "1.4.0",
    status: "operational",
    privacy: {
      processing: "local-only",
      storesUserData: false,
      uploadsPayload: false,
    },
    features: ["format", "validate", "minify", "syntax-highlighting", "folding"],
    limits: {
      indentOptions: [2, 4, "tab"],
      maxRecommendedMb: 10,
      timeoutMs: null,
    },
    maintainers: [
      { name: "Alice Chen", role: "maintainer", active: true },
      { name: "Devon Patel", role: "contributor", active: true },
    ],
    metrics: {
      latencyP50Ms: 0.4,
      latencyP99Ms: 3.2,
      uptimePercent: 99.99,
    },
  },
  null,
  2
);
