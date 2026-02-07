import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const SelectField = ({
  value,
  items = [],
  onChange,
  label = "All Categories",
  defaultVal = "all",
}) => {
  return (
    // <select value={value} onChange={onChange} className="custom-select">
    //   <option value="all">{label}</option>
    //   {options &&
    //     options.map((item) => (
    //       <option key={item} value={item}>
    //         {item.charAt(0).toUpperCase() + item.slice(1)}
    //       </option>
    //     ))}
    // </select>
    <>
      <FormControl variant="standard" sx={{ p: 2 , minWidth: 120 }}>
        <InputLabel id="select-label" shrink>
          {label}
        </InputLabel>
        <Select
          labelId="select-label"
          value={value}
          onChange={onChange}
          label={label}
          displayEmpty>
          <MenuItem value={defaultVal}>
            <em>{label}</em>
          </MenuItem>
          {items &&
            items.map((item) => (
              <MenuItem key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </MenuItem>
            ))}
        </Select>
      </FormControl>
    </>
  );
};

export default SelectField;
