// Frontend/src/components/Loading.jsx
const Loading = ({ label = "Loading...", className = "" }) => {
  return (
    <div className={`w-full flex items-center justify-center py-10 ${className}`}>
      <div className="flex items-center gap-3">
        <span
          className="inline-block h-6 w-6 rounded-full border-2 border-theme-color border-t-transparent animate-spin"
          aria-label="loading"
        />
        <span className="text-body-text-color text-sm">{label}</span>
      </div>
    </div>
  );
};

export default Loading;
