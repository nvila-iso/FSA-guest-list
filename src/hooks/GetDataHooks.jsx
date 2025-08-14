import { useEffect, useState } from "react";

export const GetDataHooks = (url) => {
  const [isLoading, setIsLoading] = useState(false);
  const [guests, setGuests] = useState([]);

  const getData = async () => {
    try {
      const result = await fetch(url);
      const data = await result.json();
      setGuests(data.data);
    } catch (error) {
      console.log(`ERROR: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [url]);
  return { isLoading, guests };
};
