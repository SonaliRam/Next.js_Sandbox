import Link from "next/link";

const AdminNavbar = () => {
  return (
    <>
      <header className="flex items-center justify-between p-4 bg-blue-500 text-white">
        <div>
          <Link href="/admin">LOGO</Link>
        </div>
        <nav>
          <ul className="flex space-x-4 flex-direction: row">
            <li>
              <Link href="/admin">Home</Link>
            </li>
            <li>
              <Link href="/admin/about">About</Link>
            </li>
            <li>
              <Link href="/admin/about/team">Team</Link>
            </li>
            <li>
              <Link href="/">User home</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default AdminNavbar;
