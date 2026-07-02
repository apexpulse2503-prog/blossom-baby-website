import http from 'k6/http';
import { check, sleep } from 'k6';

// Run against a deliberately configured non-production target:
// k6 run -e BASE_URL=http://localhost:3000 apps/api/load/k6-production-smoke.js
export const options = {
  scenarios: {
    public_read: { executor: 'ramping-vus', startVUs: 0, stages: [{ duration: '30s', target: 100 }, { duration: '60s', target: 100 }, { duration: '15s', target: 0 }] },
    scale_preparation: { executor: 'constant-arrival-rate', startTime: '110s', rate: 50, timeUnit: '1s', duration: '60s', preAllocatedVUs: 100, maxVUs: 500 },
  },
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<750'] },
};

const baseUrl = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  const health = http.get(`${baseUrl}/health`);
  check(health, { 'health is available': (response) => response.status === 200 || response.status === 503 });
  const live = http.get(`${baseUrl}/health/live`);
  check(live, { 'liveness is 200': (response) => response.status === 200 });
  const articles = http.get(`${baseUrl}/api/v1/articles?limit=20`);
  check(articles, { 'article list does not fail': (response) => response.status < 500 });
  sleep(1);
}
