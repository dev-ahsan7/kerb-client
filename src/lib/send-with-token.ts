import { authClient } from './auth-client';

const API_URI = process.env.NEXT_PUBLIC_API_URI;

// Sends data to the Express server with the user's token
export const sendWithToken = async (method: string, path: string, body?: object) => {
  const { data } = await authClient.token();
  const response = await fetch(`${API_URI}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${data?.token}`,
    },
    body: JSON.stringify(body),
  }).catch(() => {
    throw new Error('Our server did not answer. Please try again in a moment.');
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
};
