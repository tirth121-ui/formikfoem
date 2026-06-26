import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";


// ====================== CONTACT FORM ======================

const ContactSchema = Yup.object({
  fullName: Yup.string()
    .min(2, "Full Name must be at least 2 characters")
    .required("Full Name is Required"),

  email: Yup.string()
    .email("Invalid Email Address")
    .required("Email is Required"),

  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is Required"),
});

function ContactForm() {
  return (
    <Formik
      initialValues={{
        fullName: "",
        email: "",
        message: "",
      }}
      validationSchema={ContactSchema}
      onSubmit={(values, { resetForm }) => {
        console.log(values);
        resetForm();
      }}
    >
      <div className="max-w-2xl mx-auto rounded-3xl border border-white/20 bg-white/80 backdrop-blur-xl shadow-2xl p-8 md:p-10 transition-all duration-500 hover:shadow-blue-400/30">

        <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 bg-clip-text text-transparent mb-8">
          Contact Form
        </h2>

        <Form className="space-y-6">

          {/* Full Name */}

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Full Name
            </label>

            <Field
              type="text"
              name="fullName"
              placeholder="Enter your Full Name"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500"
            />

            <ErrorMessage
              name="fullName"
              component="div"
              className="text-red-500 text-sm font-medium mt-2"
            />
          </div>

          {/* Email */}

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Email Address
            </label>

            <Field
              type="email"
              name="email"
              placeholder="Enter your Email Address"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500"
            />

            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm font-medium mt-2"
            />
          </div>

          {/* Message */}

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Message
            </label>

            <Field
              as="textarea"
              rows="5"
              name="message"
              placeholder="Enter your Message"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 resize-none text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500"
            />

            <ErrorMessage
              name="message"
              component="div"
              className="text-red-500 text-sm font-medium mt-2"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-blue-500/40 active:scale-95"
          >
            Submit
          </button>

        </Form>
      </div>
    </Formik>
  );
}

// SIGN-UP FORM 

const SignupSchema = Yup.object({
  email: Yup.string()
    .email("Invalid Email Address")
    .required("Email is Required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is Required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is Required"),
});

function SignupForm() {
  return (
    <Formik
      initialValues={{
        email: "",
        password: "",
        confirmPassword: "",
      }}
      validationSchema={SignupSchema}
      onSubmit={(values, { resetForm }) => {
        alert("Sign Up completed successfully!");
        console.log(values);
        resetForm();
      }}
    >
      <div className="max-w-2xl mx-auto rounded-3xl border border-white/20 bg-white/80 backdrop-blur-xl shadow-2xl p-8 md:p-10 transition-all duration-500 hover:shadow-green-400/30">

        <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-emerald-500 via-green-600 to-lime-600 bg-clip-text text-transparent mb-8">
          Sign-Up Form
        </h2>

        <Form className="space-y-6">

          {/* Email */}

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Email Address
            </label>

            <Field
              type="email"
              name="email"
              placeholder="Enter your Email Address"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-green-300 focus:border-green-500"
            />

            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm font-medium mt-2"
            />
          </div>

          {/* Password */}

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Password
            </label>

            <Field
              type="password"
              name="password"
              placeholder="Enter your Password"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-green-300 focus:border-green-500"
            />

            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500 text-sm font-medium mt-2"
            />
          </div>

          {/* Confirm Password */}

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Confirm Password
            </label>

            <Field
              type="password"
              name="confirmPassword"
              placeholder="Confirm your Password"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-green-300 focus:border-green-500"
            />

            <ErrorMessage
              name="confirmPassword"
              component="div"
              className="text-red-500 text-sm font-medium mt-2"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 via-green-600 to-lime-600 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-green-500/40 active:scale-95"
          >
            Sign Up
          </button>

        </Form>

      </div>
    </Formik>
  );
}
// FEEDBACK FORM 

const FeedbackSchema = Yup.object({
  studentName: Yup.string()
    .required("Student Name is Required")
    .min(2, "Student Name must be at least 2 characters"),

  age: Yup.number()
    .min(18, "Age must be at least 18")
    .max(99, "Age must be below 100")
    .required("Age is Required"),

  course: Yup.string()
    .required("Please select a course"),

  comments: Yup.string()
    .test("comments-length","Comments must be at least 15 characters",
    (value) => !value || value.length >= 15
    ),
});

function FeedbackForm() {
  return (
    <Formik
      initialValues={{
        studentName: "",
        age: "",
        course: "",
        comments: "",
      }}
      validationSchema={FeedbackSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        setTimeout(() => {
          console.log(values);
          alert("Feedback Submitted Successfully!");
          resetForm();
          setSubmitting(false);
        }, 2000);
      }}
    >
      {({ isSubmitting }) => (
        <div className="max-w-2xl mx-auto rounded-3xl border border-white/20 bg-white/80 backdrop-blur-xl shadow-2xl p-8 md:p-10 transition-all duration-500 hover:shadow-purple-500/30">

          <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-700 bg-clip-text text-transparent mb-8">
            Course Feedback Form
          </h2>

          <Form className="space-y-6">

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
                Student Name
              </label>

              <Field
                type="text"
                name="studentName"
                placeholder="Enter your Name"
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500"
              />

              <ErrorMessage
                name="studentName"
                component="div"
                className="text-red-500 text-sm font-medium mt-2"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
                Age
              </label>

              <Field
                type="number"
                name="age"
                placeholder="Enter Age"
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500"
              />

              <ErrorMessage
                name="age"
                component="div"
                className="text-red-500 text-sm font-medium mt-2"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
                Course
              </label>

              <Field
                as="select"
                name="course"
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500"
              >
                <option value="">Select Course</option>
                <option value="React">React</option>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="NodeJS">Node JS</option>
              </Field>

              <ErrorMessage
                name="course"
                component="div"
                className="text-red-500 text-sm font-medium mt-2"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 mb-2">
                Comments (Optional)
              </label>

              <Field
                as="textarea"
                rows="5"
                name="comments"
                placeholder="Write your feedback..."
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 resize-none text-gray-700 placeholder-gray-400 shadow-md transition duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500"
              />

              <ErrorMessage
                name="comments"
                component="div"
                className="text-red-500 text-sm font-medium mt-2"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-700 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-purple-500/40 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </button>

          </Form>

        </div>
      )}
    </Formik>
  );
}


export default function FormikYupValidation() {
  const [activeForm, setActiveForm] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-gray-100 to-purple-100 py-10 px-4">

      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Formik & Yup Validation
      </h1>

      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <button
          onClick={() => setActiveForm("contact")}
          className={`px-6 py-3 rounded-lg font-semibold transition duration-300 ${
            activeForm === "contact"
              ? "bg-blue-600 text-white"
              : "bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
          }`}
        >
          Contact Form
        </button>

        <button
          onClick={() => setActiveForm("signup")}
          className={`px-6 py-3 rounded-lg font-semibold transition duration-300 ${
            activeForm === "signup"
              ? "bg-green-600 text-white"
              : "bg-white border-2 border-green-600 text-green-600 hover:bg-green-50"
          }`}
        >
          Sign-Up Form
        </button>

        <button
          onClick={() => setActiveForm("feedback")}
          className={`px-6 py-3 rounded-lg font-semibold transition duration-300 ${
            activeForm === "feedback"
              ? "bg-purple-600 text-white"
              : "bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50"
          }`}
        >
          Feedback Form
        </button>
      </div>

      {activeForm === "contact" && <ContactForm />}

      {activeForm === "signup" && <SignupForm />}

      {activeForm === "feedback" && <FeedbackForm />}

    </div>
  );
}