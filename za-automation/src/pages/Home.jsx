import Hero from "../components/Hero";
import abiMachine from "../assets/images/abi-machine.jpg";

import drillingRig from "../assets/images/drilling-rig.jpeg";

import vibroHammer from "../assets/images/vibro-hammer.jpeg";

import hydraulicUnit from "../assets/images/hydraulic-unit.jpeg";

import crane from "../assets/images/crane.jpeg";

import foundationEquipment from "../assets/images/foundation-equipment.jpeg";

function Home() {
  return (
    <>
      <Hero />
      <section className="home-page page-bg"></section>

      <section className="features">
        <h2 className="section-title">Industrial Services</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>PLC Programming</h3>

            <p>
              Professional PLC programming solutions for piling and foundation
              machinery.
            </p>
          </div>

          <div className="feature-card">
            <h3>HMI Development</h3>

            <p>
              Advanced HMI systems for industrial machine monitoring and
              control.
            </p>
          </div>

          <div className="feature-card">
            <h3>CANbus Troubleshooting</h3>

            <p>
              Expert CANbus diagnostics and communication fault troubleshooting.
            </p>
          </div>

          <div className="feature-card">
            <h3>Electrical Fault Finding</h3>

            <p>
              Complete electrical diagnostics and industrial machinery
              troubleshooting.
            </p>
          </div>

          <div className="feature-card">
            <h3>Hydraulic Electrical Repair</h3>

            <p>
              Professional repair services for hydraulic electrical systems.
            </p>
          </div>

          <div className="feature-card">
            <h3>Sensor Calibration</h3>

            <p>
              Precision calibration and setup for industrial sensors and
              controls.
            </p>
          </div>

          <div className="feature-card">
            <h3>Load Moment Indicator (LMI)</h3>

            <p>LMI integration, calibration, and diagnostics services.</p>
          </div>

          <div className="feature-card">
            <h3>Joystick CANbus Integration</h3>

            <p>
              Smart joystick integration for heavy machinery control systems.
            </p>
          </div>

          <div className="feature-card">
            <h3>Safety System Integration</h3>

            <p>
              Industrial machinery safety systems and advanced protection
              solutions.
            </p>
          </div>
        </div>
      </section>
      <section className="machinery-section">
        <h2 className="section-title">Machinery We Work On</h2>

        <div className="machinery-grid">
          <div className="machinery-card">
            <img src={abiMachine} alt="Abi Sheet Pile Machine" />

            <h3>Abi Sheet Pile Machine</h3>
          </div>

          <div className="machinery-card">
            <img src={drillingRig} alt="Rotary Drilling Rigs" />

            <h3>Bauer RTG Vibro</h3>
          </div>

          <div className="machinery-card">
            <img src={vibroHammer} alt="Vibro Hammers" />

            <h3>Diaphragm Wall Construction</h3>
          </div>

          <div className="machinery-card">
            <img src={hydraulicUnit} alt="Hydraulic Systems" />

            <h3>Hydraulic Rotary Drilling Rig</h3>
          </div>

          <div className="machinery-card">
            <img src={foundationEquipment} alt="Foundation Equipment" />

            <h3>Liebherr Drilling Rig</h3>
          </div>

          <div className="machinery-card">
            <img src={crane} alt="Crane Machinery" />

            <h3>Rotary Drilling Rig</h3>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
