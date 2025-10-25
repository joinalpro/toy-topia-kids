import { Rating } from "@smastrom/react-rating";
import { Link } from "react-router";
const ToysCard = ({ toy }) => {
  const { toyName, price, rating, availableQuantity, pictureURL, toyId } =
    toy || {};
  return (
    <div
      data-aos="flip-left"
      data-aos-easing="ease-out-cubic"
      className="card bg-base-100 shadow-sm"
    >
      <figure className="px-5 pt-5">
        <img
          src={pictureURL}
          alt={toyName}
          className="rounded-xl h-52 object-cover w-full"
        />
      </figure>
      <div className="p-5 space-y-2">
        <h2 className="text-xl">{toyName}</h2>
        <p className="flex items-center justify-between">
          <span>
            <span className="text-gray-500">AAQuantity</span> :{" "}
            {availableQuantity}
          </span>
          <span className="text-gray-700">${price}</span>
        </p>
        <Rating style={{ maxWidth: 80 }} value={rating} readOnly />
        <div className="mt-4">
          <Link
            to={`/details/${toyId}`}
            className="w-full btn btn-outline rounded cursor-pointer"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToysCard;