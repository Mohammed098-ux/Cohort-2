import { CrossIcon } from "../icons/CrossIcon";
import Button from "./Button";
import Input from "./Input";

const CreateContent = ({ open ,onClose}) => {
  return (
    <div>
      {open && (
        <div className="w-screen h-screen fixed top-0 left-0 flex justify-center opacity-60 bg-slate-500 ">
          <div className="flex flex-col justify-center ">
            <div className=" bg-white opacity-100 border p-4 rounded-md">
                <div className="flex justify-end mb-3 cursor-pointer" onClick={onClose}>
                    <CrossIcon size="md"/>
                </div>
                <div>
                    <Input placeholder={"Enter Title"}/>
                    <Input placeholder = {"Enter Link"}/>
                </div>
                <div className="px-2 py-2">
                    <Button variant="primary" size="md" text="Submit"/>
                </div>
                
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

//@ts-ignore


export default CreateContent;
