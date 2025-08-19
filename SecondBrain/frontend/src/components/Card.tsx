import React from "react";
import { ShareIcon } from "../icons/ShareIcon";
import { PlusIcon } from "../icons/PlusIcon";

interface CardProps {
  title: string;
  link: string;
  type: "youtube" | "twitter";
}

const getYoutubeEmbedLink = (url: string) => {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${urlObj.pathname.slice(1)}`;
    }
    if (urlObj.hostname.includes("youtube.com")) {
      return `https://www.youtube.com/embed/${urlObj.searchParams.get("v")}`;
    }
    return url;
  } catch {
    return url;
  }
};


const Card = ({ title, link, type }: CardProps) => {
  return (
    <div>
      <div className="bg-white rounded-md shadow-md outline-slate-100 p-4 m-6 max-w-72 border-slate-100 border min-h-32 min-w-72">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="pr-2 text-gray-500 text-md">
              <ShareIcon size="md" />
            </div>
            {title}
          </div>
          <div className="flex items-center">
            <div className="pr-2 text-gray-500">
              <a href={link} target="_blank">
                <PlusIcon size="md" />
              </a>
            </div>
            <div className="text-gray-500">
              <ShareIcon size="md" />
            </div>
          </div>
        </div>
        <div>
          {type === "youtube" && (
            <iframe
              className="w-full mt-3 rounded-md "
              src={getYoutubeEmbedLink(link)}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          )}

          {type === "twitter" && (
            <blockquote className="twitter-tweet w-full rounded-md">
              <a href={link.replace("x.com","twitter.com")}></a>
            </blockquote>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
