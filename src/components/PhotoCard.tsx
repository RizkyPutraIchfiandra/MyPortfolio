import { Blob } from "./site/Blob";
import { totalProjects } from "@/data/portfolio";

export function PhotoCard() {
  return (
    <div className="mock" aria-label="Profile window of Rizky Putra Ichfiandra">
      <div className="mock__bar">
        <span className="mock__lb" />
        <span className="mock__lb" />
        <span className="mock__lb" />
        <span className="mock__title">andra.dev — profile.tsx</span>
        <span className="mock__chip">open to work</span>
      </div>

      <div className="mock__strip">
        <span className="mstrip__item is-on">
          <Blob size={22} shape="nuage" color="orange" />
          Profile<em>1</em>
        </span>
        <span className="mstrip__item">
          <Blob size={22} shape="galet" color="blue" delay={0.4} />
          Stack<em>17</em>
        </span>
        <span className="mstrip__item">
          <Blob size={22} shape="carre" color="green" delay={0.8} />
          Projects<em>{totalProjects}</em>
        </span>
      </div>

      <div className="mock__body">
        <div className="mock__photo">
          <img src="/andra.jpeg" alt="Rizky Putra Ichfiandra" />
        </div>
        <div className="mock__info">
          <span className="mock__path">~/andra/whoami</span>
          <h3>Rizky Putra Ichfiandra</h3>
          <p>
            A Computer Science student who designs and builds web products — from the first
            wireframe to the last deploy.
          </p>
          <div className="mock__rows">
            <div className="mock__row">
              <span>role</span>
              <b>Software Engineer · UI/UX</b>
            </div>
            <div className="mock__row">
              <span>focus</span>
              <b>React · TypeScript · AI/ML</b>
            </div>
            <div className="mock__row">
              <span>location</span>
              <b>Cileungsi, Indonesia</b>
            </div>
            <div className="mock__row">
              <span>status</span>
              <b>Available for work</b>
            </div>
          </div>
          <div className="mock__cmd">
            <i>$</i> npx andra --contact <span className="cursor" />
          </div>
        </div>
      </div>
    </div>
  );
}
