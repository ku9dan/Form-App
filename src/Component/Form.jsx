// import React, { useRef, useState } from "react";
import { useContext, useRef, useState } from "react";
import Input from "./Input/Input";
import { FormContext } from "../Provider/FormContext";
import emailValidator from "../Helper/emailValidator";
import passwordValidator from "../Helper/passwordValidator";

function Form() {
  const { formInput } = useContext(FormContext);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const usernameRef = useRef(null);
  const addressRef = useRef(null);

  const [step, setStep] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formInput);
    handleInvalidEmail();
    handleInvalidPassword();
  }

  const handleInvalidEmail = () => {
    if (!emailValidator(formInput.email)) {
      emailRef.current.setInvalid();
      emailRef.current.shake();
    }
  };

  const handleInvalidPassword = () => {
    if (!passwordValidator(formInput.password)) {
      passwordRef.current.setInvalid();
      passwordRef.current.shake();
    }
  };

  if (step == 1) {
    return (
      <div className="border-1 m-5 p-5 h-60 border-red-500 w-[30%]">
        <h1>Form App</h1>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 mt-2"
        >
          <div>
            <Input
              type="email"
              placeholder="email"
              label="email"
              key={1}
              ref={emailRef}
              checkOnBlur={handleInvalidEmail}
            />
          </div>

          <div>
            <Input
              type="password"
              placeholder="password"
              label="password"
              key={2}
              ref={passwordRef}
              checkOnBlur={handleInvalidPassword}
            />
          </div>
          <input className="border bg-blue-700" type="submit" />
        </form>
        <button
          onClick={() => {
            setStep(step + 1);
          }}
          className="border w-20 rounded-md bg-blue-700 text-white"
        >
          Next
        </button>
      </div>
    );
  } else if (step == 2) {
    return (
      <div>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 mt-2"
        >
          <div>
            <Input
              key={3}
              type="text"
              placeholder="username"
              label="username"
              ref={usernameRef}
              checkOnBlur={() => console.log("empty")}
            />
          </div>
          <input className="border bg-blue-700" type="submit" />{" "}
        </form>
        <button
          onClick={() => {
            setStep(step - 1);
          }}
          className="border w-20 rounded-md bg-blue-700 text-white"
        >
          Prev
        </button>
        <button
          onClick={() => {
            setStep(step + 1);
          }}
          className="border w-20 rounded-md bg-blue-700 text-white"
        >
          Next
        </button>
      </div>
    );
  } else if (step == 3) {
    return (
      <div>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 mt-2"
        >
          <div>
            <Input
              key={4}
              type="text"
              placeholder="address"
              label="address"
              ref={addressRef}
              checkOnBlur={() => console.log("empty")}
            />
          </div>
          <input className="border bg-blue-700" type="submit" />
        </form>
        <button
          onClick={() => {
            setStep(step - 1);
          }}
          className="border w-20 rounded-md bg-blue-700 text-white"
        >
          Prev
        </button>
        <input className="border bg-blue-700" type="submit" />
      </div>
    );
  }
}

export default Form;
