
import Button from "../components/Button";
import Card from "../components/Card";
import CreateContent from "../components/CreateContent";
import Sidebar from "../components/Sidebar";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { useState } from "react";

function Dashboard() {
  const [modelOpen, setModelOpen] = useState(true);

  return (
    // Full screen gray background
    <div className="min-h-screen  w-auto bg-gray-100">
    
      <Sidebar />

    
      <main className="pl-72 p-4">
        <CreateContent
          open={modelOpen}
          onClose={() => {
            setModelOpen(false);
          }}
        />

        
        <div className="flex justify-end gap-4 mb-4">
          <Button
            startIcon={<ShareIcon size="lg" />}
            variant="secondary"
            size="md"
            text="Share Brain"
            onClick={() => {}}
          />
          <Button
            startIcon={<PlusIcon size="lg" />}
            variant="primary"
            size="md"
            onClick={() => setModelOpen(true)}
            text="Add Content"
          />
        </div>

    
        <div className="flex flex-wrap gap-6">
          <Card
            type="youtube"
            link="https://youtu.be/-sgK31ja4qI?si=VRG-8XjkQHZ8qTsC"
            title="First Post"
          />
          <Card
            type="twitter"
            link="https://x.com/Capta1nCodes/status/1955552295480922335"
            title="First Tweet"
          />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
