import "./App.css";
import Sidebar from "./components/Sidebar";
import { ScreenIcon } from "./Icons/ScreenIcon";
import { Profile } from "./Icons/Profile";
import MainElement from './components/Main'
function App() {
  return (
    <div className="flex">
      <div className="transition-all duration-300 md:w-206 w-0 delay-100 ease-in-out">
        <Sidebar
          StartIcon={<ScreenIcon />}
          name={"Webinar.gg"}
          ProfileImage={<Profile />}
        />
      </div>
      <div className="flex-1 h-screen bg-gray-50">
        <MainElement/>
      </div>
    </div>
  );
}

export default App;
