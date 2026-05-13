function Contact({ contact }) {

  const phoneDigits = contact.phone.replace(/\D/g, "")

  return (

    <div className="zp-contact-box">

      <h2 className="zp-main-heading">
        Contact
      </h2>

      <div className="zp-contact-block">

        <span className="zp-contact-label">
          Email
        </span>

        <a
          className="zp-contact-link"
          href={`mailto:${contact.email}`}
        >
          {contact.email}
        </a>

      </div>

      <div className="zp-contact-block">

        <span className="zp-contact-label">
          Phone
        </span>

        <a
          className="zp-contact-link"
          href={`tel:+${phoneDigits}`}
        >
          {contact.phone}
        </a>

      </div>

      <div className="zp-contact-block">

        <span className="zp-contact-label">
          GitHub
        </span>

        <a
          className="zp-contact-link"
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          {contact.github}
        </a>

      </div>

      <div className="zp-contact-block">

        <span className="zp-contact-label">
          LinkedIn
        </span>

        <a
          className="zp-contact-link"
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          {contact.linkedin}
        </a>

      </div>

    </div>
  )
}

export default Contact
