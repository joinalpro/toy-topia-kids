import { Link } from "react-router";
import logo from "../assets/err.jpg"
import Container from "../shard/Container";
const ErrorPage = () => {
  return (
    <>
      <title>Error || Page</title>
      <Container className="flex flex-col items-center justify-center h-screen">
        <img className="max-w-64" src={logo} alt="Not found page" />
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-700 mt-2">
            Oops! Toy not found
          </h2>
          <p className="text-gray-600 mt-3 max-w-md">
            Looks like this toy rolled away! The page you’re looking for doesn’t
            exist or may have been moved.
          </p>

          <Link
            to="/"
            className="mt-6 btn btn-outline"
          >
           Back to Home
          </Link>
        </div>
      </Container>
    </>
  );
}

export default ErrorPage