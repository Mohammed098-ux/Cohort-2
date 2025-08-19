import React from 'react'
import SideBarElement from './SideBarElement'
import { HashIcon } from '../icons/HashIcon'
import { Linkicon } from '../icons/Linkicon'
import { FileIcon } from '../icons/Fileicon'
import { VediosIcon } from '../icons/VediosIcon'
import { TwitterIcon } from '../icons/TwitterIcon'
import { BrainIcon } from '../icons/BrainIcon'

const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-screen w-72 b bg-white rounded-r-md px-4 py-4">
      <div className="mb-6 mr-2 text-purple-600 flex items-center">
        <BrainIcon/>
        <h2 className="font-semibold ml-2 text-purple-600 text-lg">Second Brain</h2>
      </div>

      <div>
        <SideBarElement size="md" icon={<TwitterIcon size="md" />} text="Share" />
        <SideBarElement size="md" icon={<VediosIcon size="md" />} text="Vedios" />
        <SideBarElement size="md" icon={<FileIcon size="md" />} text="Docouments" />
        <SideBarElement size="md" icon={<Linkicon size="md" />} text="Links" />
        <SideBarElement size="md" icon={<HashIcon size="md" />} text="Tags" />
      </div>
    </div>
  )
}

export default Sidebar 
