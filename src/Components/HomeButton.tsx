import {useNavigate} from "react-router-dom";

const HomeButton = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/');
  };

  return (
    <button onClick={handleClick} className="home-button btn btn-secondary">
      Home
    </button>
  );
};

export default HomeButton;