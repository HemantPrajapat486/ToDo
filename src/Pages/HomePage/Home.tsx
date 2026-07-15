import "./Home.css";

const Home = () => {
  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8 text-center">
            <h1 className="display-5 fw-bold mb-3">Welcome to My Todo App</h1>

            <p className="lead text-muted">
              Manage your tasks efficiently and stay organized with our
              user-friendly interface. Sign up or log in to get started!
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
