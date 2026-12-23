const RegistrationForm = () => {
  return (
    <div className="h-screen w-full flex justify-center items-center ">
      <div className="flex h-[600px] w-[1200px] shadow-2xl  rounded-xl overflow-hidden ">
        <div className="h-full w-[50%]  bg-[url('./public/MAIN_Background.png')] bg-center bg-cover bg-no-repeat flex justify-center pt-[150px]">
            <div className="w-[80%] text-center ">
                <h1 className="text-4xl font-bold text-white">Welcome</h1>
                <p className="text-white text-left mt-1.5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis iure facilis consectetur illum non placeat quam voluptate inventore quaerat harum. <a className="text-red-600 font-bold" href="https://tanishqpal.com">Learn More.</a></p>
            </div>
        </div>

        <form className="h-full w-[50%]  p-[30px] flex flex-col gap-6">
            <h1 className="text-4xl">Register</h1>
            <p className="text-lg">Create a account. It's free and only take a minute.</p>
            <div className="flex gap-2.5 justify-between ">
                <input type="text " className="w-full p-3  border-2 border-gray-400 " placeholder="First Name"/>
                <input type="text " className="w-full p-3 border-gray-400 border-2 " placeholder="Last Name"/>
            </div>
            <input type="text" className="p-3 border-gray-400 border-2 " placeholder="Email"/>
            <input type="password" className="p-3 border-gray-400  border-2" placeholder="Password"/>
            <input type="password" className="p-3 border-gray-400  border-2" placeholder="Confirm Password"/>
            <div className="flex gap-4 items-center ">
                <input  type="checkbox"/>
                <p>i accept <a href="https://google.com" className="text-red-600 font-semibold">Terms of Use</a> & <a href="https://google.com" className="text-red-600 font-semibold"    >Privacy Policy</a></p>
            </div>
            
            <input type="submit" className="bg-[#0034A1] p-3 text-white font-bold"/>
              <div className="text-sm -m-1">
          Already have a account ? <a className="text-red-500 font-medium cursor-pointer">Login </a>
        </div>
        </form>
        
      </div>
    </div>
  );
};

export default RegistrationForm;
