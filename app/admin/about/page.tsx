import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About us",
  description: "this is about us page",
};

const about = () => {
  return (
    <div>
      <h1>About Us page for admin</h1>
    </div>
  );
};
export default about;
