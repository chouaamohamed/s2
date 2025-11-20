export default function PageCV() {
  return (
    // Conteneur principal centré avec un peu de marge
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>

      {/* --- EN-TÊTE --- */}
      <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '20px', marginBottom: '20px' }}>
        <h1 style={{fontSize: '1.6rem', margin: 0 }}>Mohamed Chouaa</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Étudiant à l'ECAM</p>
        <p>
          <a href="mailto:mohamed.chouaa0123@gmail.com">mohamed.chouaa0123@gmail.com</a> | 
          <a href="https://be.linkedin.com/in/mohamed-chouaa-409893385"> LinkedIn</a> | 
          +32 *** ** ** **
        </p>
      </header>

      {/* --- FORMATION --- */}
      <section style={{ marginBottom: '30px' }}>
        <h2>Formation</h2>
        <div>
          <h3>Master Informatique</h3>
          <p>ECAM - 2023 à 202X</p>
        </div>
      </section>

      {/* --- COMPÉTENCES --- */}
      <section>
        <h2>Compétences</h2>
        <ul>
          <li>Javascript / React</li>
          <li>HTML / CSS</li>
          <li>Anglais (Courant)</li>
          <li>Pack Office</li>
        </ul>
      </section>

    </div>
  );
}