const InputField = ({ value, name, placeholder, type, onChange, style,className}) => {
  return (
    <>
      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        style={style}
        className={className}
      />
    </>
  );
};

export default InputField;
