import { IconSearch } from "../icons";

export const Searchinput = ({ props }) => {
  return (
    <div className="flex gap-4 items-center w-full bg-neutral-surface rounded-lg py-3 px-4">
      <IconSearch />
      <input
        className="text-neutral-text flex-1 w-full text-[20px] leading-[125%]"
        {...props}
      />
    </div>
  );
};
