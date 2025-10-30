import Image from "next/image";
import Header from "./components/Header";
import { dummyData } from "./utils";

const ProductList = () => {
  return (
    <div className="w-full">
      <Header />
      <div className="mt-[48px]">
        d
        {dummyData.map((item, i) => (
          <div className="h-[312px] w-[280px]" key={i}>
            <Image
              alt="w"
              src={item.img}
              width={280}
              height={170}
              className=""
            />
            <div className="bg-offWhite h-full px-4 py-3">
              <div className="flex w-full justify-between">
                <div>{item.title}</div>
                <div className=" bg-darkGray px-2 py-1 rounded text-[11px] leading-4">
                  {item.location}
                </div>
              </div>
              <div> {item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
