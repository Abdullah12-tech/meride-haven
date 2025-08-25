const Header = () => {
  return (
    <header className="flex  justify-between items-center px-6 py-4 border-b bg-white">
      {/* Title */}
      <h1 className="text-lg font-semibold">MERIDE HAVEN</h1>

      {/* Date */}
      <span className="text-sm text-gray-600">
        {new Date().toDateString()}
      </span>
    </header>
  );
};

export default Header;
