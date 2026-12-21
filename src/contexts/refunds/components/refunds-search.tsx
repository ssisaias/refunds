import React from "react";
import InputText from "../../../components/input-text";
import ButtonIcon from "../../../components/button-icon";
import MagnifyingGlassIcon from "../../../assets/icons/magnifying-glass.svg?react";
import useRefunds from "../hooks/use-refunds";

export default function RefundsSearch() {
  const { filters } = useRefunds();
  const [search, setSearch] = React.useState(filters.q ?? "");

  React.useEffect(() => {
    setSearch(filters.q ?? "");
  }, [filters.q]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = search.trim();
    filters.setQ(value.length > 0 ? value : null);
    filters.setPage("1");
  }

  return (
    <form className="flex items-center gap-3" onSubmit={handleSubmit}>
      <InputText
        placeholder="Pesquisar pelo nome"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="flex-1"
      />
      <ButtonIcon icon={MagnifyingGlassIcon} type="submit" />
    </form>
  );
}
