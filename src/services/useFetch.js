import { useEffect, useState } from "react";

// Runs an API request once and tracks loading and error
export function useFetch(request) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request()
      .then((res) => setData(res.data))
      .catch(() => setError("Could not load data. Check that the API is running."))
      .finally(() => setLoading(false));
  }, []);

  return { data, setData, error, loading };
}
