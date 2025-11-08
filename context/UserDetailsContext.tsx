"use client";
import { createContext } from "react";

export type UserDetailsContextType = {
  UserDetails: any;
  setUserDetails: (val: any) => void;
};

export const UserDetailsContext = createContext<UserDetailsContextType>({
  UserDetails: undefined,
  setUserDetails: () => {},
});
