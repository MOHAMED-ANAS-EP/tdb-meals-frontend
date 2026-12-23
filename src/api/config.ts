const envFailureRate = Number(import.meta.env.VITE_MOCK_FAILURE_RATE);

export interface MockApiConfig {
  minLatencyMs: number;
  maxLatencyMs: number;
  failureRate: number;
}

const config: MockApiConfig = {
  minLatencyMs: 200,
  maxLatencyMs: 1000,
  failureRate:
    Number.isFinite(envFailureRate) && envFailureRate >= 0 && envFailureRate <= 1
      ? envFailureRate
      : 0.1,
};

type ConfigListener = (snapshot: Readonly<MockApiConfig>) => void;
const listeners = new Set<ConfigListener>();

function notify(): void {
  const snapshot = getMockApiConfig();
  listeners.forEach((listener) => listener(snapshot));
}

export function getMockApiConfig(): Readonly<MockApiConfig> {
  return { ...config };
}

export function setMockFailureRate(rate: number): void {
  if (!Number.isFinite(rate) || rate < 0 || rate > 1) {
    throw new RangeError('Failure rate must be a number between 0 and 1.');
  }
  config.failureRate = rate;
  notify();
}

export function setMockLatencyRange(minMs: number, maxMs: number): void {
  if (minMs < 0 || maxMs < minMs) {
    throw new RangeError('Invalid latency range.');
  }
  config.minLatencyMs = minMs;
  config.maxLatencyMs = maxMs;
  notify();
}

export function subscribeMockApiConfig(listener: ConfigListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
