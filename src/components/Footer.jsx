import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import Container from "../shard/Container";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content py-10">
      <Container className="footer sm:footer-horizontal">
        <aside>
          <h2 className="text-2xl">ToyToia</h2>
          <p className="text-gray-600 text-sm max-w-[30ch]">
            Discover joy in every toy! ToyVerse brings you the most adorable,
            safe, and fun toys for every child. Learn, play, and grow with
            creativity.
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Quick Links</h6>
          <a className="link link-hover">Shop Toys</a>
          <a className="link link-hover">Educational Games</a>
          <a className="link link-hover">Plushies & Dolls</a>
          <a className="link link-hover">Gift Ideas</a>
        </nav>
        <nav>
          <h6 className="footer-title">Policies</h6>
          <a className="link link-hover">Terms & Conditions</a>
          <a className="link link-hover">Privacy Policy</a>
          <a className="link link-hover">Return Policy</a>
          <a className="link link-hover">FAQ</a>
        </nav>
        <nav>
          <h6 className="footer-title">Follow Us</h6>
          <div className="flex gap-4 text-2xl">
            <a href="#" className="">
              <FaFacebookF />
            </a>
            <a href="#" className="">
              <FaInstagram />
            </a>
            <a href="#" className="">
              <FaTwitter />
            </a>
            <a href="#" className="">
              <FaYoutube />
            </a>
          </div>
          <p className="text-xs text-gray-500 mt-5">
            © {new Date().getFullYear()} ToyVerse. All rights reserved.
          </p>
        </nav>
      </Container>
    </footer>
  );
}

export default Footer