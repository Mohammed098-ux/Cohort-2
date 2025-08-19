import Button from "../components/Button";
import Input from "../components/Input";
import React from "react";

const Signin = () => {
  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded  ">
        <div className="p-2 mx-4 my-4">
          <Input placeholder="Username" />
          <Input placeholder="Password" />
        </div>
        <div className="justify-center flex mb-2 ">
          <Button variant="primary" size="md" text="Signin" />
        </div>
      </div>
    </div>
  );
};

export default Signin;
