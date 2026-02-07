import Button from '@mui/material/Button';

const ButtonField = ({ value, type = 'button', onClick, style,className,children}) => {
  return (
    <>
      <Button
        value={value} 
        type={type}
        onClick={onClick}
         style={style}
        className={className}
        variant="contained">
           {children}</Button>
    </>
  );
};

export default ButtonField;
