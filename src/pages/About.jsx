import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-gray-50 px-4 py-16 ">
      <div className="mx-auto max-w-6xl mt-10">

        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="mb-2 font-semibold uppercase tracking-wider text-orange-500">
            About Us
          </p>

          <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
            Welcome to BuyBasket
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Your trusted destination for quality products, great prices,
            and a simple online shopping experience.
          </p>
        </div>

        {/* About Content */}
        <div className="grid items-center gap-10 md:grid-cols-2">

          {/* Image */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80"
              alt="Online shopping"
              className="h-[400px] w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="mb-5 text-3xl font-bold text-gray-800">
              Making Shopping Easy & Enjoyable
            </h2>

            <p className="mb-4 leading-7 text-gray-600">
              At ShopNest, we believe online shopping should be simple,
              convenient, and enjoyable. Our platform brings a wide range
              of products together so you can find what you need in one place.
            </p>

            <p className="mb-6 leading-7 text-gray-600">
              We focus on providing quality products, affordable prices,
              secure shopping, and a smooth customer experience.
            </p>

            {/* Features */}
            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 text-2xl">🚚</div>
                <h3 className="font-bold text-gray-800">
                  Fast Delivery
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Quick and reliable delivery to your doorstep.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 text-2xl">🔒</div>
                <h3 className="font-bold text-gray-800">
                  Secure Shopping
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your shopping experience is safe and secure.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 text-2xl">💰</div>
                <h3 className="font-bold text-gray-800">
                  Best Prices
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Great products at affordable prices.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-2 text-2xl">❤️</div>
                <h3 className="font-bold text-gray-800">
                  Customer First
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your satisfaction is our priority.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-4">

          <div className="rounded-xl bg-white p-6 text-center shadow-md">
            <h3 className="text-3xl font-bold text-orange-500">10K+</h3>
            <p className="mt-2 text-gray-500">Happy Customers</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow-md">
            <h3 className="text-3xl font-bold text-orange-500">5K+</h3>
            <p className="mt-2 text-gray-500">Products</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow-md">
            <h3 className="text-3xl font-bold text-orange-500">50+</h3>
            <p className="mt-2 text-gray-500">Categories</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow-md">
            <h3 className="text-3xl font-bold text-orange-500">24/7</h3>
            <p className="mt-2 text-gray-500">Support</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;