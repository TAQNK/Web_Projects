import { Button } from "@/components/ui/button";

import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import LoginForm from "./projects/formPractice/LoginForm";
import Spacex from "./projects/Space-X/Spacex";
import RegistrationForm from "./projects/formPractice/RegistrationForm";
import HomePage from "./projects/homePage/HomePage";
import Instagram from "./projects/instagramUI/Instagram";

const App = () => {
  return (
    <> 
     {/* <Spacex/> */}
    {/* <LoginForm/> */}
    {/* <RegistrationForm/> */}
    {/* <HomePage/> */}
    <Instagram/>
    </>
   

  );
};

export default App;