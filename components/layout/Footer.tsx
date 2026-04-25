import Link from "next/link";
import Image from "next/image";
import logo from "@/public/rasm-menswear-style.svg";

const Footer = () => (
  <footer className="border-t border-border bg-primary text-primary-foreground ">
    <div className="max-w-7xl mx-auto py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <Image
            src={logo}
            alt="rasm-menswear-style-logo"
            className="w-[200px] h-fit brightness-0 invert"
            priority
          />

          <p className="mt-3 text-sm leading-relaxed opacity-80">
            Tradition, redefined. Premium men's Panjabi crafted with love and
            heritage.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li>
              <Link
                href="/collection"
                className="hover:opacity-100 transition-opacity"
              >
                Collection
              </Link>
            </li>

            <li>
              <Link
                href="/size-guide"
                className="hover:opacity-100 transition-opacity"
              >
                Size Guide
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="hover:opacity-100 transition-opacity"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Get in Touch</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li>Phone: +880 1632-963486</li>
            <li>Email: rasmbrand@gmail.com</li>
            <li>WhatsApp: +880 1632-963486</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Rasm. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
