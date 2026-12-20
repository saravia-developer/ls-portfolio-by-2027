import { useEffect, useRef, useState } from "react";
import "./WhatsAppFloatingForm.scss";
import { COUNTRY_CODES } from "./utils/conutry-codes";
import { initialForm } from "./utils/initial-value-form";
import WhatsAppIcon from "./utils/WhatsappIcon";

/**
 * Floating WhatsApp contact form.
 * phoneNumber is the destination WhatsApp number, including country code,
 * without spaces or the leading +. Example: "51987654321".
 */
export default function WhatsAppFloatingForm({
  phoneNumber,
  title = "Hablemos de tu proyecto",
  subtitle = "Cuéntame qué tienes en mente. Te responderé por WhatsApp.",
  buttonLabel = "Enviar mensaje",
  position = "right",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const destination = String(phoneNumber || "").replace(/\D/g, "");
    if (!destination) {
      window.alert(
        "Configura el número de WhatsApp de destino en el componente.",
      );
      return;
    }

    const message = [
      "*INFORMACIÓN DEL CLIENTE*",
      `Nombre: ${form.nombre.trim()}`,
      `Teléfono: ${form.codigoPais} ${form.numero.trim()}`,
      `Correo: ${form.correo.trim()}`,
      `Página web: ${form.paginaWeb.trim() || "No indicada"}`,
      "",
      "*DETALLES DEL PROYECTO*",
      form.proyecto.trim(),
    ].join("\n");

    const whatsappUrl = `https://wa.me/${destination}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setForm(initialForm);
    setIsOpen(false);
  };

  return (
    <div className={`wff-react wff-react--${position}`}>
      {isOpen && (
        <>
          <button
            className="wff-react__backdrop"
            type="button"
            aria-label="Cerrar formulario"
            onClick={() => setIsOpen(false)}
          />
          <section
            className="wff-react__panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wff-react-title"
          >
            <header className="wff-react__header">
              <div className="wff-react__brand-icon">
                <WhatsAppIcon />
              </div>
              <div className="wff-react__heading">
                <h2 id="wff-react-title">{title}</h2>
                <p>{subtitle}</p>
              </div>
              <button
                className="wff-react__close"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar"
              >
                ×
              </button>
            </header>

            <form className="wff-react__form" onSubmit={handleSubmit}>
              <label className="wff-react__field">
                <span>
                  Nombre <b>*</b>
                </span>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={updateField}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  required
                />
              </label>

              <div className="wff-react__field">
                <span>
                  Teléfono <b>*</b>
                </span>
                <div className="wff-react__phone-row">
                  <select
                    name="codigoPais"
                    value={form.codigoPais}
                    onChange={updateField}
                    aria-label="Código de país"
                  >
                    {COUNTRY_CODES.map((country) => (
                      <option key={country.value} value={country.value}>
                        {country.label}
                      </option>
                    ))}
                  </select>
                  <input
                    name="numero"
                    type="tel"
                    inputMode="tel"
                    value={form.numero}
                    onChange={updateField}
                    placeholder="Número de teléfono"
                    autoComplete="tel-national"
                    required
                  />
                </div>
              </div>

              <label className="wff-react__field">
                <span>
                  Página web <small>(opcional)</small>
                </span>
                <input
                  name="paginaWeb"
                  type="url"
                  value={form.paginaWeb}
                  onChange={updateField}
                  placeholder="https://tusitio.com"
                />
              </label>

              <label className="wff-react__field">
                <span>
                  Correo electrónico <b>*</b>
                </span>
                <input
                  name="correo"
                  type="email"
                  value={form.correo}
                  onChange={updateField}
                  placeholder="correo@ejemplo.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="wff-react__field">
                <span>
                  Cuéntame sobre tu proyecto <b>*</b>
                </span>
                <textarea
                  name="proyecto"
                  value={form.proyecto}
                  onChange={updateField}
                  placeholder="¿Qué necesitas desarrollar?"
                  rows="4"
                  required
                />
              </label>

              <button className="wff-react__submit" type="submit">
                {buttonLabel} <span aria-hidden="true">↗</span>
              </button>
              <p className="wff-react__note">
                Se abrirá WhatsApp con tu mensaje listo para enviar.
              </p>
            </form>
          </section>
        </>
      )}

      <button
        ref={triggerRef}
        className={`wff-react__trigger${isOpen ? " is-open" : ""}`}
        type="button"
        aria-label={
          isOpen ? "Cerrar contacto de WhatsApp" : "Abrir contacto de WhatsApp"
        }
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <span className="wff-react__trigger-x">×</span>
        ) : (
          <WhatsAppIcon />
        )}
        {!isOpen && <span className="wff-react__tooltip">Hablemos</span>}
      </button>
    </div>
  );
}
