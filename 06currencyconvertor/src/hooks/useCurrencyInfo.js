import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const curr = currency.toLowerCase();

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${curr}.json`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed");
        }
        return res.json();
      })
      .then((json) => {
        setData(json[curr]);
      })
      .catch((error) => {
        console.error("Currency API error:", error);
        setData({});
      });
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
