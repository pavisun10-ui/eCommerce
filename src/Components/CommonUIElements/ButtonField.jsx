const ButtonField = ({ value, type = 'button', onClick, style,className,children}) => {
  return (
    <>
      <button
        value={value} 
        type={type}
        onClick={onClick}
         style={style}
        className={className}>
           {children}</button>
    </>
  );
};

export default ButtonField;
