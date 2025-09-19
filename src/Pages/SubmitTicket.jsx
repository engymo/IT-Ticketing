import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Replied from '../Components/Replied';



const TicketSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  department: Yup.string().required('Department is required'),
  subject: Yup.string().required('Subject is required'),
  description: Yup.string().required('Description is required'),
  phone: Yup.string()
    .required('Phone number is required')
    .matches(/^\d+$/, 'Phone number must be numeric'),
  priority: Yup.string().required('Priority is required'), // ✅ أضفنا validation للـ priority
});

function SubmitTicket({ addTicket }) {
  const handleSubmit = async (values, { resetForm }) => {
    const res = await fetch('http://localhost:3001/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...values,
        status: 'in-progress',
        createdAt: new Date(),
        messages: [{ sender: 'user', text: values.description }]
      }),
    });

    if (res.ok) {
      const newTicket = await res.json();
      alert('Ticket submitted successfully!');
      resetForm();
      addTicket(newTicket); // ← هنا نضيف التيكيت مباشرة للـ Dashboard
    } else {
      alert('Failed to submit ticket.');
    }
  };


  return (
    <>

      <div className="min-h-screen flex flex-col lg:flex-row gap-10 items-center justify-center ">

        <Formik
          initialValues={{
            name: '',
            department: '',
            subject: '',
            description: '',
            phone: '',
            priority: 'low',
          }}
          validationSchema={TicketSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form
              className="box-border flex flex-col justify-between border border-gray-300 
              p-4 rounded-lg shadow-md w-full max-w-md bg-white text-sm"
            >
              <h1 className="text-xl font-bold mb-2 ">Submit Ticket</h1>

              {/* Name */}
              <Field
                type="text"
                name="name"
                placeholder="Enter your name"
                className="p-2 mb-1 rounded-lg shadow-md border border-gray-300 outline-none"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-orange-600 text-xs mb-1"
              />

              {/* Phone */}
              <Field
                type="text"
                name="phone"
                inputMode="numeric"
                placeholder="Enter your phone number"
                className="p-2 mb-1 rounded-lg shadow-md border border-gray-300 outline-none"
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-orange-600 text-xs mb-1"
              />

              {/* Department + Subject */}
              <div className="flex lg:flex-row justify-between gap-2">
                <div className="flex-1">
                  <Field
                    type="text"
                    name="department"
                    placeholder="Enter your department"
                    className="p-2 mb-1 rounded-lg shadow-md border border-gray-300 outline-none w-full"
                  />
                  <ErrorMessage
                    name="department"
                    component="div"
                    className="text-orange-600 text-xs mb-1"
                  />
                </div>

                <div className="flex-1">
                  <Field
                    type="text"
                    name="subject"
                    placeholder="Enter the subject"
                    className="p-2 mb-1 rounded-lg shadow-md border border-gray-300 outline-none w-full"
                  />
                  <ErrorMessage
                    name="subject"
                    component="div"
                    className="text-orange-600 text-xs mb-1"
                  />
                </div>
              </div>

              {/* Description */}
              <Field
                as="textarea"
                name="description"
                placeholder="Enter the description"
                className="p-2 mb-1 rounded-lg h-32 shadow-md border border-gray-300 outline-none"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-orange-600 text-xs mb-1"
              />

              {/* Priority  */}
              <Field
                as="select"
                name="priority"
                className="p-4 mb-2 rounded-lg shadow-md border border-gray-300 outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Field>
              <ErrorMessage
                name="priority"
                component="div"
                className="text-orange-600 text-xs mb-1"
              />
              <div className="flex flex-col items-center space-y-4">
                <input
                  type="file"
                  accept="image/*"
                  className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
               file:rounded-full file:border-0
               file:text-sm file:font-semibold
               file:bg-blue-50 file:text-blue-700
               hover:file:bg-blue-100"
                />

              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="rounded-full w-full bg-stone-400 shadow-xl hover:shadow-md
                 px-4 py-2 transition-all duration-400 cursor-pointer font-bold mt-2"
              >
                Send Ticket
              </button>
            </Form>
          )}
        </Formik>
        <Replied />
      </div>
    </>
  );
}

export default SubmitTicket;
