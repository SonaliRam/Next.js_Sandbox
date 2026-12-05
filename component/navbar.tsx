import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <header className="flex items-center justify-between p-4 bg-gray-800 text-white">
        <div>
          <Link href="/">LOGO</Link>
        </div>
        <nav>
          <ul className="flex space-x-4 flex-direction: row">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/about/team">Team</Link>
            </li>
            <li>
              <Link href="/admin">Admin home</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
