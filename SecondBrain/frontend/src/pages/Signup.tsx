import Button from "../components/Button";
import Input from "../components/Input";
import React, { useRef } from "react";

const Signup = () => {

    const usernameRef = useRef<any>();
    const passwordRef = useRef<any>();
    function signup(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current.value;
    }
  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded  ">
        <div className="p-2 mx-4 my-4">
          <Input ref={usernameRef} placeholder="Username" />
          <Input ref={passwordRef} placeholder="Password" />
        </div>
        <div className="justify-center flex mb-2 ">
          <Button onClick={signup} variant="primary" size="md" text="Signup" />
        </div>
      </div>
    </div>
  );
};

export default Signup;
