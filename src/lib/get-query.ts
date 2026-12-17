type Params = Record<string, string | string[] | undefined>;

// Turns the page's search params into a query string for the server
export const getQuery = (params: Params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === 'string') query.set(key, value);
  });
  return query.toString();
};
