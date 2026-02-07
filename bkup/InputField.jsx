import TextField from "@mui/material/TextField";

const InputField = ({
  value,
  name,
  placeholder,
  type,
  onChange,
  style,
  className,
}) => {
  return (
    <>
      {/* <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        style={style}
        className={className}
      /> */}

      <TextField
        sx={{ p: 2 }}
        value={value}
        name={name}
        type={type}
        label="Standard"
        placeholder={placeholder}
        onChange={onChange}
        variant="standard"
      />
    </>
  );
};

export default InputField;
