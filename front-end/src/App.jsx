import { useRoutes } from "react-router";
import Header from "./components/main/Header";
import SideBar from "./components/main/Sidebar";
import routes from "./routes";

const App = () => {

  const router = useRoutes(routes)

  return (
    <>
      <div className="font-morabba flex items-start">
        <SideBar />
        <div className="mx-4 my-3 w-full mr-64">
          <Header />
          { router }
        </div>
      </div>
    </>
  );
}

export default App;
