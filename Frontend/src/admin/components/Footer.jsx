// src/admin/components/Footer.jsx
const AdminFooter = () => {
  return (
    <footer className="bg-footer-bg border-t border-border-info-color">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 text-sm text-body-text-color flex items-center justify-between">
        <p>© {new Date().getFullYear()} BidFair • Admin</p>
        <div className="opacity-80">Built for production</div>
      </div>
    </footer>
  );
};

export default AdminFooter;
