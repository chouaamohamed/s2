export default function PageCV() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>

      <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '20px', marginBottom: '20px' }}>
        <h1 style={{fontSize: '1.6rem', margin: 0 }}>Mohamed Chouaa</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Étudiant à l'ECAM</p>
        <p>
          <a href="mailto:mohamed.chouaa0123@gmail.com">mohamed.chouaa0123@gmail.com</a> | 
          <a href="https://be.linkedin.com/in/mohamed-chouaa-409893385"> LinkedIn</a> | 
          +32 *** ** ** **
        </p>
      </header>

      <section style={{ marginBottom: '30px' }}>
        <h2>Formation</h2>
        <div>
          <h3>Master Informatique</h3>
          <p>ECAM - 2023 à 202X</p>
        </div>
      </section>

      <section>
        <h2>Compétences</h2>
        <ul>
          <li>Python</li>
          <li>HTML / CSS</li>
          <li>C#</li>
        </ul>
      </section>

    </div>
  );
}