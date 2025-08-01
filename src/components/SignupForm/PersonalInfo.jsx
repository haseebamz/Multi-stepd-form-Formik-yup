import React from "react";
import { Field } from "formik";
import * as Yup from "yup";




function PersonalInfo({errors, touched}) {
  return (
    <div>
     <Field className="input-field" type="text" name="firstName" placeholder="First Name" />
{errors.firstName && touched.firstName && <p className="error-text">{errors.firstName}</p>}


      <Field  className="input-field" type="text" name="lastName" placeholder="Last Name"></Field>
      {errors.lastName && touched.lastName && <p className="error-text">{errors.lastName}</p>}

      <Field  className="input-field" type="email" name="email" placeholder="Email Address"></Field>
      {errors.email && touched.email && <p className="error-text">{errors.email}</p>}
    </div>
  );
}

export default PersonalInfo;
