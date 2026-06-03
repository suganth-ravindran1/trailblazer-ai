import api from "./api";

export const getHotels = async (city) => {
  const response = await api.get(
    `/api/hotels/${city.toLowerCase()}`
  );

  return response.data;
};