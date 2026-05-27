import { IconSavings } from "../icons";
import { ProgressBar } from "../ProgressBar";

export const Savings = () => {
  return (
    <div className="flex flex-col gap-10">
      <p className="m-0 text-secondary-income flex items-center gap-2 justify-center text-xl leading-[125%]">
        <IconSavings />
        Economizar
      </p>
      <ProgressBar percent={40} />
    </div>
  );
};
