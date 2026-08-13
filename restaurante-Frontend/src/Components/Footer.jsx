import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="row">

          <div className="col-md-4 footer-col">
            <h3>Dirección.</h3>

            <p>
              Av. Jose pardos 603, Miraflores
              <br />
              Lima
            </p>
          </div>

          <div className="col-md-4 footer-col">
            <h3>Horarios.</h3>

            <p>
              Lunes a Sábado 12:00pm - 10:00pm
              <br />
              Domingos 12:00pm - 8:00pm
            </p>
          </div>

          <div className="col-md-4 footer-col">
            <h3>Contáctanos.</h3>

            <p>
              (01) 444-4032 / 960-466-754
              <br />
              <a href="mailto:reservas@thelenua.com">
                reservas@thelenua.com
              </a>
            </p>
          </div>

        </div>

        <div className="footer-info">
          <p>
            Razón social: Restaurant The Lenua SAC // RUC:
            20607130075
          </p>
        </div>

        <hr />

        <div className="footer-bottom">
          <span>©2020 Restaurant The Lenua</span>

          <div className="socials">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-instagram"></i>
            <i className="bi bi-whatsapp"></i>
          </div>
        </div>

      </div>
    </footer>
  );
}