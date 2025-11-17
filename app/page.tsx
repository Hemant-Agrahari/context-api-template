"use client";
import { useContext } from "react";
import { BioContext } from "./hooks/contextApi";

export default function Home() {
  const bioData = useContext(BioContext);

  return (
    <div>
      <p>Name: {bioData?.name}</p>
      <p>Age: {bioData?.age}</p>
    </div>
  );
}
