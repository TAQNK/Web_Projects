import { useState } from "react";

const LoginForm = () => {
  const [userLoginDetails, SetUserLoginDetails] = useState({
    email: "",
    password: "",
  });
  const [emailValidation, setEmailValidation] = useState(false);
  const [passwordValidation, setPasswordValidation] = useState(false);
  const charsAvoid = "# - / * / & % ^ ( ) , [ ] = < >";
  const validation = () => {
    // data validation
  };
  return (
    <div className="h-screen w-full flex justify-center items-center ">
      <div className="flex h-[600px] w-[1200px] shadow-2xl  rounded-xl overflow-hidden ">
        <div className="h-full w-[50%]  bg-[url('./MAIN_Background.png')] bg-center bg-cover bg-no-repeat flex justify-center pt-[150px]">
          <div className="w-[80%] text-center ">
            <h1 className="text-4xl font-bold text-white">Welcome</h1>
            <p className="text-white text-left mt-1.5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Perferendis iure facilis consectetur illum non placeat quam
              voluptate inventore quaerat harum.{" "}
              <a
                className="text-red-600 font-bold"
                href="https://tanishqpal.com"
              >
                Learn More.
              </a>
            </p>
          </div>
        </div>

        <div className="h-full w-[50%]  p-[30px] flex flex-col gap-7">
          <h1 className="text-4xl">Login</h1>
          <p className="text-lg">Login to your account.</p>

          <input
            type="text"
            className="p-3 border-gray-400 border-2  "
            value={userLoginDetails.email}
            onChange={(e) => {
              const email = e.target.value ; 
              SetUserLoginDetails({
                ...userLoginDetails,
                email: email
              });
              if (email.endsWith("@gmail.com")) {
                setEmailValidation(true);
              }else{
                setEmailValidation(false)
              }
            }}
            placeholder="Email"
          />

          <input
            type="password"
            className="p-3 border-gray-400  border-2"
            value={userLoginDetails.password}
            onChange={(e) => {
                const password = e.target.value ;
              SetUserLoginDetails({
              
                ...userLoginDetails,
                password:password,
              });

               if (password.length >= 8) {
                setPasswordValidation(true);
              }else{
                setPasswordValidation(false)
              }
            }}
        
            placeholder="Password"
          />
          <div>
            {!emailValidation && (
              <p className="text-red-600 text-sm">
                *Please enter the full email address.
              </p>
            )}
            {!passwordValidation && (
              <p className="text-red-600 text-sm">
                *Minimum 8 characters required. Avoid using {charsAvoid}{" "}
              </p>
            )}
          </div>

          <div className="flex gap-4 items-center ">
            <input type="checkbox" />
            <p>
              i accept{" "}
              <a
                href="https://google.com"
                className="text-red-600 font-semibold"
              >
                Terms of Use
              </a>{" "}
              &{" "}
              <a
                href="https://google.com"
                className="text-red-600 font-semibold"
              >
                Privacy Policy
              </a>
            </p>
          </div>

          <input
            type="submit"
            className="bg-[#0034A1] p-3 text-white font-bold"
          />
           <div className="text-sm -m-1">
          Don't have a account ? <a className="text-red-500 font-medium cursor-pointer">Register </a>
        </div>
        </div>
       
      </div>
    </div>
  );
};

export default LoginForm;
