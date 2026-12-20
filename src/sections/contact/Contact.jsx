import { profile } from "../../config";

function Contact() {

  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Hablemos de un proyecto")}`;

  return (
    <section className="contact section section-wrap" id="contacto">
      <div className="contact__panel">
        <div className="contact__orb" />
        <div className="section-kicker">06 / CONTACTO</div>
        <h2>
          ¿Tienes una idea?
          <br />
          <span className="gradient-text">Construyámosla.</span>
        </h2>
        <p>
          Cuéntame qué necesitas resolver. Podemos conversar sobre tu proyecto y
          encontrar el siguiente paso.
        </p>
        {/* <div className="contact__actions">
          <a className="button button--primary" href={mailHref}>
            <Mail size={17} /> Escribirme por correo <ArrowUpRight size={16} />
          </a>
          {validWhatsApp && (
            <a
              className="button button--ghost"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> Hablemos por WhatsApp
            </a>
          )}
        </div> */}
        <div className="contact__email">
          <span>EMAIL</span>
          <a href={mailHref}>{profile.email}</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;