import { Button } from "../Button";
import { IconCurrency } from "../icons";
import { TransectionsItem } from "../TransectionItems";

const items = [
  {
    description: "iFood",
    value: -20,
    date: "2024-10-01T00:00:00-03:00",
  },
  {
    description: "Papelaria Mila",
    value: -80,
    date: "2024-10-03T00:00:00-03:00",
  },
  {
    description: "Freela (2ª parte)",
    value: 1000,
    date: "2024-10-03T00:00:00-03:00",
  },
  {
    description: "Magazine Luiza",
    value: -300,
    date: "2024-10-05T00:00:00-03:00",
  },
];

export const Transection = () => {
  return (
    <section className="flex flex-col gap-4">
      <ul className="list-none">
        {items.map((trasectionItem, index) => {
          return (
            <li
              key={index}
              className="border-b border-neutral-header pb-4 mb-4 last:border-none last:pb-0 last:mb-0"
            >
              <TransectionsItem item={trasectionItem} />
            </li>
          );
        })}
      </ul>

      <div className="flex justify-center">
        <Button>
          <IconCurrency />
          Adicionar transação
        </Button>
      </div>
    </section>
  );
};
