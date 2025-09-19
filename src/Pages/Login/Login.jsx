import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import logimg from '../../assets/msg.png' ;
import axios from 'axios';

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email format')
    .required('Enter your email... email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  role: Yup.string().required('Please select a role'),
  rememberMe: Yup.boolean(false),
});

function Login() {
  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen pt-[72px] flex flex-col lg:flex-row items-center">
        {/* الصورة */}
        <div className="lg:w-1/2 hidden lg:flex items-center justify-center">
          <img
            src={logimg}
            alt="Login"
            className="w-70 h-auto object-contain "
          />
        </div>

        {/* الفورم */}
        <div className="lg:w-1/2 w-full flex items-center justify-center p-6">
          <Formik
            initialValues={{
              email: '',
              password: '',
              role: '',
              rememberMe: false,
            }}
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting, setErrors }) => {
              try {
                const response = await axios.get(`http://localhost:3001/users`);
                const users = response.data;

                const matchedUser = users.find(
                  (user) =>
                    user.email === values.email &&
                    user.password === values.password &&
                    user.role?.includes(values.role)
                );

                if (matchedUser) {
                  localStorage.setItem('role', values.role);
                  localStorage.setItem('isLoggedIn', true);
                  if (values.role === 'admin') {
                    navigate('/');
                  } else if (values.role === 'employee') {
                    navigate('/SubmitTicket');
                  }
                } else {
                  setErrors({ email: 'Invalid email, password, or role' });
                }
              } catch (error) {
                console.error('Login error:', error);
                alert('Server error! Please try again later.');
              }

              setSubmitting(false);
            }}
          >
            {({ isSubmitting }) => (
              <Form className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
                <h2 className="font-bold text-3xl mb-6 text-red-600 text-center">Login Page</h2>

                {/* Email */}
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email:
                  </label>
                  <Field
                    type="email"
                    name="email"
                    className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label htmlFor="password" className="block text-sm font-medium">
                    Password:
                  </label>
                  <Field
                    type="password"
                    name="password"
                    className="w-full p-2 shadow-md border border-gray-300 rounded focus:outline-none"
                  />
                  <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
                </div>

                {/* Role */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Select Role:</label>
                  <div className="flex gap-6">
                    <label>
                      <Field type="radio" name="role" value="admin" /> Admin
                    </label>
                    <label>
                      <Field type="radio" name="role" value="employee" /> Employee
                    </label>
                  </div>
                  <ErrorMessage name="role" component="div" className="text-red-500 text-sm" />
                </div>

                {/* Remember Me */}
                <div className="mb-4">
                  <label className="inline-flex items-center">
                    <Field type="checkbox" name="rememberMe" />
                    <span className="text-sm ps-2"> Remember Me</span>
                  </label>
                </div>

                {/* Submit */}
                <div className="mb-4">
                  <button
                      type="submit"
                      disabled={isSubmitting}
                      className="rounded-full w-full bg-stone-400 shadow-xl hover:shadow-md 
                      focus:outline-none px-4 py-2 transition-all duration-400 cursor-pointer"
                    >
                      {isSubmitting ? 'Logging in...' : 'Login'}
                    </button>
                </div>

                {/* Links */}
                <div className="text-sm flex justify-between items-center">
                  <Link to="/Register" className="hover:underline text-red-600">
                    Don't have an account? Register
                  </Link>
                  <Link to="/ForgotPassword" className="hover:underline text-red-600">
                    Forgot Password
                  </Link>
                </div>
                <div className="text-sm mt-4 flex justify-center">
                  <Link to="/" className="hover:underline text-red-600 font-bold">
                    Back to Home
                  </Link>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
}

export default Login;
