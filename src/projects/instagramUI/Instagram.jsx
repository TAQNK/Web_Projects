import axios from "axios";
import {
  House,
  Search,
  Compass,
  Clapperboard,
  Send,
  Heart,
  SquarePlus,
  UserRound,
  Menu,
  BarChart2,
  Sidebar,
  Ellipsis,
  MessageCircle,
  Repeat2,
  Bookmark,
} from "lucide-react";
import React, { useEffect, useState } from "react";

const Instagram = () => {
  const sidebar = [
    {
      icon: <House />,
      text: "Home",
    },
    {
      icon: <Clapperboard />,
      text: "Reels",
    },
    {
      icon: <Send />,
      text: "Messages",
    },
    {
      icon: <Search />,
      text: "Search",
    },
    {
      icon: <Heart />,
      text: "Notifications",
    },
    {
      icon: <SquarePlus />,
      text: "Create",
    },
    {
      icon: <UserRound />,
      text: "Profile",
    },
  ];
  const suggestionBottom = [
    "About",
    "Press",
    "API",
    "Privacy",
    "Terms",
    "Locations",
    "Language",
  ];
  const [userprofiles, SetUserProfiles] = useState([]);
  const user = {
    name: "tanishq_pal_0902",
    link: "https://www.instagram.com/tanishq_pal_0902/",
  };
  const stories = useState({});
  useEffect(() => {
    async function fetchData() {
      const response = await axios.get("https://randomuser.me/api/?results=25");
      SetUserProfiles(response.data.results);
      console.log(userprofiles);
    }

    fetchData();
  }, []);

  const cardDetails = [
    {
      userDetails: {
        name: "tanishqPalXOX",
        image:
          "https://cdn.pixabay.com/blog/preview/2026/11/13/11-25-36-60_960_720.jpg",
      },
      imageLinks: ["./background.jpg", "./MAIN_Background.png"],
      actionDetails: {
        likes: "1221",
        comments: "122",
        repost: "12",
        shares: "3",
      },
      postDescription: "some random desc",
    },
    {
      userDetails: {
        name: "tanishqPalXOX",
        image:
          "https://cdn.pixabay.com/blog/preview/2026/11/13/11-25-36-60_960_720.jpg",
      },
      imageLinks: ["./background.jpg", "./MAIN_Background.png"],
      actionDetails: {
        likes: "1221",
        comments: "122",
        repost: "12",
        shares: "3",
      },
      postDescription: "some random desc",
    },
    {
      userDetails: {
        name: "tanishqPalXOX",
        image:
          "https://cdn.pixabay.com/blog/preview/2026/11/13/11-25-36-60_960_720.jpg",
      },
      imageLinks: ["./background.jpg", "./MAIN_Background.png"],
      actionDetails: {
        likes: "1221",
        comments: "122",
        repost: "12",
        shares: "3",
      },
      postDescription: "some random desc",
    },
  ];
  return (
    <div className="h-screen w-full flex">
      {/* left side bar */}
      <div className="w-[250px] h-screen">
        <div className="bg-white p-3 flex gap-2 items-center">
          <svg
            className="h-[30px] "
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
          >
            <path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" />
          </svg>
          <h1 className="lobster-regular text-3xl">Instagram</h1>
        </div>
        {sidebar.map((bar) => {
          return (
            <div className="flex gap-3 text-sm font-semibold p-3 items-center cursor-pointer">
              {bar.icon}
              {bar.text}
            </div>
          );
        })}
      </div>
      {/* main content */}
      <div className="w-[700px] h-screen px-11 overflow-y-scroll hide-scrollbar  ">
        <div className="flex overflow-x-scroll hide-scrollbar ">
          <div className="flex  gap-2 pt-2.5">
            {/* stories */}
            {userprofiles.map((userProfile) => {
              return (
                <div>
                  <div className="h-[80px] w-[80px] rounded-full instagram-gradient flex items-center justify-center cursor-pointer">
                    <img
                      src={`${userProfile.picture.large} `}
                      className="h-[75px] w-[75px] rounded-full border-2"
                    />
                  </div>
                  <h1 className="text-sm text-center">
                    {userProfile.name.first.length > 6
                      ? userProfile.name.first.slice(0, 6) + "..."
                      : userProfile.name.first}
                  </h1>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-5 justify-center items-center p-10">
          {/* content */}
          {cardDetails.map((card) => {
            return (
              <div className=" w-[550px] overflow-hidden rounded-sm shadow-2xl">
                <div className="flex justify-between items-center p-3">
                  <div className="flex  gap-2 items-center">
                    <div className="h-[40px] w-[40px] rounded-full instagram-gradient flex items-center justify-center">
                      <img
                        src="
                    // some imaeg src
                "
                        className="h-[35px] w-[35px] rounded-full border-2"
                      />
                    </div>
                    <h1 className="text-sm">{card.userDetails.name}</h1>
                  </div>
                  <div>
                    <Ellipsis />
                  </div>
                </div>
                <div className=" flex overflow-x-scroll hide-scrollbar">
                  {card.imageLinks.map((img) => {
                    return <img src={`${img}`} />;
                  })}
                </div>
                <div className="w-full items-center">
                  <div className="flex justify-between p-3">
                    <div className="flex gap-2 items-center text-sm ">
                      <Heart />
                      {card.actionDetails.likes}
                      <MessageCircle />
                      {card.actionDetails.comments}
                      <Repeat2 />
                      {card.actionDetails.repost}
                      <Send />
                      {card.actionDetails.shares}
                    </div>
                    <Bookmark />
                  </div>
                  <div className="flex gap-1.5 px-3 pb-3">
                    <h1 className="text-xs font-bold">
                      {card.userDetails.name}
                    </h1>
                    <div className="text-xs">{card.postDescription}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* right suggestions */}
      <div className="w-[350px] h-screen ">
        <div className="flex flex-col p-3 gap-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 justify-between">
              <div
                className={`h-[50px] w-[50px] rounded-full bg-[url("./me2.jpeg")] bg-no-repeat bg-cover bg-center `}
              ></div>
              <a className="text-sm font-bold" href={`${user.link}`}>
                {user.name}
              </a>
            </div>
            <h1 className="text-sm text-blue-600 font-semibold">Switch</h1>
          </div>
          <div className="flex justify-between items-center text-sm">
            <h1 className="font-bold">Suggested for you</h1>
            <h1 className="font-semibold">See all</h1>
          </div>
        </div>
        {/* suggestions */}
        <div className="flex flex-col">
          {userprofiles.slice(5, 9).map(user=> {
            return (
                <div className="flex flex-col gap-2">
            <div className="flex w-full justify-between p-3 text-sm items-center">
              <div className="flex items-center gap-2">
                <div
                  className="h-[50px] w-[50px] rounded-full"
                ><img src={user.picture.large} className="h-[50px] w-[50px] rounded-full"/></div>
                <div className="">
                  <h1 className="font-bold">{user.name.first}</h1>
                  <h3 className="overflow-hidden font-light text-xs">
                    Followed by mxs
                  </h3>
                </div>
              </div>
              <h1 className="font-bold text-blue-500">Follow</h1>
            </div>
          </div>
            )
          })}
        </div>
        <div className="flex text-xs gap-1.5 p-3 text-gray-500">
          {suggestionBottom.map((suggest) => {
            return (
              <div className="hover:underline  cursor-pointer">{suggest}</div>
            );
          })}
        </div>
        <div className="text-gray-500 font-extralight text-xs p-3">
          @{new Date().getFullYear()} INSTAGRAM FROM TANISHQ
        </div>
      </div>
    </div>
  );
};

export default Instagram;
