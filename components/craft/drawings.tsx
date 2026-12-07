import { fab } from "./prints";

/*
 * The products, drawn in CSS and wrapped in a real print photograph.
 * Plain components with no hooks, so both the server-rendered heroes and the
 * client-side FabricPicker can draw them. Purely decorative: aria-hidden.
 */

/** An open jewellery box: a mirrored lid standing up behind a velvet compartment tray. */
export function JewelleryBox({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`cj-box ${className}`.trim()} aria-hidden="true">
      <span className="cj-box__glow" />
      <div className="cj-box__lid" style={fab(src)}><span className="cj-box__mirror" /></div>
      <div className="cj-box__body" style={fab(src, "30% 70%")}>
        <div className="cj-box__tray">
          <span className="cj-cell"><i className="cj-ring" /><i className="cj-ring cj-ring--b" /></span>
          <span className="cj-cell"><i className="cj-drop" /><i className="cj-drop cj-drop--b" /></span>
          <span className="cj-cell cj-cell--wide"><i className="cj-chain" /></span>
          <span className="cj-cell"><i className="cj-stud" /><i className="cj-stud cj-stud--b" /><i className="cj-stud cj-stud--c" /></span>
          <span className="cj-cell"><i className="cj-ring cj-ring--c" /></span>
        </div>
      </div>
      <span className="cj-spark cj-spark--1" /><span className="cj-spark cj-spark--2" /><span className="cj-spark cj-spark--3" />
    </div>
  );
}

/** One wall hanging: a nail, a cord, a turned wooden rod, the fabric panel ending in a point, and a tassel. */
export function WallHanging({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`cw-piece ${className}`.trim()} aria-hidden="true">
      <span className="cw-piece__nail" />
      <span className="cw-piece__cord" />
      <span className="cw-piece__rod" />
      <span className="cw-piece__cloth" style={fab(src)}>
        <span className="cw-piece__trim" />
      </span>
      <span className="cw-piece__tassel" />
    </div>
  );
}

/** A desk organiser: pencils and a pen in a fabric cup, set on a fabric base holding a note card. */
export function DeskOrganiser({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`cd-org ${className}`.trim()} aria-hidden="true">
      <span className="cd-pencil cd-pencil--1" /><span className="cd-pencil cd-pencil--2" /><span className="cd-pencil cd-pencil--3" />
      <span className="cd-pen" />
      <span className="cd-org__cup" style={fab(src)} />
      <span className="cd-org__base" style={fab(src, "20% 80%")}>
        <span className="cd-org__card" />
      </span>
    </div>
  );
}
