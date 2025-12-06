import React from "react";
import Logo from "../../assets/logo.png";

function Footer() {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/5 py-10 md:py-16 flex flex-col md:flex-row items-center justify-between">
      <div>
        <img src={Logo} className="w-20" />
        <p className="max-w-[410px] mt-6 text-card-foreground text-sm leading-relaxed">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum unde
          quaerat eveniet cumque accusamus atque qui error quo enim fugiat?
        </p>
      </div>

      <div className="flex flex-wrap justify-between w-full md:w-auto mt-10 md:mt-0">
        <div className="flex justify-between w-full md:min-w-[450px] gap-5 flex-col md:flex-row">
          <div>
            <h3 className="font-bold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>Home</li>
              <li>Best Sellers</li>
              <li>Offers & Deals</li>
              <li>Contact Us</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Need Help?</h3>
            <ul className="space-y-2">
              <li>Delivery Information</li>
              <li>Return & Refund Policy</li>
              <li>Payment Methods</li>
              <li>Track your Order</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Follow Us</h3>
            <ul className="space-y-2">
              <li>Instagram</li>
              <li>Twitter</li>
              <li>Facebook</li>
              <li>YouTube</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
