import React from "react";
import { Link } from "react-router-dom";
import homeImage from "../assets/Home.png";
import Flood from "../assets/Flood.png";
import Fire from "../assets/Fire.png";
import Earthquake from "../assets/Earthquake.png";
import Landslide from "../assets/Landslide.png";

const Home = () => {
  return (
    <>
      {/* Navigation Bar */}
      <div className="bg-black text-white p-6 h-24 flex items-center">
        <nav className="flex items-center justify-between w-full max-w-6xl mx-auto text-xl font-medium">
          <div className="flex gap-8">
            <Link to="/" className="hover:text-gray-300">
              Home
            </Link>

            <Link to="/about" className="hover:text-gray-300">
              About
            </Link>

            <Link to="/features" className="hover:text-gray-300">
              Features
            </Link>

            <Link to="/funding" className="hover:text-gray-300">
              Funding
            </Link>

            <Link to="/reports" className="hover:text-gray-300">
              Report
            </Link>

            <Link to="/contact" className="hover:text-gray-300">
              Contacts
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/donate"
              className="bg-red-600 hover:bg-red-700 px-5 py-2.5 rounded font-semibold"
            >
              Donate
            </Link>

            <Link to="/register" className="hover:text-gray-300">
              Register
            </Link>

            <Link
              to="/login"
              className="border border-white px-5 py-2 rounded hover:bg-white hover:text-black"
            >
              Login
            </Link>
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative">
        {/* Background Image */}
        <img
          src={homeImage}
          alt="Disaster Relief"
          className="w-full h-[500px] object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start px-8 md:px-16">
          {/* Heading */}
          <h1 className="text-white text-4xl md:text-6xl font-bold max-w-3xl">
            Disaster Relief
            <br />
            Coordination Platform
          </h1>

          {/* Description */}
          <p className="text-white text-lg md:text-xl mt-5 max-w-2xl">
            Report needs and match donations to what is needed, and track every
            resource, even when the internet is down.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <Link
              to="/reports"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Report a Need
            </Link>

            <Link
              to="/features"
              className="border border-white text-white hover:bg-white hover:text-black px-6 py-3 rounded-lg font-semibold"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="bg-[#064e3b] py-12 px-6">
        {/* White Container */}
        <div className="max-w-7xl w-full mx-auto bg-white rounded-xl p-10 md:p-12 min-h-[500px]">
          {/* Section Heading */}
          <h3 className="text-black text-sm font-semibold">Our Services</h3>

          <h2 className="text-black text-2xl md:text-3xl font-bold py-4">
            We help communities prepare, respond and recover.
          </h2>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Card 1 */}
            <div className="bg-[#176b59] h-32 rounded-md p-3">
              <h3 className="text-white text-sm font-bold">
                Disaster and Need Reporting
              </h3>

              <p className="text-white text-xs mt-2 leading-5">
                Record disasters, locations, resources, quantities, severity and
                affected people.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Verification and Reliability
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                See each report's source, status, update time and any
                conflicting information.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Offline Mode and Sync
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Report without internet. Entries stay on your device and sync
                when you reconnect.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                AI Priority Assessment
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Ranks needs by severity, population, criticality, shortage and
                waiting time.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Population Impact Mapping
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Maps affected, missing, injured, rescued and safe people by
                district and ward.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Area Decision Support
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Compares areas and recommends where to act first and shows why.
              </p>
            </div>

            {/* Card 7 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Donation and Resource Management
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Track donated goods, quantities, locations and availability.
              </p>
            </div>

            {/* Card 8 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                AI Resource Matching
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Matches stock to needs by type, quantity, location and priority,
                including partial matches.
              </p>
            </div>

            {/* Card 9 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Distribution and Gap Tracking
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Follow what was allocated and distributed, and what is still
                unmet.
              </p>
            </div>

            {/* Card 10 */}
            <div className="bg-white h-32 rounded-md p-3 border border-gray-200 shadow-sm">
              <h3 className="text-gray-800 text-sm font-bold">
                Financial Funding Management
              </h3>

              <p className="text-gray-600 text-xs mt-2 leading-5">
                Track money by area and purpose, with verified payment
                references.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Flood */}
        <div className="bg-[#F1F1EB] p-2 rounded-xl shadow-md">
          <img
            src={Flood}
            alt="Flood"
            className="w-full h-64 object-cover rounded-lg"
          />
          <p className="font-bold mt-3">Flood</p>
        </div>

        {/* Earthquake */}
        <div className="bg-[#F1F1EB] p-2 rounded-xl shadow-md">
          <img
            src={Earthquake}
            alt="Earthquake"
            className="w-full h-64 object-cover rounded-lg"
          />
          <p className="font-bold mt-3">Earthquake</p>
        </div>

        {/* Landslide */}
        <div className="bg-[#F1F1EB] p-2 rounded-xl shadow-md">
          <img
            src={Landslide}
            alt="Landslide"
            className="w-full h-64 object-cover rounded-lg"
          />
          <p className="font-bold mt-3">Landslide</p>
        </div>

        {/* Fire */}
        <div className="bg-[#F1F1EB] p-2 rounded-xl shadow-md">
          <img
            src={Fire}
            alt="Fire"
            className="w-full h-64 object-cover rounded-lg"
          />
          <p className="font-bold mt-3">Fire</p>
        </div>
      </div>

      {/* Footer section */}
      <footer className="w-full bg-[#0B2A4A] text-slate-300">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-8 md:grid-cols-3">
          <div>
            <h2 className="mb-3 text-lg font-bold text-white">ReliefBridge</h2>
            <p className="max-w-xs text-sm leading-6">
              Coordinating disaster relief, from the first report to the final
              delivery.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="mb-3 text-sm font-bold text-white">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/reports" className="hover:text-white">
                  Reports
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 text-sm font-bold text-white">Contact Us</h2>
            <address className="space-y-2 text-sm not-italic">
              <p>
                Email:{" "}
                <a
                  href="mailto:np03cs4a240185@heraldcollege.edu.np"
                  className="hover:text-white"
                >
                  np03cs4a240185@heraldcollege.edu.np
                </a>
              </p>
              <p>Phone: [your phone number]</p>
              <p>Address: [your address]</p>
            </address>
          </div>
        </div>

        <div className="mx-auto max-w-6xl border-t border-slate-700 px-6 py-4 text-center text-sm">
          © {new Date().getFullYear()} ReliefBridge. All Rights Reserved.
        </div>
      </footer>
    </>
  );
};

export default Home;
