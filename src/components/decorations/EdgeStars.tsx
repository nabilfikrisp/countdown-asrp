import './edge-stars.css';

export function EdgeStars() {
  return (
    <>
      <svg className="edge-stars" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">
        <path d="M72 95h16V79h16v16h16v16h-16v16H88v-16H72z" />
        <path d="M875 73h12V61h12v12h12v12h-12v12h-12V85h-12z" />
        <path d="M895 637h13v-13h13v13h13v13h-13v13h-13v-13h-13z" />
        <path d="M74 619h12v-12h12v12h12v12H98v12H86v-12H74z" />
        <rect x="180" y="54" width="11" height="11" />
        <rect x="804" y="170" width="9" height="9" />
        <rect x="198" y="690" width="12" height="12" />
        <rect x="750" y="570" width="8" height="8" />
      </svg>
      <svg className="edge-stars edge-stars-mobile" viewBox="0 0 390 844" aria-hidden="true">
        <path d="M22 39h9v-9h9v9h9v9h-9v9h-9v-9h-9z" />
        <path d="M334 94h8v-8h8v8h8v8h-8v8h-8v-8h-8z" />
        <path d="M22 688h8v-8h8v8h8v8h-8v8h-8v-8h-8z" />
        <path d="M334 720h9v-9h9v9h9v9h-9v9h-9v-9h-9z" />
        <rect x="66" y="136" width="8" height="8" />
        <rect x="319" y="624" width="7" height="7" />
        <rect x="72" y="792" width="8" height="8" />
        <rect x="301" y="180" width="6" height="6" />
      </svg>
    </>
  );
}
