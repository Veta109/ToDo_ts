import { createContext } from "react";
import { Bounce } from "react-toastify";
import { ITodoContext, ISetting } from "../types";
export const TodoContext = createContext<ITodoContext>({} as ITodoContext);

export let setting = createContext<ISetting>({
  position: "top-right",
  autoClose: 2000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: true,
  progress: undefined,
  theme: "light",
  transition: Bounce,
});
