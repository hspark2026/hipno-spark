export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md">
      <a href="/" className="text-xl font-bold">HIPNO-SPARK</a>

      <div className="space-x-4">
        <a href="/">Home</a>
        <a href="/amazon-catalogue">Shop</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </div>
    </nav>
  );
}
