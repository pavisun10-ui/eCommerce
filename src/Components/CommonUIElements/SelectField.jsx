const SelectField = ({value, onChange,options = [], label = "All Categories",}) => {
  return (
    <select value={value} onChange={onChange} className="custom-select">
      <option value={label}>{label}</option>
      {options &&
        options.map((item) => (
          <option key={item} value={item}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </option>
        ))}
    </select>
  );
};

export default SelectField;
