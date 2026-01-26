const InputField = ({ value,name, placeholder, type, onChange ,style}) => {
  return (
    <>
      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        style={style}
      
      />
    </>
  );
};

export default InputField;
