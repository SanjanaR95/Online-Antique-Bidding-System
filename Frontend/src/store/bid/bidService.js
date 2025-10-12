import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const placeABid = async (data) => {
  const response = await axios.post(`${API_URL}/bids/${data.id}`, { amount: data.amount }, { withCredentials: true });
  return response.data;
};

export const getBidsAuctionsByUser = async () => {
  const response = await axios.get(`${API_URL}/auctions/user-bids`, { withCredentials: true });
  return response.data;
};

export const getAllBidsForAuction = async (id) => {
  const response = await axios.get(`${API_URL}/bids/get-all-bids/${id}`, { withCredentials: true });
  return response.data;
};

const bidService = {
  placeABid,
  getAllBidsForAuction,
  getBidsAuctionsByUser
};

export default bidService;
