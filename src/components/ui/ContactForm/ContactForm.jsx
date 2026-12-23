import React, { useState } from "react";
import "./ContactForm.scss";
import Btn from "../../actions/Button/Btn";

const ContactForm = () => {
  const [emform, setEmform] = useState({
    title: "",
    content: "",
    meta: {
      guardian_name: "",
      admission_class: "",
      mobile_number: "",
      address: "",
    },
  });

  const [emError, setEmError] = useState("");

  const [loader, setLoader] = useState(false);

  const handleChange = (e) => {
    var name = e.target.name;
    var value = e.target.value;

    setEmform({ ...emform, [name]: value });
  };
  const handleMetaChange = (e) => {
    var name = e.target.name;
    var value = e.target.value;

    setEmform({ ...emform, meta: { ...emform.meta, [name]: value } });
  };

  const handleSubmitForm = async () => {
    if (
      emform.title === "" &&
      emform.content === "" &&
      emform.meta.admission_class === "" &&
      emform.meta.mobile_number === ""
    ) {
      setEmError("Please fill all the details !");
      return;
    }
    try {
      setEmError("");
      setLoader(true);

      const submitForm = await fetch(
        "https://ebe.emmanuelmissionschool.org/wp-json/hardik_plugin/v1/enquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(emform),
        }
      );

      setEmform({
        title: "",
        content: "",
        meta: {
          guardian_name: "",
          admission_class: "",
          mobile_number: "",
          address: "",
        },
      });

      console.log("Response", submitForm);

      setLoader(false);
    } catch (error) {
      console.log("log Error", error);
    }
  };

  console.log(emform);

  return (
    <div className="contactform bg_wht bodn">
      {emError && <p className="blk">{emError}</p>}
      <div className="flx jcsa">
        <div className="w50 frmpad">
          <input
            type="text"
            name="title"
            value={emform.title}
            onChange={handleChange}
            className="w100 instyle contactInput"
            placeholder="Student Name:"
          />
        </div>
        <div className="w50 frmpad">
          <input
            type="text"
            name="guardian_name"
            value={emform.meta.guardian_name}
            onChange={handleMetaChange}
            className="w100 instyle contactInput"
            placeholder="Guardian’s Name:"
          />
        </div>
      </div>

      <div className="flx jcsa">
        <div className="w50 frmpad">
          <input
            type="text"
            name="admission_class"
            value={emform.meta.admission_class}
            onChange={handleMetaChange}
            id=""
            className="w100 instyle contactInput"
            placeholder="Seeking Admission in Class:"
          />
        </div>
        <div className="w50 frmpad ofh">
          <input
            type="number"
            name="mobile_number"
            value={emform.meta.mobile_number}
            onChange={handleMetaChange}
            id=""
            className="w100 instyle contactInput"
            placeholder="Mobile Number:"
          />
        </div>
      </div>

      <div className="flx  frmpad">
        <input
          type="text"
          name="address"
          value={emform.meta.address}
          onChange={handleMetaChange}
          id=""
          className="w100 instyle contactInput"
          placeholder="Address:"
        />
      </div>
      <div className="flx m2">
        <textarea
          type="text"
          rows={10}
          name="content"
          onChange={handleChange}
          value={emform.meta.content}
          id=""
          className="w100 instyle contactInput"
          placeholder="Your Enquiry:"
        />
      </div>

      <div className="flx jcc">
        <Btn rest={"contactBtn"} disabled={loader} click={handleSubmitForm}>
          Send
        </Btn>
      </div>
    </div>
  );
};

export default ContactForm;
