export const Button = ({ children }) => {
  return (
    <button
      className="
    bg-transparent
     text-neutral-text 
     text-base 
     leading-[120%] 
     flex 
     items-center
     justify-center
      gap-1.5
      w-57
      py-[10.5px]
      px-6     
      border-solid 
      border-neutral-text
      border-2
      hover:opacity-[0.8]
      rounded-3xl
      "
    >
      {children}
    </button>
  );
};
