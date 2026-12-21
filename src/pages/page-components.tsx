import { useState } from "react";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-text";
import Select from "../components/select";
import NavLink from "../components/nav-link";
import Text from "../components/text";
import MagnifyingGlassIcon from "../assets/icons/magnifying-glass.svg?react";

const categoryOptions = [
  { value: "food", label: "Alimentação" },
  { value: "hosting", label: "Hospedagem" },
  { value: "transport", label: "Transporte" },
  { value: "services", label: "Serviços" },
  { value: "other", label: "Outros" },
];

export default function PageComponents() {
  const [emptyValue, setEmptyValue] = useState("");
  const [filledValue, setFilledValue] = useState("Text");
  const [category, setCategory] = useState<string>();
  const [selectedCategory, setSelectedCategory] = useState("food");

  return (
    <div className="mx-auto grid max-w-3xl gap-10 p-6">
      <section className="grid gap-4">
        <Text as="h2" variant="heading-small">
          Button
        </Text>
        <div className="grid max-w-xs gap-3">
          <Button>Label</Button>
          <Button disabled>Label</Button>
        </div>
      </section>

      <section className="grid gap-4">
        <Text as="h2" variant="heading-small">
          Icon Button
        </Text>
        <div className="flex gap-3">
          <ButtonIcon icon={MagnifyingGlassIcon} />
          <ButtonIcon icon={MagnifyingGlassIcon} disabled />
        </div>
      </section>

      <section className="grid gap-4">
        <Text as="h2" variant="heading-small">
          Input
        </Text>
        <div className="grid max-w-sm gap-4">
          <InputText
            label="Título"
            placeholder="Placeholder"
            value={emptyValue}
            onChange={(event) => setEmptyValue(event.target.value)}
          />
          <InputText
            label="Título"
            placeholder="Placeholder"
            value={filledValue}
            onChange={(event) => setFilledValue(event.target.value)}
          />
        </div>
      </section>

      <section className="grid gap-4">
        <Text as="h2" variant="heading-small">
          NavLink
        </Text>
        <div className="flex gap-2">
          <NavLink to="/componentes">Link</NavLink>
          <NavLink to="/">Link</NavLink>
        </div>
      </section>

      <section className="grid gap-4">
        <Text as="h2" variant="heading-small">
          Select
        </Text>
        <div className="grid max-w-sm gap-4">
          <Select
            label="Categoria"
            options={categoryOptions}
            value={category}
            onValueChange={setCategory}
          />
          <Select
            label="Categoria"
            options={categoryOptions}
            value={selectedCategory}
            onValueChange={setSelectedCategory}
          />
        </div>
      </section>
    </div>
  );
}
