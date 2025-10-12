export const socketIoConnectioin = (io) => {
  io.on("connection", (socket) => {
    // Optional: log connections for visibility
    console.log("🔌 socket connected:", socket.id);

    // Client can join a personal room using their user _id
    socket.on("joinAuction", (userId) => {
      if (userId) {
        socket.join(String(userId));
      }
    });

    // Broadcast new bids to everyone (your frontend already listens for 'newBidData')
    socket.on("newBid", (payload) => {
      io.emit("newBidData", payload);
    });

    // Winner selection broadcast
    socket.on("selectWinner", (auctionId) => {
      if (auctionId) io.emit("winnerSelected", { auctionId });
    });

    // Notify a specific user by id
    socket.on("sendNewBidNotification", (data) => {
      if (data?.id) io.to(String(data.id)).emit("newUserJoined", data);
    });

    socket.on("disconnect", () => {
      console.log("🔌 socket disconnected:", socket.id);
    });
  });
};
