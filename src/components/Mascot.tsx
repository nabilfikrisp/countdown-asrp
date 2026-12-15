import countdownMascot from '../../assets/office-worker-mascot.png';
import revealMascot from '../../assets/office-worker-mascot-reveal.png';

interface MascotProps {
  revealed: boolean;
  animate?: boolean;
}

export function Mascot({ revealed, animate = false }: MascotProps) {
  return (
    <div className={`mascot-wrap ${revealed && animate ? 'mascot-revealed' : ''}`} aria-hidden="true">
      <img src={revealed ? revealMascot : countdownMascot} alt="" />
      <span className="mascot-shadow" />
    </div>
  );
}
