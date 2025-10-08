
import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-center p-4">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Ajit Kumar Sharma | Built with ❤ using React
      </p>
    </footer>
  );
}

export default Footer;