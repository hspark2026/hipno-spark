export default function Navbar() {
  return (
    <nav className="flex w-full min-w-0 flex-col items-center justify-between gap-3 px-3 py-4 shadow-md sm:flex-row sm:px-6">
      <a href="/" className="whitespace-nowrap text-xl font-bold text-[#F3E5AB]">HIPNO-SPARK</a>
      <div className="flex min-w-0 flex-wrap justify-center gap-x-5 gap-y-2 text-sm sm:text-base">
        <a href="/">Home</a>
        <a href="/amazon-catalogue">Shop</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </div>
    </nav>
  );
}
