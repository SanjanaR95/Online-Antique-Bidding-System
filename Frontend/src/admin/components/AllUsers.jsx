import { RiUserAddFill, RiVerifiedBadgeFill } from "react-icons/ri";
import { MdSkipPrevious, MdSkipNext } from "react-icons/md";
import { FaShop } from "react-icons/fa6";
import { FaUsers, FaCaretUp, FaCaretDown, FaCaretRight, FaCaretLeft, FaEye, FaRegEdit, FaCartPlus } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllUsers, deleteUserById, getTopSellers } from "../../store/user/userSlice";
import { useTable, useSortBy, usePagination, useFilters } from "react-table";
import { Link } from "react-router-dom";
import "chart.js/auto"; // side-effect import so charts work without unused vars
import { Doughnut, Line } from "react-chartjs-2";

const AllUsers = () => {
  const dispatch = useDispatch();
  const { allUser, topSellers } = useSelector((state) => state.user);

  const [filterInput, setFilterInput] = useState("");
  const [filterField, setFilterField] = useState("fullName");

  const handleFilterChange = (e) => {
    const value = e.target.value || undefined;
    setFilter(filterField, value);
    setFilterInput(value);
  };

  const handleDeleteUser = (id) => {
    dispatch(deleteUserById(id)).then(() => {
      dispatch(getAllUsers());
    });
  };

  const columns = React.useMemo(
    () => [
      {
        Header: "Picture",
        accessor: "profilePicture",
        Cell: ({ value, row }) => (
          <img
            src={value}
            alt={row?.original?.fullName || "Profile"}
            style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 8 }}
          />
        ),
      },
      {
        Header: "Name",
        accessor: "fullName",
      },
      {
        Header: "Type",
        accessor: "userType",
        Cell: ({ value }) => <span className="capitalize">{value}</span>,
      },
      {
        Header: "Verified",
        accessor: "paymentVerified",
        Cell: ({ value }) => (
          <span
            className={`py-1 px-2 border rounded-lg ${
              value === "Unverified"
                ? "text-orange-500 border-orange-500"
                : value === "Verified"
                ? "text-green-500 border-green-500"
                : ""
            }`}
          >
            {value}
          </span>
        ),
      },
      {
        Header: "Actions",
        accessor: "actions",
        Cell: ({ row: { original } }) => (
          <div className="flex gap-2">
            <Link to={`/admin/users/profile/${original.actions}`}>
              <FaEye
                size={38}
                className="inline mt-[-3px] text-theme-color hover:text-white hover:bg-theme-color rounded-lg border-2 border-theme-color px-2 py-[5px] transition-all"
              />
            </Link>
            <button onClick={() => handleDeleteUser(original.actions)}>
              <MdDeleteForever
                size={38}
                className="inline mt-[-3px] text-color-danger hover:text-white hover:bg-color-danger rounded-lg border-2 border-color-danger px-[6px] py-[3px] transition-all"
              />
            </button>
            <Link to={`/admin/users/edit/${original.actions}`}>
              <FaRegEdit
                size={38}
                className="inline mt-[-3px] text-theme-color hover:text-white hover:bg-theme-color rounded-lg border-2 border-theme-color px-2 py-[5px] transition-all"
              />
            </Link>
          </div>
        ),
      },
    ],
    [] // static columns
  );

  useEffect(() => {
    dispatch(getAllUsers());
    dispatch(getTopSellers());
  }, [dispatch]);

  const data = React.useMemo(
    () =>
      Array.isArray(allUser?.data)
        ? allUser.data.map((user) => ({
            profilePicture: user.profilePicture,
            fullName: user.fullName,
            userType: user.userType,
            paymentVerified: user.paymentVerified === false ? "Unverified" : "Verified",
            actions: user._id,
          }))
        : [],
    [allUser]
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    nextPage,
    previousPage,
    canPreviousPage,
    canNextPage,
    state: { pageIndex, pageSize },
    pageCount,
    gotoPage,
    setPageSize,
    setFilter,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageSize: 8 },
    },
    useFilters,
    useSortBy,
    usePagination
  );

  const totalUsers = allUser?.data?.length || 0;
  const totalSellers = allUser?.data?.filter((u) => u.userType === "seller")?.length || 0;
  const totalBuyers = allUser?.data?.filter((u) => u.userType === "user")?.length || 0;
  const totalVerifiedUsers = allUser?.data?.filter((u) => u.paymentVerified === true)?.length || 0;

  const newUsersThisWeek =
    allUser?.data?.filter(
      (u) => new Date(u.createdAt).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
    )?.length || 0;

  // Build monthly counts for Jan–Dec
  const userCreatedAt = new Array(12).fill(0);
  (allUser?.data || []).forEach((u) => {
    const m = new Date(u.createdAt).getMonth();
    if (m >= 0 && m < 12) userCreatedAt[m] += 1;
  });

  return (
    <div className="px-7 py-4 w-full bg-theme-bg text-slate-300 rounded-2xl">
      <h2 className="text-white font-bold text-xl border-b border-border-info-color pb-3 mb-5">
        Users
      </h2>

      {/* KPI cards */}
      <div className="text-white grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 [&>div]:border [&>div]:rounded-lg [&>div]:bg-theme-bg2 [&>div]:border-border-info-color hover:[&>div]:border-theme-color [&>div]:p-5 [&>div]:transition-all">
        <div className="flex justify-between">
          <div>
            <div className="text-4xl text-color-primary font-bold">{totalUsers}</div>
            <h1 className="md:text-lg font-semibold">All Users</h1>
          </div>
          <FaUsers size={36} className="bg-blue-500 rounded-full p-2" />
        </div>

        <div className="flex justify-between">
          <div>
            <span className="text-4xl text-color-primary font-bold">{totalSellers}</span>
            <div className="md:text-lg font-semibold">Sellers</div>
          </div>
          <FaShop size={36} className="bg-yellow-600 rounded-full p-2" />
        </div>

        <div className="flex justify-between">
          <div>
            <span className="text-4xl text-color-primary font-bold">{newUsersThisWeek}</span>
            <div className="md:text-lg font-semibold">
              New Users
              <p className="text-[10px] text-color-primary mt-[-7px]">within this week</p>
            </div>
          </div>
          <RiUserAddFill size={36} className="bg-green-600 rounded-full p-2" />
        </div>

        <div className="flex justify-between">
          <div>
            <span className="text-4xl text-theme-color font-bold">{totalBuyers}</span>
            <div className="md:text-lg font-semibold">Buyers</div>
          </div>
          <FaCartPlus size={36} className="bg-teal-500 rounded-full p-2" />
        </div>

        <div className="flex justify-between">
          <div>
            <span className="text-4xl text-theme-color font-bold">{totalVerifiedUsers}</span>
            <div className="md:text-lg font-semibold">Verified Users</div>
          </div>
          <RiVerifiedBadgeFill size={36} className="bg-sky-500 rounded-full p-1" />
        </div>
      </div>

      {/* Charts */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row">
        <div className="bg-theme-bg2 border w-full lg:max-w-[400px] border-border-info-color rounded-lg flex justify-center items-center py-4">
          <div className="max-w-[400px] w-full">
            <Doughnut
              data={{
                labels: ["Sellers", "Buyers"],
                datasets: [
                  {
                    data: [totalSellers, totalBuyers],
                    backgroundColor: ["rgb(255, 99, 132)", "rgb(54, 162, 235)"],
                  },
                ],
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: "top",
                    labels: { color: "white" },
                  },
                  title: { display: true, text: "User Base", color: "white" },
                },
              }}
            />
          </div>
        </div>

        <div className="flex-1 flex w-full justify-center items-center bg-theme-bg2 border border-border-info-color rounded-lg py-4">
          <div className="w-full max-w-[900px]">
            <Line
              data={{
                labels: [
                  "January",
                  "February",
                  "March",
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                ],
                datasets: [
                  {
                    label: "Total Users",
                    data: userCreatedAt,
                    fill: false,
                    backgroundColor: "rgb(75, 192, 192)",
                    borderColor: "rgba(75, 192, 192, 0.2)",
                  },
                ],
              }}
              options={{
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1, color: "white" },
                  },
                  x: { ticks: { color: "white" } },
                },
                plugins: {
                  legend: { labels: { color: "white" } },
                  title: { display: true, text: "User Growth Over Time", color: "white" },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <>
        <div className="mt-12">
          <div className="flex flex-col md:flex-row gap-4">
            <select
              className="outline-none bg-theme-bg2 rounded-xl px-3 py-3 cursor-pointer border border-border-info-color focus:border-theme-color transition-all"
              value={filterField}
              onChange={(e) => setFilterField(e.target.value)}
            >
              <option value="fullName">Select a field</option>
              <option value="fullName">Name</option>
              <option value="userType">Type</option>
              <option value="paymentVerified">Verified</option>
            </select>

            <input
              className="outline-none w-full md:w-[200px] bg-theme-bg2 rounded-xl px-3 py-3 border border-border-info-color focus:border-theme-color transition-all"
              value={filterInput}
              onChange={handleFilterChange}
              placeholder="Search name"
            />
          </div>

          <div className="overflow-auto px-4 rounded-2xl border border-border-info-color mt-4 max-h-[500px]">
            <table
              {...getTableProps()}
              className="text-left whitespace-nowrap w-full border-separate border-spacing-x-0 border-spacing-y-4"
            >
              <thead className="sticky top-0 bg-theme-bg table-header-group">
                {headerGroups.map((headerGroup, headerGroupIndex) => (
                  <tr className="table-row" {...headerGroup.getHeaderGroupProps()} key={headerGroupIndex}>
                    {headerGroup.headers.map((column, i) => (
                      <th
                        {...column.getHeaderProps(column.getSortByToggleProps())}
                        key={i}
                        className="p-2 pr-5 select-none first:rounded-l-lg last:rounded-r-lg border-b border-border-info-color hover:bg-theme-bg2 transition-all"
                      >
                        <div className="flex gap-4">
                          {column.render("Header")}
                          <span>
                            {column.isSorted ? (column.isSortedDesc ? <FaCaretDown size={24} className="mt-[-2px]" /> : <FaCaretUp size={24} />) : null}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>

              <tbody className="table-row-group" {...getTableBodyProps()}>
                {page.map((row, i) => {
                  prepareRow(row);
                  const rowProps = row.getRowProps();
                  return (
                    <tr {...rowProps} key={i} className="border">
                      {row.cells.map((cell, j) => {
                        const cellProps = cell.getCellProps();
                        return (
                          <td
                            className="pl-2 pr-5 border-b border-border-info-color pb-2"
                            {...cellProps}
                            key={`${i}-${j}`}
                          >
                            {cell.render("Cell")}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-4 my-4 items-center md:button:px-4 md:button:py-2 button:px-2 button:py-1 button:rounded-lg">
          <div className="flex justify-center items-center gap-4">
            <button
              className={`bg-[#00A3FF] hover:bg-color-danger text-white transition-all ${
                pageIndex === 0 ? "bg-gray-500 hover:bg-gray-500" : ""
              }`}
              onClick={() => gotoPage(0)}
              disabled={pageIndex === 0}
              title="First page"
            >
              <MdSkipPrevious size={18} />
            </button>

            <button
              onClick={() => previousPage()}
              disabled={!canPreviousPage}
              className={`bg-[#00A3FF] hover:bg-color-danger text-white transition-all ${
                !canPreviousPage ? "bg-gray-500 hover:bg-gray-500" : ""
              }`}
              title="Previous page"
            >
              <FaCaretLeft size={18} />
            </button>

            <span className="text-slate-300">
              Page <strong>{pageIndex + 1}</strong> of <strong>{pageCount}</strong>
            </span>

            <button
              onClick={() => nextPage()}
              disabled={!canNextPage}
              className={`bg-[#00A3FF] hover:bg-color-danger text-white transition-all ${
                !canNextPage ? "bg-gray-500 hover:bg-gray-500" : ""
              }`}
              title="Next page"
            >
              <FaCaretRight size={18} />
            </button>

            <button
              className={`bg-[#00A3FF] hover:bg-color-danger text-white transition-all ${
                pageIndex === pageCount - 1 || pageCount === 0 ? "bg-gray-500 hover:bg-gray-500" : ""
              }`}
              onClick={() => gotoPage(pageCount - 1)}
              disabled={pageCount === 0 || pageIndex === pageCount - 1}
              title="Last page"
            >
              <MdSkipNext size={18} />
            </button>
          </div>

          <select
            className="outline-none hidden md:block bg-theme-bg2 rounded-xl px-4 py-3 cursor-pointer border border-border-info-color focus:border-theme-color transition-all"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            {[8, 12, 16, 20, 24, 28, 32, 36, 40].map((ps) => (
              <option key={ps} value={ps}>
                Show {ps}
              </option>
            ))}
          </select>
        </div>
      </>

      {/* Top sellers */}
      <div className="text-white mt-10">
        <h2 className="text-white font-bold text-xl border-b border-border-info-color pb-3 mb-5">
          Top Sellers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 bg-theme-bg2 rounded-lg p-4">
          {(topSellers || []).map((seller) => (
            <div className="w-full bg-theme-bg-light p-4 rounded-lg" key={seller._id}>
              <img className="w-[50px] md:w-full rounded-lg" src={seller.profilePicture} alt={seller.fullName} />
              <h2 className="text-lg font-semibold my-2">{seller.fullName}</h2>
              <div className="[&>*]:border-b [&>*]:border-border-info-color">
                <p>
                  Total Auctions: <span className="text-theme-color">{seller.totalAuctions}</span>
                </p>
                <p>
                  Successful: <span className="text-theme-color">{seller.paidAuctions}</span>
                </p>
              </div>
            </div>
          ))}
          {(!topSellers || topSellers.length === 0) && (
            <div className="col-span-full text-body-text-color">No sellers to display.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllUsers;
