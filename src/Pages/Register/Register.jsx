import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import logimg from '../../assets/msg.png';
import axios from 'axios';

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Enter your email... email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
});

function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-[72px] flex flex-col lg:flex-row items-center ">
      {/* الصورة */}
      <div className="lg:w-1/2 hidden lg:flex items-center justify-center ">
        <img
          src={logimg}
          alt="Register"
          className="w-70 h-auto object-contain"
        />  
      </div>

      {/* الفورم */}
      <div className="lg:w-1/2 w-full flex items-center justify-center p-6">
        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            const { firstName, lastName, email, password } = values;

            try {
              await axios.post('http://localhost:3001/users', {
                firstName,
                lastName,
                email,
                password,
              });

              console.log('User registered successfully');
              resetForm();
              navigate('/Login');
            } catch (error) {
              console.error('Error registering user:', error);
            }

            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="w-full max-w-md bg-white py-6 px-6 rounded-lg shadow-lg">
              <h2 className="font-bold text-3xl mb-6 text-center text-red-600 ">
                Register Page
              </h2>

              <div className="flex flex-col md:flex-row md:space-x-4">
                <div className="flex-1 mb-4 md:mb-0">
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium"
                  >
                    First Name:
                  </label>
                  <Field
                    type="text"
                    name="firstName"
                    className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium"
                  >
                    Last Name:
                  </label>
                  <Field
                    type="text"
                    name="lastName"
                    className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div className="mb-4 mt-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium"
                >
                  Email:
                </label>
                <Field
                  type="email"
                  name="email"
                  className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="flex flex-col md:flex-row md:space-x-4">
                <div className="flex-1 mb-4 md:mb-0">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium"
                  >
                    Password:
                  </label>
                  <Field
                    type="password"
                    name="password"
                    className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium"
                  >
                    Confirm Password:
                  </label>
                  <Field
                    type="password"
                    name="confirmPassword"
                    className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                  />
                  <ErrorMessage
                    name="confirmPassword"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div className="my-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full w-full bg-stone-400 shadow-xl 
                  hover:shadow-md focus:outline-none px-4 py-2 transition-all duration-400 cursor-pointer"
                >
                  {isSubmitting ? 'Register...' : 'Register'}
                </button>
              </div>

              <div className="text-sm flex justify-between items-center">
                <Link
                  to="/Login"
                  className="hover:underline text-red-600"
                >
                  have an account? Login
                </Link>
                <Link
                  to="/"
                  className="hover:underline text-red-600"
                >
                  Back to Home
                </Link>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default Register;
