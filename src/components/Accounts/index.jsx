import { AccountsItem } from "../AccountsItem";
import { Button } from "../button";
import { IconWallet } from "../icons";

const items = [
  { bank: "Anybank", balance: 1200 },
  { bank: "Bytebank", balance: 800 },
  { bank: "Switch Bank", balance: 1800 },
];

export const Accounts = () => {
  return (
    <section className="flex flex-col gap-4">
      <ul>
        {items.map((trasectionItem, index) => {
          return (
            <li
              key={index}
              className="border-b border-neutral-header pb-4 mb-4 last:border-none last:pb-0 last:mb-0"
            >
              <AccountsItem item={trasectionItem} />
            </li>
          );
        })}
      </ul>

      <div className="flex justify-center">
        <Button>
          <IconWallet />
          Adicionar conta
        </Button>
      </div>
    </section>
  );
};
