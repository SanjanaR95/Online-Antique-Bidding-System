// Frontend/src/components/Pagination.jsx

const Pagination = (props) => {
  // Legacy props
  const legacyTotalPosts = props.totalPosts;
  const legacyPostsPerPage = props.postsPerPage;
  const legacyCurrentPage = props.currentPage ?? 1;
  const legacyPaginate = props.paginate;
  const legacyPrev = props.prevPage;
  const legacyNext = props.nextPage;

  // New props
  const newTotalPages = props.totalPages;
  const newCurrentPage = props.currentPage ?? 1;
  const onPageChange = props.onPageChange;

  let totalPages = 1;
  let currentPage = newCurrentPage;

  if (typeof newTotalPages === "number") {
    totalPages = Math.max(1, newTotalPages);
  } else if (
    typeof legacyTotalPosts === "number" &&
    typeof legacyPostsPerPage === "number" &&
    legacyPostsPerPage > 0
  ) {
    totalPages = Math.max(1, Math.ceil(legacyTotalPosts / legacyPostsPerPage));
  }

  const go = (p) => {
    if (p < 1 || p > totalPages || p === currentPage) return;
    if (typeof onPageChange === "function") onPageChange(p);
    if (typeof legacyPaginate === "function") legacyPaginate(p);
  };

  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => (legacyPrev ? legacyPrev() : go(currentPage - 1))}
        className="px-3 py-1 rounded-xl border border-border-info-color text-sm text-body-text-color hover:text-theme-color disabled:opacity-50"
        disabled={currentPage === 1}
      >
        Prev
      </button>

      <div className="flex items-center gap-1">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => go(p)}
            className={[
              "px-3 py-1 rounded-xl text-sm",
              p === currentPage
                ? "bg-theme-color text-white"
                : "border border-border-info-color text-body-text-color hover:text-theme-color",
            ].join(" ")}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        onClick={() => (legacyNext ? legacyNext() : go(currentPage + 1))}
        className="px-3 py-1 rounded-xl border border-border-info-color text-sm text-body-text-color hover:text-theme-color disabled:opacity-50"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
