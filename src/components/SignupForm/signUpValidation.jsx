import React, { useRef } from "react";

import * as Yup from "yup";

export const signUpValidation = [
  Yup.object({
    // firstName: Yup.string()
    //   .min(3, "Too short")
    //   .max(15, "Too long")
    //   .required("First Name is required !"),
    // lastName: Yup.string()
    //   .min(3, "Too short")
    //   .max(15, "Too long")
    //   .required("Last Name is required !"),
    // email: Yup.string()
    //   .email("Please enter a valid email")
    //   .required("Email is required"),
  }),
  Yup.object({
    image: Yup.string().required("Image is required"),
  }),
  Yup.object({
    password: Yup.string()
      .min(6, "Must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Password not matched")
      .required("Plesae confirm your password"),
  }),
];



