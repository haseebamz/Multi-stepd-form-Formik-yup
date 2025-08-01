import React, { useState } from "react";
import PersonalInfo from "./PersonalInfo";
import ProfilePicture from "./ProfilePicture";
import Password from "./Password";
import { useFormik, Formik, Form, Field } from "formik";
import { signUpValidation } from "./signUpValidation";

function SignUp() {
  const [page, setPage] = useState(0);
  const pageTitle = ["Personal Information", "Profile Picture", "Set Password"];

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    image: "",
    password: "",
    confirmPassword: "",
  };

  const renderPageTitle = () => {
    if (page === 0) {
      return pageTitle[0];
    } else if (page === 1) {
      return pageTitle[1];
    } else if (page === 2) {
      return pageTitle[2];
    }
  };

  return (
    <div>
      <h1>{renderPageTitle()}</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={signUpValidation[page]}
        validateOnMount={false}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        {({ errors, touched, setTouched, validateForm, setFieldValue }) => (
          <Form>
            {page === 0 ? (
              <PersonalInfo errors={errors} touched={touched} />
            ) : page === 1 ? (
              <ProfilePicture errors={errors} touched={touched} setFieldValue={setFieldValue} />
            ) : page === 2 ? (
              <Password errors={errors} touched={touched} />
            ) : (
              ""
            )}

            <button
              disabled={page === 0}
              onClick={() => setPage((current) => current - 1)}
            >
              Prev
            </button>

            {/* {page === pageTitle.length - 1 ? (
              <button type="submit">Submit</button>
            ) : (
              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            )} */}

            <button
              type="button"
              disabled={page === pageTitle.length - 1}
              onClick={async () => {
                // Mark all current step fields as touched
                if (page === 0) {
                  setTouched({
                    firstName: true,
                    lastName: true,
                    email: true,
                  });
                } else if (page === 1) {
                  setTouched({
                    image: true,
                  });
                } else if (page === 2) {
                  setTouched({
                    password: true,
                    confirmPassword: true,
                  });
                }

                // Validate form
                const formErrors = await validateForm();
                if (Object.keys(formErrors).length === 0) {
                  setPage((current) => current + 1);
                }
              }}
            >
              Next
            </button>

            {page === pageTitle.length - 1 && (
              <button type="submit">Submit</button>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default SignUp;
