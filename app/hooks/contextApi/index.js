"use client";
import { createContext } from "react";

export const BioContext = createContext();

export const BioProvider = ({ children }) => {
  const bioData = {
    name: "John Doe",
    age: 20
  };
  
  return <BioContext.Provider value={bioData}>{children}</BioContext.Provider>;
};