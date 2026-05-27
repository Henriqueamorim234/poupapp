const formater = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const TransectionsItem = ({ item }) => {
  const detailsAddicionalClassName =
    item.value >= 0 ? "text-secondary-income" : "text-secondary-expense";

  return (
    <div className="flex justify-between">
      <div
        className={`flex flex-col gap-2 text-[15px] leading-[120%] font-medium ${detailsAddicionalClassName}`}
      >
        <p className="m-0">{item.description}</p>
        <p className="m-0">{formater.format(item.value)}</p>
      </div>
      <div className="text-neutral-text text-[14px] leading-6">
        {new Date(item.date).toLocaleDateString("pt-br")}
      </div>
    </div>
  );
};
