import useToys from "../hooks/useToys"
import ErrorPage from "../pages/ErrorPage"
import Container from "../shard/Container"
import LoadingSpinner from "../shard/LoadingSpinner"
import ToysCard from "./ToysCard"

const Toys = () => {
  const [toys, loading, err] = useToys()
  if(loading) return <LoadingSpinner />
  if(err) return <ErrorPage />
  return (
    <Container className="space-y-8 my-16">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-4xl font-bold">Featured Collection</h2>
        <p className="text-gray-700">Add featured products to weekly lineup</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {toys.map((toy) => (
          <ToysCard key={toy.toyId} toy={toy} />
        ))}
      </div>
    </Container>
  );
}

export default Toys