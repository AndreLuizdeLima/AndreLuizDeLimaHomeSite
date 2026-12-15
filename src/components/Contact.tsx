export default function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">VAMOS CONVERSAR</p>
        <h2 id="contact-title">
          Qual desafio você
          <br />
          quer resolver?
        </h2>
        <p>
          Conte sobre seu negócio, o que precisa melhorar e o que você espera do
          projeto. A conversa é o primeiro passo para definir um caminho.
        </p>
        <a className="email" href="mailto:andreluizjp2015@gmail.com">
          andreluizjp2015@gmail.com
        </a>
      </div>
      <div className="social-links" aria-label="Redes sociais e contato">
        <a
          href="https://wa.me/5546999131085"
          target="_blank"
          rel="noopener noreferrer"
        >
          Conversar pelo WhatsApp
        </a>
        <a
          href="https://www.linkedin.com/in/andre-luiz-de-lima-60877a220"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/AndreLuizdeLima"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
