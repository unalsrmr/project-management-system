import { Outlet } from "react-router-dom";

type HomePageProps = {
  role: string | null;
};

function HomePage({ role }: HomePageProps) {
  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <div className="content-wrapper p-3 border rounded">
        {/* Buraya child route'lar render olacak */}
        <Outlet />
      </div>
    </div>
  );
}

export default HomePage;
