import { useEffect, useState } from "react";

const Spacex = () => {
  const tags = [
    "vehicles",
    "human spaceflight",
    "starlink",
    "starsheild",
    "spacexsi",
    "terafab",
    "company",
    "shop",
  ];
  const [time, setTime] = useState(new Date());
  const data = [
    {
      subHeading: "TBD",
      heading: "Starship Flight 16",
      linkText: "Watch",
      src: "https://content.spacex.com/cms-assets/assets/F16_Launch_Website_1920x1080_fa9d1e3364.mp4",
    },
    {
      subHeading:
        "December 19, 2026 After simulating and imagining a single moment for years, it's finally here: bring Starship back.",
      heading: "Don't Panic",
      linkText: "Watch Now",
      src: "https://content.spacex.com/cms-assets/assets/Starship_EP_5_Website_V3_web_ec02142462.mp4",
    },
    {
      subHeading:
        "SpaceX was founded under the belief that a future where humanity is out exploring the stars is fundamentally more exciting than one where we are not.",
      heading: "Making life multiplanetary",
      linkText: "Explore",
      src: "https://content.spacex.com/cms-assets/assets/Mars_Rotation_Web_HB_d96299f9de.mp4",
    },
    {
      subHeading:
        "SpaceX’s Starship spacecraft and Super Heavy rocket is a fully reusable transportation system designed to carry both crew and cargo to Earth orbit, the Moon, Mars, and beyond.",
      heading: "Revolutionizing space technology",
      linkText: "Learn More",
      src: "https://content.spacex.com/cms-assets/assets/Revolutionizing_Space_Tech_Desktop_ec67ad03c2.jpg",
    },
  ];
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <div className="h-screen w-full  ">
      <nav className="h-16  flex items-center justify-between px-7 fixed w-full">
        <div>
          <div>
            <a _ngcontent-ojr-c45="" routerlink="/" href="/">
              <spx-logo-svg _ngcontent-ojr-c45="" _nghost-ojr-c32="">
                <svg
                  _ngcontent-ojr-c32=""
                  xmlns="http://www.w3.org/2000/svg"
                  width="147"
                  height="19"
                  viewBox="0 0 147 19"
                  fill="none"
                >
                  <g _ngcontent-ojr-c32="">
                    <path
                      _ngcontent-ojr-c32=""
                      d="M33.4556 7.10059C35.9425 7.10059 37.5024 8.14389 37.5024 9.99707V11.2383C37.5024 13.2081 36.1594 14.0693 33.6704 14.0693H24.7524V18.4062H21.3345V7.10059H33.4556ZM146.805 0.544922V0.561523C141.398 1.00137 120.15 3.63015 105.414 18.4062H99.9458L100.557 17.7988C103.641 14.8268 117.282 2.23051 146.803 0.542969L146.805 0.544922ZM56.2397 18.4043H52.1655L50.3599 15.9287H39.8169L41.6274 14H48.9526L45.4292 9.17285L47.5093 6.62012L56.2397 18.4043ZM72.1841 7.09863C74.0086 7.09865 75.3021 7.72865 75.6343 9.07031H62.8081V16.2803H75.6343C75.2694 17.7734 74.4885 18.4042 72.2827 18.4043H62.5786C60.9037 18.4043 59.3268 17.7248 59.3267 15.9209V9.58203C59.3267 7.778 60.9037 7.09868 62.5786 7.09863H72.1841ZM90.7222 12.834H83.8247V16.2803H95.6489V18.4043H80.3481V10.8975H90.7222V12.834ZM120.998 18.4043H115.584L110.775 14.9082H110.777C111.663 14.2168 112.602 13.5232 113.51 12.9014L120.998 18.4043ZM12.9351 7.09863C14.8252 7.09865 15.9037 8.0272 16.2358 9.07031H3.59424V11.5049H13.3979V11.5029C15.3722 11.6154 16.5677 12.4597 16.5679 14.0488V15.8535C16.5677 17.6083 15.5242 18.4014 13.4331 18.4014H3.43018C1.52352 18.4014 0.428522 17.6897 0.112793 16.2783H13.4849V13.6934H3.54541C1.70432 13.7036 0.459473 12.8582 0.459473 11.3691V9.58203C0.459473 7.87612 1.66924 7.09863 3.77686 7.09863H12.9351ZM24.7524 12H33.0435C34.3863 12 34.5356 11.5512 34.5356 10.7412V10.2979C34.5356 9.50218 34.3371 9.07228 32.8774 9.07227H24.7729L24.7524 12ZM109.604 9.87891C108.627 10.4554 107.562 11.1202 106.646 11.7334L100.298 7.09863H105.705L109.604 9.87891ZM109.607 9.88086L109.604 9.87891L109.607 9.87793V9.88086ZM95.811 9.07031H80.3481V7.09863H95.811V9.07031Z"
                      fill="#F0F0FA"
                    ></path>
                  </g>
                </svg>
              </spx-logo-svg>
            </a>
          </div>
        </div>
        <div className="flex justify-between w-[60%]">
          {tags.map((ele) => {
            return <div className="uppercase text-sm text-white">{ele}</div>;
          })}
        </div>
        <div className="flex gap-1.5 text-xs border-1 py-2 px-3.5 text-white border-gray-400 rounded-sm">
          <div className="uppercase">Upcoming lauches</div>
          <div className="">{time.toLocaleTimeString()}</div>
        </div>
      </nav>

      {data.map((page) => {
        return (
          <div className="h-screen flex items-center px-7 relative overflow-hidden">
            {page.src.endsWith(".mp4") ? (
              <div className="absolute inset-0 -z-10">
               
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src={page.src} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/40"></div>
              </div>
            ) : (
             <div className="absolute inset-0 -z-10">
                 <img
                src={page.src}
                className="w-full h-full object-cover "
                alt={page.heading}
              />
              
                <div className="absolute inset-0 bg-black/40"></div>
                </div>
            )}
            <div className=" flex flex-col gap-2 text-white w-[500px]">
              <div className="text-5xl">{page.heading}</div>
              <div>{page.subHeading}</div>
              <button className="w-fit bg-white p-3 text-xs font-semibold text-black">
                {page.linkText}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Spacex;
