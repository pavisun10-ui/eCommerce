import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {

    const navigate = useNavigate();

    const handlePageError= () =>{
         navigate('/Products');
    }

  return (
    <>
      <p className="error">404</p>
      <div className="error-text">Ooops!!! The page you are looking for is not found</div>
      <button onClick={handlePageError}>Back to home</button>
    </>
  );
};

export default NotFoundPage;
