

function Footer() {
  return (
    <>
    <footer className="w-full bg-gradient-to-r from-blue-800 via-blue-600 to-blue-400 text-white py-6 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 shadow-md">
            <span role="img" aria-label="employee" className="text-2xl text-blue-100">👔</span>
          </span>
          <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 bg-clip-text text-transparent text-xl font-extrabold tracking-wide">Employee Management</span>
        </div>
       
        <div className="text-xs text-blue-100">&copy; {new Date().getFullYear()} Employee Management. All rights reserved.</div>
      </div>
    </footer>
    </>
  );
}

export default Footer;
