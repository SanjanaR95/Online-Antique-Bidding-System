import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getSingleAuctionById } from "../store/auction/auctionSlice";
import CountDownTimer from "../components/CountDownTimer.jsx";
import BidCard from "../components/BidCard";
import { placeABid } from "../store/bid/bidSlice";
import { toast } from "react-toastify";
import { sendNewBidNotification } from "../store/notification/notificationSlice";
import socket from "../socket";
import { getAllBidsForAuction } from "../store/bid/bidSlice";
import Loading from "../components/Loading";

const SingleAuctionDetail = ({ noPadding }) => {
  const [newBidAmount, setNewBidAmount] = useState("");
  const logInUser = JSON.parse(localStorage.getItem("user"));
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("description");
  const params = useParams();
  const dispatch = useDispatch();
  const { singleAuction } = useSelector((state) => state.auction);
  const { bids } = useSelector((state) => state.bid);
  const [auctionStarted, setAuctionStarted] = useState(false);
  const [singleAuctionData, setSingleAuctionData] = useState();
  const [auctionWinnerDetailData, setAuctionWinnerDetailData] = useState();
  const [bidsData, setBidsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load auction + bids
  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      dispatch(getSingleAuctionById(params?.id)),
      dispatch(getAllBidsForAuction(params?.id)),
    ]).finally(() => setIsLoading(false));
  }, [dispatch, params?.id]);

  // Keep local state in sync
  useEffect(() => {
    setBidsData(bids);
    setSingleAuctionData(singleAuction);
  }, [bids, singleAuction]);

  // Determine if auction is running
  useEffect(() => {
    const timer = setInterval(() => {
      if (!singleAuction) return;
      const now = Date.now();
      const start = new Date(singleAuction?.startTime).getTime();
      const end = new Date(singleAuction?.endTime).getTime();
      const running = now >= start && now <= end;
      setAuctionStarted(running);
    }, 1000);
    return () => clearInterval(timer);
  }, [singleAuction]);

  // Socket wiring (join auction room, receive events)
  useEffect(() => {
    if (!params?.id) return;

    socket.emit("joinAuction", params.id);

    const onWinnerSelected = (data) => {
      setAuctionStarted(false);
      setAuctionWinnerDetailData(data);
    };
    const onNewBidData = (data) => {
      setBidsData((prev) => [
        {
          _id: new Date().getTime(),
          bidder: { fullName: data.fullName, profilePicture: data.profilePicture },
          bidAmount: data.bidAmount,
          bidTime: data.bidTime,
          auction: data.auctionId,
        },
        ...prev,
      ]);
      setSingleAuctionData((prevState) => ({
        ...prevState,
        startingPrice: data.bidAmount,
      }));
    };

    socket.on("winnerSelected", onWinnerSelected);
    socket.on("newBidData", onNewBidData);

    return () => {
      socket.off("winnerSelected", onWinnerSelected);
      socket.off("newBidData", onNewBidData);
      socket.emit("leaveAuction", params.id);
    };
  }, [params?.id]);

  const handleWinner = () => {
    socket.emit("selectWinner", params?.id);
  };

  const placeBidHandle = async (e) => {
    e.preventDefault();
    if (user?.paymentVerified === false) {
      toast.info("Please verify your payment method to place a bid. Go to settings...");
      return;
    }

    const amount = Math.floor(Number(newBidAmount));
    if (!amount) return;

    const currentPrice = Number(singleAuctionData?.startingPrice) || 0;
    if (amount <= currentPrice) {
      toast.info("Bid amount should be greater than the current bid");
      return;
    }

    const auctionEnd = new Date(singleAuction?.endTime).getTime();
    if (auctionEnd < Date.now()) {
      toast.info("Auction time is over");
      return;
    }

    dispatch(placeABid({ id: params.id, amount }));
    setNewBidAmount("");

    socket.emit("newBid", {
      profilePicture: logInUser?.profilePicture,
      fullName: logInUser?.fullName,
      bidAmount: amount,
      bidTime: Date.now(),
      auctionId: params.id,
    });

    await socket.emit("sendNewBidNotification", {
      auctionId: params.id,
      type: "BID_PLACED",
      newBidAmount: amount,
      fullName: logInUser?.fullName,
      id: logInUser?._id,
    });

    setActiveTab("bids");
    dispatch(
      sendNewBidNotification({
        auctionId: params.id,
        type: "BID_PLACED",
        newBidAmount: amount,
      })
    );
  };

  if (isLoading) return <Loading />;

  return (
    <>
      <div
        className={`flex place-content-between py-10 px-5 lg:py-20 lg:px-10 items-start gap-7 flex-wrap md:flex-nowrap ${
          noPadding ? "lg:py-0 px-0" : "p-4"
        }`}
        id="item01"
      >
        <img
          className="rounded-xl md:max-w-[45%] w-full"
          src={singleAuction?.image}
          alt="product"
        />
        <div className="w-full flex gap-4 flex-col">
          <div>
            <h2 className="text-3xl font-extrabold text-white">{singleAuction?.name}</h2>

            <div className="pt-4 flex flex-row gap-4 flex-wrap text-body-text-color capitalize">
              <span className="px-4 py-1 border rounded-full border-border-info-color">
                {singleAuction?.category?.name}
              </span>
              <span className="px-4 py-1 border rounded-full border-border-info-color">
                {singleAuction?.location?.name}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-border-info-color">
            {/* Seller */}
            <div className="flex gap-8">
              <div id="author-item" className="text-heading-color">
                <span className="font-medium capitalize">Seller</span>
                <div id="author-info" className="flex items-center gap-2 pt-2">
                  <img
                    src={singleAuction?.seller?.profilePicture}
                    alt="avatar"
                    className="w-[45px] h-[45px] object-cover rounded-full"
                  />
                  <span className="font-medium">{singleAuction?.seller?.fullName}</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 pt-4 font-bold text-white">
              <button
                className={`px-5 py-2 rounded-xl ${
                  activeTab === "description" ? "bg-color-primary" : "bg-theme-bg2 text-body-text-color"
                }`}
                onClick={() => setActiveTab("description")}
              >
                Details
              </button>
              <button
                className={`px-5 py-2 rounded-xl ${
                  activeTab === "bids" ? "bg-color-primary" : "bg-theme-bg2 text-body-text-color"
                }`}
                onClick={() => setActiveTab("bids")}
              >
                Bids
              </button>
            </div>
          </div>

          <div>
            {/* Description */}
            <div
              id="description"
              className={`pt-4 border-t border-border-info-color ${
                activeTab === "description" ? "block" : "hidden"
              }`}
            >
              <h3 className="text-heading-color font-medium">Description</h3>
              <p className="text-body-text-color">{singleAuction?.description}</p>
            </div>

            {/* Bids */}
            <div
              id="bids"
              className={`pt-4 border-t border-border-info-color max-h-[250px] overflow-y-auto ${
                activeTab === "bids" ? "block" : "hidden"
              } no-scrollbar`}
            >
              {singleAuction?.bids?.length > 0 || bidsData.length > 0 ? (
                bidsData?.map((bid) => <BidCard key={bid._id} bid={bid} />)
              ) : (
                <h1 className="text-white">No bids yet</h1>
              )}
            </div>
          </div>

          {/* price & timer */}
          <div className="flex flex-col gap-4 pt-4 border-t border-border-info-color">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-2">
                <h3 className="text-heading-color font-medium">
                  {singleAuction?.bids?.length > 0 ? "Current Bid" : "Starting Price"}
                </h3>
                <p className="text-body-text-color">${singleAuctionData?.startingPrice}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-heading-color font-medium">Time</h3>
                <p className="text-body-text-color">
                  <CountDownTimer
                    startTime={singleAuction?.startTime}
                    endTime={singleAuction?.endTime}
                    id={singleAuction?._id}
                    Winner={handleWinner}
                  />
                </p>
              </div>
            </div>
          </div>

          {/* place a bid / winner */}
          <div className="flex flex-col gap-4 pt-4 border-t border-border-info-color">
            {singleAuction?.status === "over" || auctionWinnerDetailData ? (
              bidsData.length > 0 ? (
                <div>
                  <h1 className="font-bold text-white">Winner</h1>
                  <div className="flex sm:gap-10 items-center border mt-2 justify-between md:w-[80%] py-1 px-2 md:px-5 border-theme-bg-light rounded-full">
                    <div className="flex gap-4 items-center text-white">
                      <img
                        src={
                          auctionWinnerDetailData?.bidder?.profilePicture ||
                          singleAuction?.winner?.bidder?.profilePicture
                        }
                        alt="bidder"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex flex-col">
                        <span className="font-semibold">
                          {auctionWinnerDetailData?.bidder?.fullName ||
                            singleAuction?.winner?.bidder?.fullName}
                        </span>
                        <span className="text-xs text-body-text-color">
                          {new Date(
                            auctionWinnerDetailData?.bidTime || singleAuction?.winner?.bidTime
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="text-white">
                      Bid Amount : ${auctionWinnerDetailData?.bidAmount || singleAuction?.winner?.bidAmount}
                    </div>
                  </div>
                </div>
              ) : (
                <h1 className="text-white">No bids</h1>
              )
            ) : (
              auctionStarted && (
                <form className="flex justify-between flex-wrap gap-4 items-center" onSubmit={placeBidHandle}>
                  <input
                    type="number"
                    className="outline-none text-slate-300 px-3 py-4 rounded-xl bg-theme-bg2 border border-border-info-color focus:border-theme-color transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    placeholder="Enter your bid"
                    value={newBidAmount}
                    onChange={(e) => setNewBidAmount(e.target.value)}
                    required
                  />
                  {logInUser ? (
                    user?.paymentVerified ? (
                      <button
                        type="submit"
                        disabled={singleAuction?.seller?._id === logInUser?._id || !auctionStarted}
                        className={`py-2 px-4 rounded-lg text-white ${
                          singleAuction?.seller?._id === logInUser?._id
                            ? "bg-theme-bg2 text-body-text-color cursor-not-allowed border border-border-info-color"
                            : "bg-color-primary border cursor-pointer hover:bg-color-danger"
                        } ${!auctionStarted ? "bg-theme-bg2 text-body-text-color" : ""}`}
                      >
                        Place Bid
                      </button>
                    ) : (
                      <Link to="/user-profile/payment-method" className="bg-color-primary py-2 px-4 rounded-lg cursor-pointer text-white">
                        Attach Payment Method to Bid
                      </Link>
                    )
                  ) : (
                    <Link to="/login" className="bg-color-primary py-2 px-4 rounded-lg cursor-pointer text-white">
                      Place Bid
                    </Link>
                  )}
                </form>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleAuctionDetail;
