import React from "react";
import { Heart } from "lucide-react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-left">

        <p>
          © {year} Student Notes Manager.
          All Rights Reserved.
        </p>

      </div>

      <div className="footer-right">

        <span>
          Built with
        </span>

        <Heart
          size={16}
          className="footer-heart"
        />

        <span>
          using React & Flask
        </span>

      </div>

    </footer>
  );
}

export default Footer;