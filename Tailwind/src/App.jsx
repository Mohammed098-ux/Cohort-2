import { ScreenIcon } from "./icon/ScreenIcon";
import React from "react";
function App() {
  return (
    <>
      <div className="bg-[#002b5b] w-screen h-screen ">
        <div className="flex justify-center pt-15">
          <div className="mr-2 items-center">
            <ScreenIcon />
          </div>
          <div>
            <h2 className="text-2xl text-[#36c6c0] flex">
              Webinar<p className="text-white text-2xl">.gg</p>
            </h2>
          </div>
        </div>
        <div className="text-white text-center pt-18 text-2xl font-bold">
          Verify Your Age
        </div>
        <p className="text-gray-600 pt-8 text-center">
          Please confirm your birth year. This data will not be strored.
        </p>
        <div className="flex justify-center">
          <input
            className="rounded-md outline-none border-[#19406a] bg-[#19406a]  text-[#8094ad] mt-6 p-2 "
            type="text"
            placeholder="Your Birth Year" 
          />
        </div>
          <div className="flex justify-center">
            <div className="rounded-md transition-transform  text-center cursor-pointer hover:bg-[#36c6c0] m-4 p-2 w-50 text-white font-bold bg-gray-400">
              Continue
            </div>
          </div>
        
      </div>
    </>
  );
}

export default App;
