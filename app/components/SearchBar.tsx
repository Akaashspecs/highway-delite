const SearchBar: React.FC = () => {
  return (
    <div className="flex gap-4">
      <input
        className="h-[42px] w-[340px] bg-[#EDEDED] px-4"
        placeholder="Search experiences"
      />
      <button className="bg-yellow h-[42px] w-[87px] rounded-lg cursor-pointer">
        Search
      </button>
    </div>
  );
};

export default SearchBar;
