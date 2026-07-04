import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    smoke: { executor: 'constant-vus', vus: 10, duration: '30s' },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  const base = __ENV.API_ORIGIN || 'http://localhost:3000';
  const response = http.get(`${base}/health/live`);
  check(response, { healthy: (value) => value.status === 200 });
  sleep(1);
}

export function familyHub() {
  const base = __ENV.API_ORIGIN || 'http://localhost:3000';
  const familyId = __ENV.FAMILY_ID;
  const token = __ENV.ACCESS_TOKEN;
  if (!familyId || !token) return;
  const response = http.get(`${base}/api/v1/family-hub/${familyId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  check(response, { 'family hub available': (value) => value.status === 200 });
}
