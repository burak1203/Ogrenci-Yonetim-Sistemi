import { Link } from "react-router-dom";

const ButtonLink = ({ text, toAction }) => {
  return (
    <Link className="btn btn-primary mb-2 shadow-sm" to={toAction}>
      {text}
    </Link>
  );
};

export default ButtonLink;
