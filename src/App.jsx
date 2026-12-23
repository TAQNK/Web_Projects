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

const App = () => {
  return (
    <> 
     {/* <Spacex/> */}
    <LoginForm/>
    <RegistrationForm/>
    </>
   

  );
};

export default App;