const Navbar = () => {
  return (
    <div className="w-full flex justify-between  h-19.5 px-9 shadow">
      <div className=" flex  justify-around items-center mx-3">
        <span>Logo</span>
        <ul className="flex justify-around gap-3 ml-20 ">
            <li className="cursor-pointer mx-1">Library</li>
            <li className="cursor-pointer mx-1">Subjects</li>
            <li className="cursor-pointer mx-1">Blogs</li>
        </ul>
      </div>
      <div className=" flex  items-center gap-1">
            <button className="p-1.5 shadow rounded-xs cursor-pointer" >Login</button>
            <button className="p-1.5 shadow bg-red-950 rounded-xs text-white cursor-pointer">SignUp</button>
      </div>
    </div>
  );
};

export default Navbar;
