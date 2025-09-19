

function Login() {
  
    return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-300 to-blue-500">
  <form className="bg-white/80 rounded-2xl shadow-xl p-8 max-w-md w-full">
    <h2 className="text-3xl font-extrabold text-blue-800 mb-6 text-center">Login</h2>
    <div className="mb-4">
      <label htmlFor="email" className="block text-blue-700 font-semibold mb-2">Email</label>
      <input type="email" id="email" name="email" required className="w-full px-4 py-2 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Enter your email" />
    </div>
    <div className="mb-6">
      <label htmlFor="password" className="block text-blue-700 font-semibold mb-2">Password</label>
      <input type="password" id="password" name="password" required className="w-full px-4 py-2 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Enter your password" />
    </div>
    <button type="submit" class="w-full py-3 rounded-lg bg-blue-700 text-white font-semibold hover:bg-blue-800 transition">Login</button>
  </form>
</div>
    
    
    </>
  );
}

export default Login;
