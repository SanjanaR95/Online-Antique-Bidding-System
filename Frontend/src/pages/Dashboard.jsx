import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getAllAuctions, reset } from "../store/auction/auctionSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SingleAuction from "../components/SingleAuction";
import SearchLocationCategory from "../components/SearchLocationCategory";
import Loading from "../components/Loading";
import Pagination from "../components/Pagination";

const Dashboard = () => {
  const dispatch = useDispatch();
  const [auctionData, setAuctionData] = useState([]);

  const { auction, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auction
  );

  // Load auctions once
  useEffect(() => {
    dispatch(getAllAuctions());
  }, [dispatch]);

  // Sync to local state + toasts
  useEffect(() => {
    if (isSuccess && Array.isArray(auction)) {
      setAuctionData(auction);
    }
    if (isError && message) {
      toast.error(message, { autoClose: 1000 });
    }
  }, [auction, isSuccess, isError, message]);

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = (auctionData || []).slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const prevPage = () => setCurrentPage((p) => Math.max(1, p - 1));
  const nextPage = () =>
    setCurrentPage((p) =>
      p * itemsPerPage < (auctionData?.length || 0) ? p + 1 : p
    );

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#061224] text-[#7386a8]">
      <div>
        <SearchLocationCategory />
      </div>

      {isLoading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4 max-w-[1400px] mx-auto">
          {(currentItems || []).map((item) => (
            <SingleAuction
              key={item?._id}
              name={item?.name}
              startingPrice={item?.startingPrice}
              image={item?.image}
              endTime={item?.endTime}
              startTime={item?.startTime}
              id={item?._id}
              status={item?.status}
              sellerImage={item?.seller?.profilePicture}
              sellerName={item?.seller?.fullName}
              sellerId={item?.seller?._id}
              bidLength={item?.bids?.length}
              winnerFullName={item?.winner?.bidder?.fullName}
              winnerProfilePicture={item?.winner?.bidder?.profilePicture}
              winnerBidAmount={item?.winner?.bidAmount}
              winnerBidTime={item?.winner?.bidTime}
            />
          ))}
        </div>
      )}

      {Array.isArray(auctionData) && auctionData.length > 0 ? (
        <Pagination
          totalPosts={auctionData.length}
          postsPerPage={itemsPerPage}
          paginate={paginate}
          currentPage={currentPage}
          nextPage={nextPage}
          prevPage={prevPage}
        />
      ) : null}
    </div>
  );
};

export default Dashboard;
