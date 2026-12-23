
import React from 'react';

import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';
import BackButton from '../../components/BackButton';

export default function Sustainable_Water_Monitoring_System() {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const headingColor = isDarkMode
    ? themeColors.colors.pink[300]
    : themeColors.colors.pink[600];

  const bodyColor = themeColors.text.primary;

  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor: themeColors.background.primary,
        color: bodyColor
      }}
    >
      <div className="max-w-3xl mx-auto p-8 pt-24">

        <BackButton
          to="/"
          scrollToId="projects"
          label="Back to Projects"
          ariaLabel="Back to projects"
        />

        <h1
          className="text-4xl font-bold mb-3"
          style={{ color: headingColor }}
        >
          Sustainable Water Monitoring System
        </h1>

        <p className="mb-8 text-lg">
          Senior Engineering Capstone | Star Route Farms | 2026–2027
        </p>

        {/* Project Overview */}

        <h2
          className="text-2xl font-bold mb-3"
          style={{ color: headingColor }}
        >
          Project Overview
        </h2>

        <p className="mb-6 leading-relaxed">
          Continuous hydrological monitoring plays an important role in
          sustainable agricultural water management and environmental
          conservation. Our external partner, Star Route Farms, requires
          an affordable and adaptable monitoring system for Pine Gulch Creek
          to support its water collection and storage operations while
          minimizing impacts on the surrounding aquatic ecosystem.
        </p>

        <p className="mb-6 leading-relaxed">
          Significant seasonal variations in water levels, flooding, sediment
          deposition, and changing riverbed geometry present challenges for
          conventional monitoring systems. Our team is developing a
          non-intrusive environmental monitoring system that combines
          embedded sensing technologies, experimental calibration, and
          computational hydraulic modeling to characterize changing water
          conditions.
        </p>

        {/* Technical Skills */}

        <h2
          className="text-2xl font-bold mb-3"
          style={{ color: headingColor }}
        >
          Technical Skills
        </h2>

        <div className="flex flex-wrap gap-2 mb-8">
          {[
            'Arduino',
            'C++',
            'Python',
            'CAD Modeling',
            'Circuit Design',
            'Analog Signal Processing',
            'Sensor Calibration',
            'Hydraulic Modeling',
            'Numerical Integration',
            'Data Visualization',
            'Experimental Prototyping'
          ].map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full border text-sm"
              style={{ borderColor: headingColor }}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Design Development */}

        <h2
          className="text-2xl font-bold mb-3"
          style={{ color: headingColor }}
        >
          Engineering Design and Development
        </h2>

        <p className="mb-6 leading-relaxed">
          The project followed an iterative engineering design process
          informed by experimental results, stakeholder feedback, and
          environmental constraints. Each prototype was evaluated based on
          measurement reliability, operating range, cost, maintainability,
          and compatibility with natural waterways.
        </p>

        <h3
          className="text-xl font-semibold mb-2"
          style={{ color: headingColor }}
        >
          Iteration 1: Low-Flow Turbine Sensing
        </h3>

        <p className="mb-6 leading-relaxed">
          Our initial prototype utilized Arduino-compatible turbine flow
          sensors, an LCD display, and local data storage. Experimental
          calibration established a reliable measurement range of
          approximately 0.06–0.2 gallons per minute (GPM).
          Although the system demonstrated the feasibility of low-cost
          flow measurements, its limited operating range restricted its
          suitability for natural creek conditions.
        </p>

        

        <h3
          className="text-xl font-semibold mb-2"
          style={{ color: headingColor }}
        >
          Iteration 2: Expanded Flow Measurement Range
        </h3>

        <p className="mb-6 leading-relaxed">
          A secondary Hall-effect flow sensor was integrated to expand the
          system's measurement capabilities. Using controlled experimental
          testing, regression analysis, and comparisons with reference
          flow rates, calibration equations were developed and incorporated
          into the Arduino programming.
        </p>

        <p className="mb-6 leading-relaxed">
          The combined sensors expanded the experimentally reported
          operating range to approximately 0.06–6 GPM, representing a
          thirtyfold increase in the maximum measurable flow rate.
          However, both sensors remained dependent on direct interaction
          with flowing water, introducing concerns regarding debris,
          sediment accumulation, flooding, and maintenance.
        </p>

        <img
          src="/water-monitoring/figure1.png"
          alt="Figure 1"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />

        <img
          src="/water-monitoring/figure2.png"
          alt="Figure 2"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />

        <h3
          className="text-xl font-semibold mb-2"
          style={{ color: headingColor }}
        >
          Iteration 3: Non-Contact Ultrasonic Sensing
        </h3>

        <p className="mb-6 leading-relaxed">
          Following consultation with our external partners, our team
          transitioned toward non-contact water-level measurements using
          an HC-SR04 ultrasonic distance sensor. The proposed bridge-mounted
          configuration minimizes physical interference with the creek
          while improving accessibility for long-term maintenance.
        </p>

        <p className="mb-6 leading-relaxed">
          Ultrasonic time-of-flight measurements are converted into
          water-surface elevations and combined with bathymetric data
          to estimate hydraulic properties. This approach separates the
          physical monitoring system from direct interaction with water,
          sediment, and debris.
        </p>

        <img
          src="/water-monitoring/figure3.png"
          alt="Figure 3"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />
 
        <img
          src="/water-monitoring/figure4.png"
          alt="Figure 4"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />
        
        <h2
          className="text-2xl font-bold mt-10 mb-3"
          style={{ color: headingColor }}
        >
          Computational Hydraulic Modeling
        </h2>

        <p className="mb-6 leading-relaxed">
          A Python-based computational modeling system was developed to
          integrate live Arduino sensor measurements with manually
          collected bathymetric data. The program reconstructs
          three-dimensional channel geometry from discrete spatial
          measurements and calculates hydraulic properties as water
          levels change.
        </p>

        <p className="mb-4 leading-relaxed">
          The computational model provides:
        </p>

        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>
            Interactive three-dimensional visualization of creek geometry
            and changing water levels.
          </li>
          <li>
            A graphical user interface for entering and updating
            bathymetric measurements.
          </li>
          <li>
            Real-time Arduino serial communication and data validation.
          </li>
          <li>
            Numerical calculation of wetted cross-sectional area,
            wetted perimeter, and hydraulic radius.
          </li>
          <li>
            Estimated volumetric discharge using Manning's equation.
          </li>
          <li>
            Stage-area, stage-volume, and theoretical stage-discharge
            relationships.
          </li>
        </ul>

        <p className="mb-6 leading-relaxed">
          A physical creek model was constructed using a clay riverbed
          to demonstrate the integration of ultrasonic measurements,
          bathymetric surveying, and computational visualization.
          The adaptable modeling interface allows channel geometry to
          be updated following significant erosion, sediment deposition,
          or flooding.
        </p>
 
        <img
          src="/water-monitoring/figure4.png"
          alt="Figure 4"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />

        <h2
          className="text-2xl font-bold mt-10 mb-3"
          style={{ color: headingColor }}
        >
          Exploratory Doppler Radar Development
        </h2>

        <p className="mb-6 leading-relaxed">
          To investigate an independent method of non-contact surface
          velocity measurement, our team explored microwave Doppler
          radar using the CDM324 24 GHz and HB100 10.525 GHz radar modules.
        </p>

        <p className="mb-6 leading-relaxed">
          Prototype development involved constructing and troubleshooting
          a two-stage LM358P operational amplifier circuit to amplify
          and filter low-amplitude Doppler signals before Arduino-based
          analog data acquisition.
        </p>

        <p className="mb-6 leading-relaxed">
          Although preliminary testing did not establish sufficient
          measurement reliability for integration into the current
          monitoring system, this research explored the potential
          for future velocity-based discharge estimation and verification
          of the computational hydraulic model.
        </p>

        <img
          src="/water-monitoring/figure5.png"
          alt="Figure 5"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />

        {/* MFC Development */}

        <h2
          className="text-2xl font-bold mt-10 mb-3"
          style={{ color: headingColor }}
        >
          Exploratory Energy Systems and CAD Development
        </h2>

        <p className="mb-6 leading-relaxed">
          An additional component of our early design research explored
          algae-assisted microbial fuel cells (MFCs) as a potential
          sustainable energy source for off-grid environmental monitoring.
          Microbial fuel cells utilize biological processes to convert
          chemical energy stored in organic substrates into electrical
          energy.
        </p>

        <p className="mb-6 leading-relaxed">
          This exploration involved CAD modeling of proposed fuel cell
          configurations, electrode placement, chamber geometry, and
          material selection. Preliminary physical prototypes were
          developed to investigate electrical performance and the
          feasibility of utilizing locally available organic substrates.
        </p>

        <p className="mb-6 leading-relaxed">
          While microbial fuel cells were not selected for integration
          into the final monitoring system, this research provided
          experience in sustainable energy systems, three-dimensional
          design, experimental prototyping, and interdisciplinary
          engineering.
        </p>


        <img
          src="/water-monitoring/figure6.png"
          alt="Figure 6"
          className="rounded mb-8"
          style={{ maxWidth: '100%' }}
        />


        {/* Current Solution */}

        <h2
          className="text-2xl font-bold mt-10 mb-3"
          style={{ color: headingColor }}
        >
          Current Proposed Solution
        </h2>

        <p className="mb-6 leading-relaxed">
          Our current solution integrates non-contact ultrasonic sensing,
          Arduino-based data acquisition, and Python-based hydraulic
          modeling to provide an accessible framework for monitoring
          Pine Gulch Creek.
        </p>

        <p className="mb-6 leading-relaxed">
          The modular system is designed to support autonomous data
          collection and real-time visualization while minimizing impacts
          on natural channel geometry and protected aquatic habitats.
          Its adaptable bathymetric modeling capabilities support
          agricultural water management and comparative environmental
          research.
        </p>



        {/* Future Work */}

        <h2
          className="text-2xl font-bold mt-10 mb-3"
          style={{ color: headingColor }}
        >
          Next Steps
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-8">
          <li>
            Field deployment and surveying of Pine Gulch Creek.
          </li>
          <li>
            Independent validation of computational discharge estimates.
          </li>
          <li>
            Integration of autonomous, timestamped data storage.
          </li>
          <li>
            Development of weather-resistant housing and mounting systems.
          </li>
          <li>
            Long-term environmental and operational reliability testing.
          </li>
        </ul>

        <h2
          className="text-xl font-semibold mb-2"
          style={{ color: headingColor }}
        >
          This project is ongoing.
        </h2>

        <p className="leading-relaxed">
          Please contact me for additional information regarding our
          experimental results, technical development, or ongoing
          capstone research.
        </p>

      </div>
    </main>
  );
}
