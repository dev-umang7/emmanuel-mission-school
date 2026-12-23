import { useRef, useState } from "react";
import { HashLink } from "react-router-hash-link";
import "./Enquire.scss";
import { sendEnquiry } from "../../api/content";
import StarField from "./StarField";
import { CONTACT } from "./siteLinks";

const EMPTY = {
  student: "",
  guardian: "",
  grade: "",
  mobile: "",
  address: "",
  message: "",
};

const FIELDS = [
  { name: "student", label: "Student’s name", autoComplete: "off", required: true },
  { name: "guardian", label: "Parent or guardian’s name", autoComplete: "name" },
  { name: "grade", label: "Class seeking admission in", autoComplete: "off", required: true },
  {
    name: "mobile",
    label: "Mobile number",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    required: true,
  },
  { name: "address", label: "Address", autoComplete: "street-address", wide: true },
  { name: "message", label: "Your question", as: "textarea", rows: 4, wide: true },
];

const validate = (form) => {
  const errors = {};
  if (!form.student.trim()) errors.student = "Enter the student’s name.";
  if (!form.grade.trim()) errors.grade = "Enter the class, for example H.K.G. or Class 5.";
  if (!/^(\+?91|0)?[6-9]\d{9}$/.test(form.mobile.replace(/[\s-]/g, "")))
    errors.mobile = "Enter a 10-digit mobile number so we can call you back.";
  return errors;
};

const emailLink = (form) => {
  const body = [
    `Student: ${form.student}`,
    `Parent or guardian: ${form.guardian}`,
    `Class: ${form.grade}`,
    `Mobile: ${form.mobile}`,
    `Address: ${form.address}`,
    "",
    form.message,
  ].join("\n");
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    "Admission enquiry"
  )}&body=${encodeURIComponent(body)}`;
};

const Enquire = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const formRef = useRef(null);

  const onChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      formRef.current.elements[first].focus();
      return;
    }

    setStatus("sending");
    try {
      await sendEnquiry({
        title: form.student,
        content: form.message,
        meta: {
          guardian_name: form.guardian,
          admission_class: form.grade,
          mobile_number: form.mobile,
          address: form.address,
        },
      });
      setForm(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.warn(error.message);
      setStatus("failed");
    }
  };

  return (
    <section className="enquire" id="enquire">
      <StarField className="enquire__stars" />
      <div className="site-wrap enquire__grid">
        <div className="enquire__text">
          <h2 className="site-h2">Ask us about admission</h2>
          <p className="site-lede">
            Leave your details and the school office will call you back. You can also collect an
            application form from the front desk.
          </p>
          <ul className="enquire__facts">
            <li>
              <strong>Up to H.K.G.</strong> No entrance test. The Principal meets the child with
              both parents.
            </li>
            <li>
              <strong>Class I and above</strong> A general test in English or Hindi, Mathematics and
              Sciences.
            </li>
          </ul>
          <HashLink to="/about/admissions#documents" className="site-link">
            Documents you’ll need
          </HashLink>
          <figure className="enquire__quote">
            <blockquote>“Learning never exhausts the mind.”</blockquote>
            <figcaption>Leonardo da Vinci</figcaption>
          </figure>
        </div>

        <form ref={formRef} className="enquire__form" noValidate onSubmit={onSubmit}>
          {FIELDS.map(({ name, label, as: Field = "input", wide, required, ...rest }) => (
            <div key={name} className="enquire__field" data-wide={wide || undefined}>
              <label htmlFor={`enquire-${name}`}>
                {label}
                {!required && <span> (optional)</span>}
              </label>
              <Field
                id={`enquire-${name}`}
                name={name}
                value={form[name]}
                onChange={onChange}
                aria-required={required}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `enquire-${name}-error` : undefined}
                {...rest}
              />
              {errors[name] && (
                <p id={`enquire-${name}-error`} className="enquire__error">
                  {errors[name]}
                </p>
              )}
            </div>
          ))}

          <button type="submit" className="site-btn" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>

          <div className="enquire__status" role="status">
            {status === "sent" && (
              <p data-kind="sent">Enquiry sent. The school office will call you back.</p>
            )}
            {status === "failed" && (
              <p data-kind="failed">
                Your enquiry did not reach us. What you typed is still here.{" "}
                <a href={emailLink(form)}>Send it by email</a> or call{" "}
                <a href={CONTACT.phones[0].href}>{CONTACT.phones[0].label}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Enquire;
