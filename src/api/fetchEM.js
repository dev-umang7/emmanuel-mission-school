import axios from "axios";

export const BaseURL = "https://ebe.emmanuelmissionschool.org";

const instance = axios.create({
  baseURL: BaseURL,
});

export const clientGET = (url) => {
  return async (_, { rejectWithValue }) => {
    try {
      let response = await instance.get(url);
      return response.data;
    } catch (error) {
      // Reject instead of returning the error as a "successful" payload
      return rejectWithValue(error?.message || "Request failed");
    }
  };
};
