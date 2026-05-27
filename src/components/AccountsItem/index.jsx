import { IconBank } from "../icons";

const formater = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const AccountsItem = ({ item }) => {
  return (
    <div className="flex justify-between">
      <p className="flex items-center text-neutral-text text-[15px] font-bold leading-[120%] gap-2">
        <IconBank />
        {item.bank}
      </p>
      <div>
        <p className="text-neutral-text text-4 leading-[125%]">Saldo</p>
        <p className="text-neutral-text text-4 leading-[125%]">
          {formater.format(item.balance)}
        </p>
      </div>
    </div>
  );
};
