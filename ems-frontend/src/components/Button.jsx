const Button = ({ text, onClick }) => {
  return (
    <button className="btn btn-primary mb-2 shadow-sm" onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
