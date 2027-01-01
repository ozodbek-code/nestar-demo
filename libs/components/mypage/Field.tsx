interface FieldProps {
  label: string;
  placeholder?: string;
  defaultValue?: string;
}

export const Field = ({ label, placeholder, defaultValue }: FieldProps) => (
  <label className="field">
    {label}
    <input
      type="text"
      placeholder={placeholder ?? label}
      defaultValue={defaultValue}
    />
  </label>
);

export const SelectField = ({
  label,
  options,
}: {
  label: string;
  options: (string | number)[];
}) => (
  <label className="field">
    {label}
    <select defaultValue="">
      <option value="" disabled>
        Select
      </option>
      {options.map((option) => (
        <option value={option} key={option}>
          {option}
        </option>
      ))}
    </select>
  </label>
);
