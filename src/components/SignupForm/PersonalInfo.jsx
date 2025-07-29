import React from "react";
import { Field } from "formik";
import * as Yup from "yup";




function PersonalInfo({errors, touched}) {
  return (
    <div>
      <Field type="text" name="firstName" placeholder="First Name"></Field>
      {errors.firstName && touched.firstName && <p>{errors.firstName}</p>}

      <Field type="text" name="lastName" placeholder="Last Name"></Field>
      {errors.lastName && touched.lastName && <p>{errors.lastName}</p>}

      <Field type="email" name="email" placeholder="Email Address"></Field>
      {errors.email && touched.email && <p>{errors.email}</p>}
    </div>
  );
}

export default PersonalInfo;
