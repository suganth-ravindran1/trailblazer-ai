import api from "./api";

export const getWeather = async (
  lat,
  lng
) => {
  const response = await api.get(
    `/api/weather?lat=${lat}&lng=${lng}`
  );

  return response.data;
};