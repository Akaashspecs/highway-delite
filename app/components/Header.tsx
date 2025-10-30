import Image from "next/image";
import React from "react";
import SearchBar from "./SearchBar";

const Header: React.FC = () => {
  return (
    <div className="h-[87px] bg-pearl-white w-full px-[124px]  header-shadow flex justify-between items-center ">
      <Image alt="d" src={"/companyLogo.png"} height={55} width={100} />
      <SearchBar />
    </div>
  );
};

export default Header;
