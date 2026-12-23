import{ useRef } from "react";

const Article = () => {
  const slideRef = useRef(null);
 const articles = [
  {
    id: 1,
    title: "The Art of Minimalist Design",
    category: "UI/UX Design",
    description:
      "Explore how simplicity, spacing, and visual hierarchy create beautiful digital experiences.",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000",
    gradient: "from-orange-200 to-rose-400",
  },
  {
    id: 2,
    title: "Understanding Color Theory",
    category: "Color & Visuals",
    description:
      "Discover how colors influence emotions, communicate ideas, and shape visual identities.",
    image: "https://images.unsplash.com/photo-1506792006437-256b665541e2?w=1000",
    gradient: "from-pink-300 to-purple-500",
  },
  {
    id: 3,
    title: "Typography That Speaks",
    category: "Typography",
    description:
      "Learn how font selection, spacing, and composition bring personality to a design.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=1000",
    gradient: "from-amber-200 to-orange-500",
  },
  {
    id: 4,
    title: "The Psychology of Shapes",
    category: "Visual Design",
    description:
      "Understand how geometric forms and organic shapes influence perception and creativity.",
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1000",
    gradient: "from-cyan-300 to-blue-600",
  },
  {
    id: 5,
    title: "Designing with Negative Space",
    category: "Design Principles",
    description:
      "Discover how empty space creates balance, clarity, and visual impact in compositions.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
    gradient: "from-emerald-300 to-teal-600",
  },
];
  


  return (
    <div className="relative w-full  ">
  

      <div
        ref={slideRef}
        className="w-full h-[60vh] flex  items-center gap-6 overflow-x-scroll px-[40px] scroll-smooth hide-scrollbar"
      >
        {articles.map((article) => {
          return (
            <div
              key={article.id}
              className="h-[60%] shrink-0  w-[80%] p-5 flex justify-evenly backdrop-blur-2xl rounded-2xl bg-white/20 backdrop-blur-lg border-white/30 shadow-lg "
            >
              <div className="h-full w-[30%]">
                <img
                  className="object-fill object-center h-full w-full shadow-[-4px_-6px_10px_rgba(0,0,0,0.2)]"
                  src={article.image}
                />
              </div>
              <div className="flex flex-col gap-2.5 w-[60%]">
                <div className="text-4xl font-bold">{article.title}</div>
                <div className="px-2 py-0.5 text-center rounded-xs bg-red-950 w-fit text-white z-10">
                  {article.category}
                </div>
                <div>{article.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    
    </div>
  );
};

export default Article;
