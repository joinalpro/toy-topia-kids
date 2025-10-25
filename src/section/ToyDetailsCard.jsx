import { Rating } from "@smastrom/react-rating";
import { toast } from "react-toastify";

const ToyDetailsCard = ({ toy }) => {
  const {
    pictureURL,
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
    subCategory,
  } = toy || {}

  const handleTyNow = e =>{
    e.preventDefault()
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    if (name && email) {
      toast.success("Congratulation");
      form.reset()
    }
  }

  return (
    <div className="md:flex gap-8 my-16">
      <div className="md:w-1/2 flex items-center justify-center">
        <img
          src={pictureURL}
          alt={toyName}
          className="object-cover rounded w-full h-[400px] md:h-[500px]"
        />
      </div>
      <div className="md:w-1/2 space-y-4">
        <h1 className="text-3xl font-semibold mt-4 md:mt-0">{toyName}</h1>
        <p className="text-gray-600 font-medium">{subCategory}</p>
        <Rating style={{ maxWidth: 80 }} value={rating} readOnly />
        <h2 className="text-2xl font-bold">${price}</h2>

        <p className="text-gray-700 leading-relaxed">{description}</p>

        <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4">
          <div>
            <p className="font-semibold text-gray-800">Seller:</p>
            <p className="text-gray-600">{sellerName}</p>
            <p className="text-gray-500 text-sm">{sellerEmail}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-800">In Stock:</p>
            <p className="text-gray-600">{availableQuantity} pcs</p>
          </div>
        </div>
        <form onSubmit={handleTyNow} className="grid md:grid-cols-2 gap-4 md:gap-6 lg:mt-9">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your Name"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Your Email"
              required
            />
          </fieldset>
          <button type="submit" className="btn btn-outline">Try Now</button>
        </form>
      </div>
    </div>
  );
};

export default ToyDetailsCard;
