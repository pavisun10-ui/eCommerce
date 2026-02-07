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
      <TextField
        sx={{ p: 2 }}
        value={value}
        name={name}
        type={type}
        label={placeholder}
        placeholder={placeholder}
        onChange={onChange}
        variant="standard"
        style ={style}
        className ={className}
      />
    </>
  );
};

export default InputField;
