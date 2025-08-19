import SideContent from "./SideContent";
import { Profile } from "../Icons/Profile";
import { Webinars } from "../Icons/WebinarIcon";
import { Billings } from "../Icons/Billingicon";
import { Settings } from "../Icons/SettingsIcon";
import { UserManagement } from "../Icons/UmIcon";
const Sidebar = ({ StartIcon, name, ProfileImage }) => {
  return (
    <div className="h-screen w-[206px] bg-white border-white rounded-md outline-none ">
      <div className="flex  items-center text-white bg-blue-950 p-2 ">
        <div className="p-2 ">{StartIcon}</div>
        <div>{name}</div>
        {/* <div className="rounded-md  flex justify-end">{ProfileImage}</div> */}
      </div>

      <div className="items-center mt-2 pt-4 cursor-pointer">
        <SideContent logo={<Profile />} name={"Home"} />
        <SideContent logo={<Webinars />} name={"Webinars"} />
        <SideContent logo={<Billings/>} name={"Billings"} />
        <SideContent logo={<UserManagement/>} name={"User Managment"} />
        <SideContent logo={<Settings/>} name={"Settings"} />
      </div>
    </div>
  );
};

export default Sidebar;
