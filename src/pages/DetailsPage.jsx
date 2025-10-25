import { useParams } from "react-router";
import Container from "../shard/Container";
import useToys from "../hooks/useToys";
import LoadingSpinner from "../shard/LoadingSpinner";
import ErrorPage from "./ErrorPage";
import ToyDetailsCard from "../section/ToyDetailsCard";

const DetailsPage = () => {
  const { id } = useParams();
  const [toys, loading, err] = useToys();
  if (loading) return <LoadingSpinner />;
  if (err) return <ErrorPage />;

  const findToy = toys.find((toy) => toy.toyId === Number(id));
  return (
    <>
      <title>{findToy.toyName}</title>
      <Container>
        <ToyDetailsCard toy={findToy} />
      </Container>
    </>
  );
};

export default DetailsPage;
