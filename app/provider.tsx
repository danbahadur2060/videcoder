"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { UserDetailsContext } from "@/context/UserDetailsContext";

const Provider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  const [UserDetails, setUserDetails] = useState<any>();
  const { user } = useUser();
  useEffect(() => {
    user && CreateNewUser();
    // console.log(UserDetails);
  }, [user]);
  const CreateNewUser = async () => {
    const result = await axios.post("/api/users", {});
    console.log(result.data);
    setUserDetails(result.data?.user);
  };
  return (
    <div>
      <UserDetailsContext.Provider value={{ UserDetails, setUserDetails }}>
        {children}
      </UserDetailsContext.Provider>
    </div>
  );
};

export default Provider;
