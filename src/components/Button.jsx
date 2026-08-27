import "./Button.css";

function Button({ children, disabled }) {
  return (
    <button
      type="submit"
      className="button"
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
