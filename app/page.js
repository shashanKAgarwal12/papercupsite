"use client";
import "./globals.css";
import Cards from "./card/page";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { z } from "zod";

//Adding the Validation on the Form

const formSchema = z.object({
  Name: z.string().min(1, "Name is required").max(30),
  Phone: z.string().min(1, "Phone number must be at least 10 digits").max(10),
  Email: z.email("Invalid email address"),
});

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);

  // Convert FormData to an object
  const data = Object.fromEntries(formData.entries());

  // Validate the data
  const result = formSchema.safeParse(data);
  if (!result.success) {
    result.error.errors.forEach((error) => {
      toast.error(error.message);
    });
    return;
  }

  try {
    const response = await fetch("https://sheetdb.io/api/v1/lu6gu1oizdr7s", {
      method: "POST",
      body: formData,
    });
    if (response.ok) {
      toast.success("Form submitted successfully!");
      form.reset();
    } else {
      toast.error("Error submitting form. Please try again.");
    }
  } catch (error) {
    toast.error(
      "An error occurred. Please check your connection and try again."
    );
  }
}

export default function Home() {
  return (
    <div>
      <section className="bg-[#051822] text-white pt-0 lg:pt-10 pb-10 px-4 lg:px-6">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row lg:space-x-10 space-y-6 lg:space-y-0 items-center">
            <div className=" space-y-4 lg:space-y-6 lg:w-[60%] flex flex-col items-center lg:items-start">
              <h1 className="text-3xl lg:text-5xl font-semibold leading-normal text-center lg:text-left">
                Best Paper Cup Machine Manufacturer in India
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed text-center lg:text-left">
                papercupmachine.co.in is one of the leading paper cup machine
                manufacturers in India offering a complete range of fully
                automatic, high-speed paper cup making machines that produce
                high-quality disposable paper cups for businesses of all sizes.
              </p>
              <div>
                <ul className="space-y-4">
                  <li className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    High-speed production from 120 to 180 cups per minute
                  </li>
                  <li className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    Eco-friendly and energy-efficient technology
                  </li>
                  <li className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    Easy to operate with low maintenance cost
                  </li>
                  <li className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    Customizable for various cup sizes, from 2 to 32 oz
                  </li>
                  <button className="flex items-center cursor-pointer text-white font-medium px-6 py-2 hover:scale-105 transition-all duration-400 rounded-md blink-bg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-phone mr-2 w-5 h-5"
                    >
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +91 95494 44484
                  </button>
                </ul>
              </div>
            </div>
            <div className="rounded-lg border shadow-sm bg-[#7c5841] lg:pt-8 px-8 pb-8 pt-4 text-white lg:w-[40%] w-full">
              <div className="lg:text-2xl text-xl font-bold lg:mb-6 mb-4">
                Get Your Free Quote Today!
              </div>
              <form
                onSubmit={handleSubmit}
                id="sheetdb_form"
                action="https://sheetdb.io/api/v1/lu6gu1oizdr7s"
                method="POST"
                className="space-y-4"
              >
                <input
                  className="flex h-10 w-full rounded-md border-input px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white text-gray-900 border-0"
                  type="text"
                  name="Name"
                  placeholder="Full Name"
                />
                <div className="relative">
                  <input
                    className="flex h-10 w-full rounded-md border-input px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white text-gray-900 border-0"
                    type="text"
                    name="Phone"
                    placeholder="Phone Number"
                  />
                </div>
                <input
                  className="flex h-10 w-full rounded-md border-input px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white text-gray-900 border-0"
                  type="text"
                  name="Email"
                  placeholder="Email Address"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 w-full bg-white text-[#7c5841] hover:bg-gray-100 font-semibold text-[1rem] py-3"
                >
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-4 lg:px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
          </div>
          <div>
            <ul className="text-center grid md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div>
                <li className="bg-[#7c584134] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-zap-icon lucide-zap text-[#72462b]"
                  >
                    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                  </svg>
                </li>
                <div className="font-semibold text-gray-900 mb-2">
                  High-Quality Machines
                </div>
              </div>
              <div>
                <li className="bg-[#7c584134] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-settings-icon lucide-settings text-[#72462b]"
                  >
                    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </li>
                <div className="font-semibold text-gray-900 mb-2">
                  Customizable Solutions
                </div>
              </div>
              <div>
                <li className="bg-[#7c584134] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-leaf-icon lucide-leaf text-[#72462b]"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </li>
                <div className="font-semibold text-gray-900 mb-2">
                  Eco-Friendly Focus
                </div>
              </div>
              <div>
                <li className="bg-[#7c584134] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-handshake-icon lucide-handshake text-[#72462b]"
                  >
                    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                    <path d="m21 3 1 11h-2" />
                    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                    <path d="M3 4h8" />
                  </svg>
                </li>
                <div className="font-semibold text-gray-900 mb-2">
                  Comprehensive Support
                </div>
              </div>
              <div>
                <li className="bg-[#7c584134] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-indian-rupee-icon lucide-indian-rupee text-[#72462b]"
                  >
                    <path d="M6 3h12" />
                    <path d="M6 8h12" />
                    <path d="m6 13 8.5 8" />
                    <path d="M6 13h3" />
                    <path d="M9 13c6.667 0 6.667-10 0-10" />
                  </svg>
                </li>
                <div className="font-semibold text-gray-900 mb-2">
                  Cost-Effective Pricing
                </div>
              </div>
            </ul>
          </div>
        </div>
      </section>
      <section className="py-16 px-4 lg:px-6 bg-gray-100">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 flex flex-col items-center lg:items-start">
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 text-center lg:text-left">
                Affordable Paper Cup Machine Price in India
              </div>
              <p className="text-lg text-gray-600 leading-relaxed text-center lg:text-left">
                Looking for the best paper cup making machine price in India? We
                offer competitive pricing for high-speed machines that deliver
                efficiency and durability. Whether you are starting a small
                business or scaling up production, our machines are designed to
                meet your needs. Contact us for a detailed paper cup machine
                price list tailored to your requirements.
              </p>
              <div>
                <ul className="grid grid-cols-2 gap-4">
                  <li className="flex items-center space-x-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span className="text-gray-700">
                      ISO Certified Machines
                    </span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span className="text-gray-700">Advanced Features</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span className="text-gray-700">Flexible Financing</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span className="text-gray-700">Nationwide Support</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                <button className="flex text-white px-6 hover:scale-105 transition-all duration-300 text-[1rem] rounded-md py-2 mix-blink-bg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-phone mr-2 w-5 h-5"
                  >
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                  +91 95494 44484
                </button>
                <button className="flex hover:scale-105 transition-all duration-300 border border-[#051822] text-[#051822] hover:bg-[#051822] hover:text-white px-6 rounded-md py-2 group">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="lucide lucide-message-circle-code-icon lucide-message-circle-code mr-2"
                  >
                    <path d="M10 9.5 8 12l2 2.5" />
                    <path d="m14 9.5 2 2.5-2 2.5" />
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
                  </svg>
                  <div>Get Price List</div>
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="rounded-lg border bg-card w-full max-w-md bg-gradient-to-br from-[#051822] to-slate-700 text-white shadow-xl">
                <div className="p-8 text-center">
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-[#7c5841] text-white mb-4">
                    Best Value
                  </div>
                  <div className="mb-6">
                    <div className="text-sm text-gray-200 mb-2">
                      Starting at
                    </div>
                    <div className="text-4xl lg:text-5xl font-bold mb-2">
                      ₹5 Lakhs
                    </div>
                    <div className="text-sm text-gray-200">
                      *Price varies by model and specifications
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8">
                    <div className="flex items-center justify-center space-x-2">
                      <li className="flex items-center space-x-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span className="text-sm">High-Speed Production</span>
                      </li>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <li className="flex items-center space-x-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span className="text-sm">1 Year Warranty</span>
                      </li>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <li className="flex items-center space-x-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span className="text-sm">Free Installation</span>
                      </li>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <li className="flex items-center space-x-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span className="text-sm">Training Included</span>
                      </li>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <li className="flex items-center space-x-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className="lucide lucide-circle-check-big-icon text-[#d69268] lucide-circle-check-big mr-2"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span className="text-sm">24/7 Support</span>
                      </li>
                    </div>
                  </ul>
                  <button className="inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 text-[1rem] w-full bg-[#7c5841] hover:bg-[#7c5841] text-white font-semibold py-3">
                    Request Custom Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-4 lg:px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-4">
              One Stop Solution For All Paper Cup Making Machines
            </h2>
            <p className="text-xl text-gray-600 max-w-6xl mx-auto">
              Discover top-quality paper cup making machines at unbeatable
              prices. Our one-stop solution offers advanced, reliable, and
              efficient machines for all your production needs. Boost your
              business with easy-to-use equipment, excellent support, and fast
              delivery. Start crafting eco-friendly cups today!
            </p>
          </div>
          <div>
            <Cards />
          </div>
        </div>
      </section>
      <section className="bg-[#051822] text-white py-16 px-4 lg:px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">
              Over 40+ Years of Experience in the Disposable Paper Cup Machinery
              Industry
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#e6a57e] mb-2">
                1500+
              </div>
              <div className="text-lg">Machines Installed Worldwide</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#e6a57e] mb-2">
                1000+
              </div>
              <div className="text-lg">Satisfied Clients Globally</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#e6a57e] mb-2">
                30+
              </div>
              <div className="text-lg">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#e6a57e] mb-2">
                90%
              </div>
              <div className="text-lg">Customer Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#7c5841] text-white py-16 px-4 lg:px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Buy Fully Automatic Paper Cup Machine for Sale in India
          </h2>
          <p className="text-xl mb-8 max-w-4xl mx-auto">
            Get a reliable fully automatic paper cup making machine for sale in
            India. Our machine is equipped with cutting-edge technology that
            delivers high-speed, eco-friendly production to meet market demands.
            Contact us today to request your free quote for the latest pricing.
          </p>
        </div>
      </section>
      <footer className="bg-[#051822] text-white py-12 px-4 lg:px-6">
        <div className="container mx-auto flex flex-col items-center">
          <div className="grid md:grid-cols-2 gap-12 mb-8 lg:w-[60%] w-full">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                Enquire For Latest Paper Cup
                <span className="text-[#d69268]"> Machine Price</span>
              </h2>
              <form className="space-y-4 mt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    className="flex h-10 w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-transparent border-gray-600 text-white placeholder:text-gray-400"
                    type="text"
                    placeholder="Name"
                  />
                  <div className="relative">
                    <input
                      className="flex h-10 w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-transparent border-gray-600 text-white placeholder:text-gray-400"
                      type="text"
                      placeholder="Phone"
                    />
                  </div>
                </div>
                <input
                  className="flex h-10 w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-transparent border-gray-600 text-white placeholder:text-gray-400"
                  type="text"
                  placeholder="Email"
                />
                <button className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 py-2 bg-[#7c5841] hover:bg-[#7c5841]/90 text-white px-8 hover:scale-105 transition-all duration-300 text-[1rem]">
                  Request A Quote
                </button>
              </form>
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-6">
                Contact us
              </h2>
              <div className="space-y-4 cursor-pointer">
                <div className="flex items-center space-x-3 hover:scale-105 transition-all duration-300">
                  <div className="bg-[#7c5841] p-2 rounded-full mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-phone-icon lucide-phone"
                    >
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                  </div>
                  +91 95494 44484
                </div>
                <div className="flex items-center space-x-3 hover:scale-105 transition-all duration-300">
                  <div className="bg-[#7c5841] p-2 rounded-full mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-mail-icon lucide-mail"
                    >
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                  </div>
                  info@papercupmachine.co.in
                </div>
                <div className="flex items-center space-x-3 hover:scale-105 transition-all duration-300">
                  <div className="bg-[#7c5841] p-2 rounded-full mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="lucide lucide-globe-icon lucide-globe"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                      <path d="M2 12h20" />
                    </svg>
                  </div>
                  www.papercupmachine.co.in
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 w-full pt-8 mb-10 flex justify-center items-center">
          <p className="text-gray-400 mb-4 md:mb-0 text-center">
            Copyright © 2025 , PaperCupMachine.co.in. All Rights Reserved
          </p>
        </div>
      </footer>
      <div className="fixed bottom-0 w-full cursor-pointer z-50 mix-blink-bg py-4 text-white text-center mix-blink text-lg bg-[#051822]">
        READY? CLICK TO CALL
      </div>
    </div>
  );
}
