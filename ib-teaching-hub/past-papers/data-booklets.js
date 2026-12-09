/**
 * Official IB Data Booklets & Formula References for all 5 Hub Classes
 * Structured for PhysicsMath.formatRichText rendering and per-question pinning.
 */
(function (global) {
  global.IB_DATA_BOOKLETS = {
    physics: {
      title: 'IB Physics Data Booklet',
      subtitle: 'First assessment 2025 · Fundamental Constants, Conversions & Equations',
      sections: [
        {
          id: 'phys-const',
          title: 'Fundamental Constants',
          items: [
            { id: 'phys-c-1', label: 'Acceleration of free fall (Earth)', formula: '$g = 9.81\\text{ m s}^{-2}$' },
            { id: 'phys-c-2', label: 'Gravitational constant', formula: '$G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$' },
            { id: 'phys-c-3', label: 'Avogadro constant', formula: '$N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$' },
            { id: 'phys-c-4', label: 'Gas constant', formula: '$R = 8.31\\text{ J K}^{-1}\\text{ mol}^{-1}$' },
            { id: 'phys-c-5', label: 'Boltzmann constant', formula: '$k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$' },
            { id: 'phys-c-6', label: 'Stefan-Boltzmann constant', formula: '$\\sigma = 5.67 \\times 10^{-8}\\text{ W m}^{-2}\\text{ K}^{-4}$' },
            { id: 'phys-c-7', label: 'Coulomb constant', formula: '$k = 8.99 \\times 10^{9}\\text{ N m}^2\\text{ C}^{-2}$' },
            { id: 'phys-c-8', label: 'Permittivity of free space', formula: '$\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}$' },
            { id: 'phys-c-9', label: 'Permeability of free space', formula: '$\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$' },
            { id: 'phys-c-10', label: 'Speed of light in vacuum', formula: '$c = 3.00 \\times 10^{8}\\text{ m s}^{-1}$' },
            { id: 'phys-c-11', label: 'Planck constant', formula: '$h = 6.63 \\times 10^{-34}\\text{ J s}$' },
            { id: 'phys-c-12', label: 'Elementary charge', formula: '$e = 1.60 \\times 10^{-19}\\text{ C}$' },
            { id: 'phys-c-13', label: 'Electron rest mass', formula: '$m_e = 9.110 \\times 10^{-31}\\text{ kg} = 0.000549\\text{ u} = 0.511\\text{ MeV }c^{-2}$' },
            { id: 'phys-c-14', label: 'Proton rest mass', formula: '$m_p = 1.673 \\times 10^{-27}\\text{ kg} = 1.007276\\text{ u} = 938\\text{ MeV }c^{-2}$' },
            { id: 'phys-c-15', label: 'Neutron rest mass', formula: '$m_n = 1.675 \\times 10^{-27}\\text{ kg} = 1.008665\\text{ u} = 940\\text{ MeV }c^{-2}$' },
            { id: 'phys-c-16', label: 'Unified atomic mass unit', formula: '$u = 1.661 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV }c^{-2}$' },
            { id: 'phys-c-17', label: 'Solar constant', formula: '$S = 1.36 \\times 10^{3}\\text{ W m}^{-2}$' },
            { id: 'phys-c-18', label: 'Fermi radius', formula: '$R_0 = 1.20 \\times 10^{-15}\\text{ m}$' }
          ]
        },
        {
          id: 'phys-conv',
          title: 'Metric Multipliers & Unit Conversions',
          items: [
            { id: 'phys-u-1', label: 'SI prefixes (large)', formula: '$\\text{k }10^3,\\; \\text{M }10^6,\\; \\text{G }10^9,\\; \\text{T }10^{12},\\; \\text{P }10^{15},\\; \\text{E }10^{18}$' },
            { id: 'phys-u-2', label: 'SI prefixes (small)', formula: '$\\text{m }10^{-3},\\; \\mu\\;10^{-6},\\; \\text{n }10^{-9},\\; \\text{p }10^{-12},\\; \\text{f }10^{-15},\\; \\text{a }10^{-18}$' },
            { id: 'phys-u-3', label: 'Radian-degree conversion', formula: '$1\\text{ radian} = \\frac{180^\\circ}{\\pi}$' },
            { id: 'phys-u-4', label: 'Temperature (Kelvin)', formula: '$T(\\text{K}) = t(^\\circ\\text{C}) + 273$' },
            { id: 'phys-u-5', label: 'Light year', formula: '$1\\text{ ly} = 9.46 \\times 10^{15}\\text{ m}$' },
            { id: 'phys-u-6', label: 'Parsec', formula: '$1\\text{ pc} = 3.26\\text{ ly} = 2.06 \\times 10^{5}\\text{ AU}$' },
            { id: 'phys-u-7', label: 'Astronomical unit', formula: '$1\\text{ AU} = 1.50 \\times 10^{11}\\text{ m}$' },
            { id: 'phys-u-8', label: 'Kilowatt-hour', formula: '$1\\text{ kWh} = 3.60 \\times 10^{6}\\text{ J}$' },
            { id: 'phys-u-9', label: 'Electronvolt', formula: '$1\\text{ eV} = 1.60 \\times 10^{-19}\\text{ J}$' }
          ]
        },
        {
          id: 'phys-a',
          title: 'Theme A · Space, Time and Motion',
          items: [
            { id: 'phys-a1-1', label: 'A.1 SUVAT (displacement)', formula: '$s = \\frac{u + v}{2}t$' },
            { id: 'phys-a1-2', label: 'A.1 SUVAT (velocity-time)', formula: '$v = u + at$' },
            { id: 'phys-a1-3', label: 'A.1 SUVAT (displacement-time)', formula: '$s = ut + \\frac{1}{2}at^2$' },
            { id: 'phys-a1-4', label: 'A.1 SUVAT (velocity-displacement)', formula: '$v^2 = u^2 + 2as$' },
            { id: 'phys-a2-1', label: 'A.2 Friction force', formula: '$F_f \\le \\mu_s F_N,\\quad F_f = \\mu_d F_N$' },
            { id: 'phys-a2-2', label: 'A.2 Hooke\'s law', formula: '$F_H = -kx$' },
            { id: 'phys-a2-3', label: 'A.2 Stokes\' law', formula: '$F_d = 6\\pi\\eta rv$' },
            { id: 'phys-a2-4', label: 'A.2 Buoyancy', formula: '$F_b = \\rho V g$' },
            { id: 'phys-a2-5', label: 'A.2 Weight', formula: '$F_g = mg$' },
            { id: 'phys-a2-6', label: 'A.2 Momentum', formula: '$p = mv$' },
            { id: 'phys-a2-7', label: 'A.2 Impulse', formula: '$J = F\\Delta t = \\Delta p$' },
            { id: 'phys-a2-8', label: 'A.2 Newton\'s second law', formula: '$F = ma = \\frac{\\Delta p}{\\Delta t}$' },
            { id: 'phys-a2-9', label: 'A.2 Centripetal acceleration', formula: '$a = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}$' },
            { id: 'phys-a2-10', label: 'A.2 Angular speed', formula: '$v = \\omega r$' },
            { id: 'phys-a3-1', label: 'A.3 Mechanical work', formula: '$W = Fs\\cos\\theta$' },
            { id: 'phys-a3-2', label: 'A.3 Kinetic energy', formula: '$E_k = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}$' },
            { id: 'phys-a3-3', label: 'A.3 Gravitational potential energy', formula: '$\\Delta E_p = mg\\Delta h$' },
            { id: 'phys-a3-4', label: 'A.3 Elastic potential energy', formula: '$E_H = \\frac{1}{2}kx^2$' },
            { id: 'phys-a3-5', label: 'A.3 Power', formula: '$P = \\frac{\\Delta W}{\\Delta t} = Fv$' },
            { id: 'phys-a3-6', label: 'A.3 Efficiency', formula: '$\\eta = \\frac{E_{\\text{output}}}{E_{\\text{input}}} = \\frac{P_{\\text{output}}}{P_{\\text{input}}}$' },
            { id: 'phys-a4-1', label: 'A.4 Torque', note: 'HL', formula: '$\\tau = Fr\\sin\\theta$' },
            { id: 'phys-a4-2', label: 'A.4 Rotational kinematics', note: 'HL', formula: '$\\omega_f = \\omega_i + \\alpha t,\\quad \\Delta\\theta = \\omega_i t + \\frac{1}{2}\\alpha t^2,\\quad \\omega_f^2 = \\omega_i^2 + 2\\alpha\\Delta\\theta$' },
            { id: 'phys-a4-3', label: 'A.4 Moment of inertia', note: 'HL', formula: '$I = \\sum mr^2$' },
            { id: 'phys-a4-4', label: 'A.4 Rotational dynamics', note: 'HL', formula: '$\\tau = I\\alpha$' },
            { id: 'phys-a4-5', label: 'A.4 Angular momentum', note: 'HL', formula: '$L = I\\omega,\\quad \\Delta L = \\tau\\Delta t$' },
            { id: 'phys-a4-6', label: 'A.4 Rotational kinetic energy', note: 'HL', formula: '$E_k = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$' },
            { id: 'phys-a5-1', label: 'A.5 Lorentz factor', note: 'HL', formula: '$\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}$' },
            { id: 'phys-a5-2', label: 'A.5 Lorentz transformations', note: 'HL', formula: '$x\' = \\gamma(x - vt),\\quad t\' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)$' },
            { id: 'phys-a5-3', label: 'A.5 Velocity addition', note: 'HL', formula: '$u\' = \\frac{u - v}{1 - \\frac{uv}{c^2}}$' },
            { id: 'phys-a5-4', label: 'A.5 Time dilation & length contraction', note: 'HL', formula: '$\\Delta t = \\gamma\\Delta t_0,\\quad L = \\frac{L_0}{\\gamma}$' }
          ]
        },
        {
          id: 'phys-b',
          title: 'Theme B · The Particulate Nature of Matter',
          items: [
            { id: 'phys-b1-1', label: 'B.1 Density', formula: '$\\rho = \\frac{m}{V}$' },
            { id: 'phys-b1-2', label: 'B.1 Average kinetic energy', formula: '$\\bar{E}_k = \\frac{3}{2}k_B T$' },
            { id: 'phys-b1-3', label: 'B.1 Specific heat capacity', formula: '$Q = mc\\Delta T$' },
            { id: 'phys-b1-4', label: 'B.1 Specific latent heat', formula: '$Q = mL$' },
            { id: 'phys-b1-5', label: 'B.1 Thermal conduction', formula: '$\\frac{\\Delta Q}{\\Delta t} = kA\\frac{\\Delta T}{\\Delta x}$' },
            { id: 'phys-b1-6', label: 'B.1 Stefan-Boltzmann law', formula: '$L = \\sigma A T^4$' },
            { id: 'phys-b1-7', label: 'B.1 Wien\'s displacement law', formula: '$\\lambda_{\\text{max}} T = 2.90 \\times 10^{-3}\\text{ m K}$' },
            { id: 'phys-b2-1', label: 'B.2 Apparent brightness', formula: '$b = \\frac{L}{4\\pi d^2}$' },
            { id: 'phys-b2-2', label: 'B.2 Emissivity', formula: '$\\text{emissivity } e = \\frac{\\text{power radiated}}{\\sigma A T^4}$' },
            { id: 'phys-b2-3', label: 'B.2 Albedo', formula: '$\\text{albedo} = \\frac{\\text{total scattered power}}{\\text{total incident power}}$' },
            { id: 'phys-b3-1', label: 'B.3 Pressure', formula: '$P = \\frac{F}{A}$' },
            { id: 'phys-b3-2', label: 'B.3 Amount of substance', formula: '$n = \\frac{N}{N_A}$' },
            { id: 'phys-b3-3', label: 'B.3 Ideal gas law', formula: '$PV = nRT = Nk_B T$' },
            { id: 'phys-b3-4', label: 'B.3 Kinetic theory pressure', formula: '$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2$' },
            { id: 'phys-b3-5', label: 'B.3 Internal energy of ideal gas', formula: '$U = \\frac{3}{2}nRT = \\frac{3}{2}Nk_B T$' },
            { id: 'phys-b4-1', label: 'B.4 First law of thermodynamics', note: 'HL', formula: '$Q = \\Delta U + W$' },
            { id: 'phys-b4-2', label: 'B.4 Work done by gas', note: 'HL', formula: '$W = P\\Delta V$' },
            { id: 'phys-b4-3', label: 'B.4 Adiabatic process (monatomic)', note: 'HL', formula: '$PV^{5/3} = \\text{constant}$' },
            { id: 'phys-b4-4', label: 'B.4 Entropy change', note: 'HL', formula: '$\\Delta S = \\frac{\\Delta Q}{T},\\quad S = k_B \\ln\\Omega$' },
            { id: 'phys-b4-5', label: 'B.4 Carnot efficiency', note: 'HL', formula: '$\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H},\\quad \\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$' },
            { id: 'phys-b5-1', label: 'B.5 Current & Resistance', formula: '$I = \\frac{\\Delta q}{\\Delta t},\\quad R = \\frac{V}{I}$' },
            { id: 'phys-b5-2', label: 'B.5 Resistivity', formula: '$\\rho = \\frac{RA}{L}$' },
            { id: 'phys-b5-3', label: 'B.5 Electrical power', formula: '$P = IV = I^2 R = \\frac{V^2}{R}$' },
            { id: 'phys-b5-4', label: 'B.5 Resistors in series & parallel', formula: '$R_{\\text{series}} = R_1 + R_2 + \\dots,\\quad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$' },
            { id: 'phys-b5-5', label: 'B.5 EMF & internal resistance', formula: '$\\varepsilon = I(R + r)$' }
          ]
        },
        {
          id: 'phys-c',
          title: 'Theme C · Wave Behaviour',
          items: [
            { id: 'phys-c1-1', label: 'C.1 Defining equation of SHM', formula: '$a = -\\omega^2 x$' },
            { id: 'phys-c1-2', label: 'C.1 Period & angular frequency', formula: '$T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}$' },
            { id: 'phys-c1-3', label: 'C.1 Mass-spring & simple pendulum', formula: '$T = 2\\pi\\sqrt{\\frac{m}{k}},\\quad T = 2\\pi\\sqrt{\\frac{l}{g}}$' },
            { id: 'phys-c1-4', label: 'C.1 SHM displacement & velocity', note: 'HL', formula: '$x = x_0\\sin(\\omega t + \\phi),\\quad v = \\omega x_0\\cos(\\omega t + \\phi) = \\pm\\omega\\sqrt{x_0^2 - x^2}$' },
            { id: 'phys-c1-5', label: 'C.1 Energy in SHM', note: 'HL', formula: '$E_T = \\frac{1}{2}m\\omega^2 x_0^2,\\quad E_p = \\frac{1}{2}m\\omega^2 x^2$' },
            { id: 'phys-c2-1', label: 'C.2 Wave equation', formula: '$v = f\\lambda$' },
            { id: 'phys-c3-1', label: 'C.3 Snell\'s law', formula: '$\\frac{n_1}{n_2} = \\frac{\\sin\\theta_2}{\\sin\\theta_1} = \\frac{v_2}{v_1}$' },
            { id: 'phys-c3-2', label: 'C.3 Double-slit interference', formula: '$s = \\frac{\\lambda D}{d}$' },
            { id: 'phys-c3-3', label: 'C.3 Constructive & destructive path diff.', formula: '$\\text{constructive: } n\\lambda,\\quad \\text{destructive: } (n + \\frac{1}{2})\\lambda$' },
            { id: 'phys-c3-4', label: 'C.3 Single-slit diffraction', note: 'HL', formula: '$\\theta = \\frac{\\lambda}{b}$' },
            { id: 'phys-c3-5', label: 'C.3 Diffraction grating', note: 'HL', formula: '$n\\lambda = d\\sin\\theta$' },
            { id: 'phys-c5-1', label: 'C.5 Doppler effect (light)', formula: '$\\frac{\\Delta f}{f} = \\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}$' },
            { id: 'phys-c5-2', label: 'C.5 Doppler effect (sound)', note: 'HL', formula: '$f\' = f\\left(\\frac{v}{v \\mp u_s}\\right),\\quad f\' = f\\left(\\frac{v \\pm u_o}{v}\\right)$' }
          ]
        },
        {
          id: 'phys-d',
          title: 'Theme D · Fields',
          items: [
            { id: 'phys-d1-1', label: 'D.1 Newton\'s law of gravitation', formula: '$F = G\\frac{m_1 m_2}{r^2}$' },
            { id: 'phys-d1-2', label: 'D.1 Gravitational field strength', formula: '$g = \\frac{F}{m} = G\\frac{M}{r^2}$' },
            { id: 'phys-d1-3', label: 'D.1 Gravitational potential energy & potential', note: 'HL', formula: '$E_p = -G\\frac{Mm}{r},\\quad V_g = -G\\frac{M}{r}$' },
            { id: 'phys-d1-4', label: 'D.1 Escape & orbital speed', note: 'HL', formula: '$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}},\\quad v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}$' },
            { id: 'phys-d1-5', label: 'D.1 Kepler\'s third law', formula: '$T^2 = \\frac{4\\pi^2}{GM}r^3$' },
            { id: 'phys-d2-1', label: 'D.2 Coulomb\'s law', formula: '$F = k\\frac{q_1 q_2}{r^2},\\quad k = \\frac{1}{4\\pi\\varepsilon_0}$' },
            { id: 'phys-d2-2', label: 'D.2 Electric field strength', formula: '$E = \\frac{F}{q} = \\frac{V}{d}$' },
            { id: 'phys-d2-3', label: 'D.2 Electric potential energy & potential', note: 'HL', formula: '$E_p = k\\frac{q_1 q_2}{r},\\quad V_e = k\\frac{Q}{r}$' },
            { id: 'phys-d2-4', label: 'D.2 Field-potential relation', note: 'HL', formula: '$g = -\\frac{\\Delta V_g}{\\Delta r},\\quad E = -\\frac{\\Delta V_e}{\\Delta r}$' },
            { id: 'phys-d3-1', label: 'D.3 Magnetic force on charge & wire', formula: '$F = qvB\\sin\\theta,\\quad F = BIL\\sin\\theta$' },
            { id: 'phys-d3-2', label: 'D.3 Force per unit length (parallel wires)', formula: '$\\frac{F}{L} = \\mu_0\\frac{I_1 I_2}{2\\pi r}$' },
            { id: 'phys-d4-1', label: 'D.4 Magnetic flux & Faraday\'s law', note: 'HL', formula: '$\\Phi = BA\\cos\\theta,\\quad \\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$' },
            { id: 'phys-d4-2', label: 'D.4 Motional EMF', note: 'HL', formula: '$\\varepsilon = BvL$' }
          ]
        },
        {
          id: 'phys-e',
          title: 'Theme E · Nuclear and Quantum Physics',
          items: [
            { id: 'phys-e1-1', label: 'E.1 Photon energy', formula: '$E = hf = \\frac{hc}{\\lambda}$' },
            { id: 'phys-e1-2', label: 'E.1 Nuclear radius', note: 'HL', formula: '$R = R_0 A^{1/3}$' },
            { id: 'phys-e2-1', label: 'E.2 Photoelectric effect', note: 'HL', formula: '$E_{\\text{max}} = hf - \\Phi$' },
            { id: 'phys-e2-2', label: 'E.2 de Broglie wavelength', note: 'HL', formula: '$\\lambda = \\frac{h}{p}$' },
            { id: 'phys-e2-3', label: 'E.2 Compton scattering', note: 'HL', formula: '$\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$' },
            { id: 'phys-e3-1', label: 'E.3 Mass-energy equivalence', formula: '$E = mc^2$' },
            { id: 'phys-e3-2', label: 'E.3 Radioactive decay law', note: 'HL', formula: '$N = N_0 e^{-\\lambda t},\\quad A = \\lambda N = \\lambda N_0 e^{-\\lambda t}$' },
            { id: 'phys-e3-3', label: 'E.3 Half-life & decay constant', note: 'HL', formula: '$T_{1/2} = \\frac{\\ln 2}{\\lambda}$' },
            { id: 'phys-e5-1', label: 'E.5 Stellar parallax', formula: '$d(\\text{pc}) = \\frac{1}{p(\\text{arcsec})}$' }
          ]
        }
      ]
    },

    chemistry: {
      title: 'IB Chemistry Data Booklet',
      subtitle: 'First assessment 2025 · Equations, Constants, Kinetics, Equilibrium & Spectroscopy',
      sections: [
        {
          id: 'chem-eq',
          title: 'Section 1 · Relevant Equations',
          items: [
            { id: 'chem-eq-1', label: 'Ideal gas equation', formula: '$PV = nRT$' },
            { id: 'chem-eq-2', label: 'Molarity & moles', formula: '$n = \\frac{m}{M},\\quad c = \\frac{n}{V}$' },
            { id: 'chem-eq-3', label: 'Calorimetry', formula: '$q = mc\\Delta T$' },
            { id: 'chem-eq-4', label: 'Wave & photon energy', formula: '$c = \\nu\\lambda,\\quad E = h\\nu$' },
            { id: 'chem-eq-5', label: 'Gibbs free energy', formula: '$\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$' },
            { id: 'chem-eq-6', label: 'Gibbs & equilibrium', note: 'HL', formula: '$\\Delta G^\\ominus = -RT\\ln K$' },
            { id: 'chem-eq-7', label: 'Gibbs & cell potential', note: 'HL', formula: '$\\Delta G^\\ominus = -nFE^\\ominus$' },
            { id: 'chem-eq-8', label: 'Arrhenius equation', note: 'HL', formula: '$k = A e^{-\\frac{E_a}{RT}},\\quad \\ln k = -\\frac{E_a}{RT} + \\ln A$' },
            { id: 'chem-eq-9', label: 'Arrhenius two-temperature form', note: 'HL', formula: '$\\ln\\frac{k_1}{k_2} = \\frac{E_a}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$' },
            { id: 'chem-eq-10', label: 'pH, pOH & ionic product of water', formula: '$\\text{pH} = -\\log_{10}[\\text{H}^+],\\quad \\text{p}K_w = \\text{pH} + \\text{pOH} = 14.00\\text{ (at 298 K)}$' },
            { id: 'chem-eq-11', label: 'Conjugate acid-base constants', note: 'HL', formula: '$K_a \\times K_b = K_w,\\quad \\text{p}K_a + \\text{p}K_b = \\text{p}K_w$' },
            { id: 'chem-eq-12', label: 'Henderson-Hasselbalch equation', note: 'HL', formula: '$\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{A}^-]}{[\\text{HA}]}$' }
          ]
        },
        {
          id: 'chem-const',
          title: 'Section 2 · Physical Constants & Unit Conversions',
          items: [
            { id: 'chem-c-1', label: 'Avogadro constant', formula: '$N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$' },
            { id: 'chem-c-2', label: 'Gas constant', formula: '$R = 8.31\\text{ J K}^{-1}\\text{ mol}^{-1}$' },
            { id: 'chem-c-3', label: 'Molar volume of ideal gas at STP (273.15 K, 100 kPa)', formula: '$V_m = 22.7\\text{ dm}^3\\text{ mol}^{-1}$' },
            { id: 'chem-c-4', label: 'Planck constant', formula: '$h = 6.63 \\times 10^{-34}\\text{ J s}$' },
            { id: 'chem-c-5', label: 'Speed of light in vacuum', formula: '$c = 3.00 \\times 10^{8}\\text{ m s}^{-1}$' },
            { id: 'chem-c-6', label: 'Specific heat capacity of water', formula: '$c = 4.18\\text{ kJ kg}^{-1}\\text{ K}^{-1} = 4.18\\text{ J g}^{-1}\\text{ K}^{-1}$' },
            { id: 'chem-c-7', label: 'Ionic product constant of water (298 K)', formula: '$K_w = 1.00 \\times 10^{-14}\\text{ mol}^2\\text{ dm}^{-6}$' },
            { id: 'chem-c-8', label: 'Faraday constant', formula: '$F = 9.65 \\times 10^{4}\\text{ C mol}^{-1}$' },
            { id: 'chem-c-9', label: 'Temperature & pressure conversions', formula: '$0^\\circ\\text{C} = 273.15\\text{ K},\\quad 1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa} = 101.3\\text{ kPa}$' },
            { id: 'chem-c-10', label: 'Volume conversion', formula: '$1\\text{ dm}^3 = 1\\text{ L} = 10^{-3}\\text{ m}^3 = 1000\\text{ cm}^3$' }
          ]
        },
        {
          id: 'chem-thermo',
          title: 'Section 11 · Average Bond Enthalpies (kJ mol⁻¹)',
          items: [
            { id: 'chem-b-1', label: 'H–H, C–H, N–H, O–H', formula: '$\\text{H-H }436,\\quad \\text{C-H }414,\\quad \\text{N-H }391,\\quad \\text{O-H }463$' },
            { id: 'chem-b-2', label: 'C–C, C=C, C≡C', formula: '$\\text{C-C }346,\\quad \\text{C=C }614,\\quad \\text{C}\\equiv\\text{C }839$' },
            { id: 'chem-b-3', label: 'C–O, C=O, C≡O', formula: '$\\text{C-O }358,\\quad \\text{C=O }804,\\quad \\text{C}\\equiv\\text{O }1077$' },
            { id: 'chem-b-4', label: 'N–N, N=N, N≡N', formula: '$\\text{N-N }158,\\quad \\text{N=N }470,\\quad \\text{N}\\equiv\\text{N }945$' },
            { id: 'chem-b-5', label: 'O–O, O=O, F–F, Cl–Cl, Br–Br, I–I', formula: '$\\text{O-O }144,\\quad \\text{O=O }498,\\quad \\text{F-F }159,\\quad \\text{Cl-Cl }242,\\quad \\text{Br-Br }193,\\quad \\text{I-I }151$' },
            { id: 'chem-b-6', label: 'Enthalpy from bond enthalpies', formula: '$\\Delta H = \\sum E(\\text{bonds broken}) - \\sum E(\\text{bonds formed})$' }
          ]
        },
        {
          id: 'chem-acid',
          title: 'Section 15 & 16 · Indicators & pKa Values (298 K)',
          items: [
            { id: 'chem-a-1', label: 'Methyl orange (pKa 3.7)', formula: 'Range $\\text{pH } 3.1 - 4.4$ (red $\\to$ yellow)' },
            { id: 'chem-a-2', label: 'Bromocresol green (pKa 4.7)', formula: 'Range $\\text{pH } 3.8 - 5.4$ (yellow $\\to$ blue)' },
            { id: 'chem-a-3', label: 'Bromothymol blue (pKa 7.0)', formula: 'Range $\\text{pH } 6.0 - 7.6$ (yellow $\\to$ blue)' },
            { id: 'chem-a-4', label: 'Phenolphthalein (pKa 9.6)', formula: 'Range $\\text{pH } 8.3 - 10.0$ (colourless $\\to$ pink)' },
            { id: 'chem-a-5', label: 'Common weak acids (pKa)', formula: '$\\text{HCOOH } 3.75,\\quad \\text{CH}_3\\text{COOH } 4.76,\\quad \\text{H}_2\\text{CO}_3\\; 6.35,\\quad \\text{HCN } 9.21$' },
            { id: 'chem-a-6', label: 'Common weak bases (pKb)', formula: '$\\text{NH}_3\\; 4.75,\\quad \\text{CH}_3\\text{NH}_2\\; 3.34$' }
          ]
        },
        {
          id: 'chem-redox',
          title: 'Section 17 · Standard Electrode Potentials E° (298 K)',
          items: [
            { id: 'chem-r-1', label: 'Li⁺ / Li, K⁺ / K, Na⁺ / Na', formula: '$\\text{Li}^+/\\text{Li } -3.04\\text{ V},\\quad \\text{K}^+/\\text{K } -2.93\\text{ V},\\quad \\text{Na}^+/\\text{Na } -2.71\\text{ V}$' },
            { id: 'chem-r-2', label: 'Mg²⁺ / Mg, Zn²⁺ / Zn, Fe²⁺ / Fe', formula: '$\\text{Mg}^{2+}/\\text{Mg } -2.37\\text{ V},\\quad \\text{Zn}^{2+}/\\text{Zn } -0.76\\text{ V},\\quad \\text{Fe}^{2+}/\\text{Fe } -0.45\\text{ V}$' },
            { id: 'chem-r-3', label: 'H⁺ / H₂, Cu²⁺ / Cu, I₂ / I⁻', formula: '$2\\text{H}^+/\\text{H}_2\\; 0.00\\text{ V},\\quad \\text{Cu}^{2+}/\\text{Cu } +0.34\\text{ V},\\quad \\text{I}_2/\\text{I}^-\\; +0.54\\text{ V}$' },
            { id: 'chem-r-4', label: 'Fe³⁺ / Fe²⁺, Ag⁺ / Ag, Br₂ / Br⁻, Cl₂ / Cl⁻', formula: '$\\text{Fe}^{3+}/\\text{Fe}^{2+}\\; +0.77\\text{ V},\\quad \\text{Ag}^+/\\text{Ag } +0.80\\text{ V},\\quad \\text{Br}_2/\\text{Br}^-\\; +1.09\\text{ V},\\quad \\text{Cl}_2/\\text{Cl}^-\\; +1.36\\text{ V}$' },
            { id: 'chem-r-5', label: 'Cell potential', formula: '$E^\\ominus_{\\text{cell}} = E^\\ominus_{\\text{reduction}} - E^\\ominus_{\\text{oxidation}}$' }
          ]
        },
        {
          id: 'chem-spec',
          title: 'Section 20–22 · Spectroscopy (IR, ¹H NMR, MS)',
          items: [
            { id: 'chem-s-1', label: 'IR: O–H (alcohols/phenols, H-bonded)', formula: '$3200 - 3600\\text{ cm}^{-1}$ (strong, broad)' },
            { id: 'chem-s-2', label: 'IR: O–H (carboxylic acids)', formula: '$2500 - 3000\\text{ cm}^{-1}$ (strong, very broad)' },
            { id: 'chem-s-3', label: 'IR: C–H, C=O, C=C', formula: '$\\text{C-H }2850-3090,\\quad \\text{C=O }1700-1750,\\quad \\text{C=C }1620-1680\\text{ cm}^{-1}$' },
            { id: 'chem-s-4', label: '¹H NMR: R–CH₃, R–CH₂–R', formula: '$0.9 - 1.0\\text{ ppm},\\quad 1.3 - 1.4\\text{ ppm}$' },
            { id: 'chem-s-5', label: '¹H NMR: –CH₂–C=O, –O–CH₂–', formula: '$2.0 - 2.5\\text{ ppm},\\quad 3.7 - 4.8\\text{ ppm}$' },
            { id: 'chem-s-6', label: '¹H NMR: Aromatic H, Aldehyde –CHO, Carboxylic –COOH', formula: '$6.9 - 9.0\\text{ ppm},\\quad 9.4 - 10.0\\text{ ppm},\\quad 9.0 - 13.0\\text{ ppm}$' },
            { id: 'chem-s-7', label: 'MS common fragments', formula: '$m/z\\; 15\\;(\\text{CH}_3^+),\\; 17\\;(\\text{OH}^+),\\; 29\\;(\\text{C}_2\\text{H}_5^+/\\text{CHO}^+),\\; 43\\;(\\text{C}_3\\text{H}_7^+/\\text{CH}_3\\text{CO}^+),\\; 45\\;(\\text{COOH}^+)$' }
          ]
        }
      ]
    },

    'math-aa-hl': {
      title: 'IB Mathematics: Analysis and Approaches Formula Booklet',
      subtitle: 'First assessment 2021 · SL and HL Official Formulae',
      sections: [
        {
          id: 'aa-prior',
          title: 'Prior Learning · SL and HL',
          items: [
            { id: 'aa-p-1', label: 'Area of parallelogram & triangle', formula: '$A = bh,\\quad A = \\frac{1}{2}bh$' },
            { id: 'aa-p-2', label: 'Area of trapezoid', formula: '$A = \\frac{1}{2}(a + b)h$' },
            { id: 'aa-p-3', label: 'Circle: area & circumference', formula: '$A = \\pi r^2,\\quad C = 2\\pi r$' },
            { id: 'aa-p-4', label: 'Volume of prism & cylinder', formula: '$V = Ah,\\quad V = \\pi r^2 h$' },
            { id: 'aa-p-5', label: 'Curved surface area of cylinder', formula: '$A = 2\\pi rh$' },
            { id: 'aa-p-6', label: 'Distance & midpoint (2D)', formula: '$d = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2},\\quad M = \\left(\\frac{x_1+x_2}{2},\\; \\frac{y_1+y_2}{2}\\right)$' }
          ]
        },
        {
          id: 'aa-t1',
          title: 'Topic 1 · Number and Algebra',
          items: [
            { id: 'aa-1-1', label: '1.2 Arithmetic sequence & series', formula: '$u_n = u_1 + (n-1)d,\\quad S_n = \\frac{n}{2}(2u_1 + (n-1)d) = \\frac{n}{2}(u_1 + u_n)$' },
            { id: 'aa-1-2', label: '1.3 Geometric sequence & series', formula: '$u_n = u_1 r^{n-1},\\quad S_n = \\frac{u_1(r^n - 1)}{r - 1} = \\frac{u_1(1 - r^n)}{1 - r}\\; (r \\neq 1)$' },
            { id: 'aa-1-3', label: '1.4 Compound interest', formula: '$FV = PV\\left(1 + \\frac{r}{100k}\\right)^{kn}$' },
            { id: 'aa-1-4', label: '1.5 Exponents & logarithms', formula: '$a^x = b \\iff x = \\log_a b\\; (a>0, b>0, a\\neq 1)$' },
            { id: 'aa-1-5', label: '1.7 Laws of logarithms', formula: '$\\log_a(xy) = \\log_a x + \\log_a y,\\quad \\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y,\\quad \\log_a(x^m) = m\\log_a x,\\quad \\log_a x = \\frac{\\log_b x}{\\log_b a}$' },
            { id: 'aa-1-6', label: '1.8 Sum of infinite geometric series', formula: '$S_\\infty = \\frac{u_1}{1 - r},\\quad |r| < 1$' },
            { id: 'aa-1-7', label: '1.9 Binomial theorem (positive integer n)', formula: '$(a+b)^n = a^n + ^nC_1 a^{n-1}b + \\dots + ^nC_r a^{n-r}b^r + \\dots + b^n,\\quad ^nC_r = \\frac{n!}{r!(n-r)!}$' },
            { id: 'aa-1-8', label: '1.10 Permutations & combinations', note: 'HL', formula: '$^nP_r = \\frac{n!}{(n-r)!},\\quad ^nC_r = \\frac{n!}{r!(n-r)!}$' },
            { id: 'aa-1-9', label: '1.10 Extended binomial theorem (n ∈ ℚ)', note: 'HL', formula: '$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\dots,\\quad |x| < 1$' },
            { id: 'aa-1-10', label: '1.12 Complex numbers (modulus-arg & Euler)', note: 'HL', formula: '$z = a + bi = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta},\\quad r = |z| = \\sqrt{a^2 + b^2}$' },
            { id: 'aa-1-11', label: '1.13 De Moivre\'s theorem', note: 'HL', formula: '$[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta) = r^n e^{in\\theta}$' }
          ]
        },
        {
          id: 'aa-t2',
          title: 'Topic 2 · Functions',
          items: [
            { id: 'aa-2-1', label: '2.1 Equations of a straight line & gradient', formula: '$y = mx + c,\\quad ax + by + d = 0,\\quad y - y_1 = m(x - x_1),\\quad m = \\frac{y_2 - y_1}{x_2 - x_1}$' },
            { id: 'aa-2-2', label: '2.6 Axis of symmetry of quadratic', formula: '$f(x) = ax^2 + bx + c \\implies x = -\\frac{b}{2a}$' },
            { id: 'aa-2-3', label: '2.7 Quadratic formula & discriminant', formula: '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a},\\quad \\Delta = b^2 - 4ac$' },
            { id: 'aa-2-4', label: '2.12 Sum & product of polynomial roots', note: 'HL', formula: '$\\sum\\alpha_i = -\\frac{a_{n-1}}{a_n},\\quad \\prod\\alpha_i = (-1)^n\\frac{a_0}{a_n}$' }
          ]
        },
        {
          id: 'aa-t3',
          title: 'Topic 3 · Geometry and Trigonometry',
          items: [
            { id: 'aa-3-1', label: '3.1 3D distance & midpoint', formula: '$d = \\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2 + (z_1-z_2)^2},\\quad M = \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$' },
            { id: 'aa-3-2', label: '3.1 Pyramid, cone & sphere', formula: '$V_{\\text{pyr}} = \\frac{1}{3}Ah,\\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h,\\quad A_{\\text{cone}} = \\pi rl,\\quad V_{\\text{sph}} = \\frac{4}{3}\\pi r^3,\\quad A_{\\text{sph}} = 4\\pi r^2$' },
            { id: 'aa-3-3', label: '3.2 Sine rule & Cosine rule', formula: '$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C},\\quad c^2 = a^2 + b^2 - 2ab\\cos C,\\quad \\cos C = \\frac{a^2+b^2-c^2}{2ab}$' },
            { id: 'aa-3-4', label: '3.2 Area of a triangle', formula: '$A = \\frac{1}{2}ab\\sin C$' },
            { id: 'aa-3-5', label: '3.4 Arc length & sector area (radians)', formula: '$l = r\\theta,\\quad A = \\frac{1}{2}r^2\\theta$' },
            { id: 'aa-3-6', label: '3.5 & 3.6 Trig identities', formula: '$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta},\\quad \\cos^2\\theta + \\sin^2\\theta = 1$' },
            { id: 'aa-3-7', label: '3.6 Double-angle identities', formula: '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta,\\quad \\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$' },
            { id: 'aa-3-8', label: '3.9 Reciprocal & Pythagorean identities', note: 'HL', formula: '$1 + \\tan^2\\theta = \\sec^2\\theta,\\quad 1 + \\cot^2\\theta = \\csc^2\\theta$' },
            { id: 'aa-3-9', label: '3.10 Compound-angle & double-angle tan', note: 'HL', formula: '$\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B,\\quad \\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B,\\quad \\tan(A\\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$' },
            { id: 'aa-3-10', label: '3.12 Scalar (dot) product & angle', note: 'HL', formula: '$\\mathbf{v}\\cdot\\mathbf{w} = v_1w_1 + v_2w_2 + v_3w_3 = |\\mathbf{v}||\\mathbf{w}|\\cos\\theta$' },
            { id: 'aa-3-11', label: '3.13 Vector equation of a line', note: 'HL', formula: '$\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b}$' },
            { id: 'aa-3-12', label: '3.14 Vector (cross) product', note: 'HL', formula: '$|\\mathbf{v}\\times\\mathbf{w}| = |\\mathbf{v}||\\mathbf{w}|\\sin\\theta$' },
            { id: 'aa-3-13', label: '3.16 Equations of a plane', note: 'HL', formula: '$\\mathbf{r}\\cdot\\mathbf{n} = \\mathbf{a}\\cdot\\mathbf{n},\\quad ax + by + cz = d$' }
          ]
        },
        {
          id: 'aa-t4',
          title: 'Topic 4 · Statistics and Probability',
          items: [
            { id: 'aa-4-1', label: '4.3 Interquartile range & mean', formula: '$\\text{IQR} = Q_3 - Q_1,\\quad \\bar{x} = \\frac{\\sum f_i x_i}{n}$' },
            { id: 'aa-4-2', label: '4.5 Combined & conditional probability', formula: '$P(A\\cup B) = P(A) + P(B) - P(A\\cap B),\\quad P(A|B) = \\frac{P(A\\cap B)}{P(B)}$' },
            { id: 'aa-4-3', label: '4.6 Independent events', formula: '$P(A\\cap B) = P(A)P(B),\\quad P(A|B) = P(A)$' },
            { id: 'aa-4-4', label: '4.7 Expected value (discrete)', formula: '$E(X) = \\sum x\\, P(X=x)$' },
            { id: 'aa-4-5', label: '4.8 Binomial distribution X ~ B(n, p)', formula: '$E(X) = np,\\quad \\text{Var}(X) = np(1-p)$' },
            { id: 'aa-4-6', label: '4.9 Standardized normal variable', formula: '$z = \\frac{x - \\mu}{\\sigma}$' },
            { id: 'aa-4-7', label: '4.13 Bayes\' theorem', note: 'HL', formula: '$P(B_i|A) = \\frac{P(B_i)P(A|B_i)}{\\sum P(B_j)P(A|B_j)}$' },
            { id: 'aa-4-8', label: '4.14 Continuous RV: variance & expectation', note: 'HL', formula: '$E(X) = \\int x f(x)\\,dx,\\quad \\text{Var}(X) = E(X^2) - [E(X)]^2,\\quad \\text{Var}(aX+b) = a^2\\text{Var}(X)$' }
          ]
        },
        {
          id: 'aa-t5',
          title: 'Topic 5 · Calculus',
          items: [
            { id: 'aa-5-1', label: '5.3 & 5.6 Standard derivatives', formula: '$\\frac{d}{dx}(x^n)=nx^{n-1},\\quad (\\sin x)\'=\\cos x,\\quad (\\cos x)\'=-\\sin x,\\quad (e^x)\'=e^x,\\quad (\\ln x)\'=\\frac{1}{x}$' },
            { id: 'aa-5-2', label: '5.6 Chain, product & quotient rules', formula: '$(uv)\' = u\'v + uv\',\\quad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$' },
            { id: 'aa-5-3', label: '5.5 Standard integrals', formula: '$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}+C\\;(n\\neq -1),\\quad \\int \\frac{1}{x}\\,dx = \\ln|x|+C,\\quad \\int e^x\\,dx = e^x+C$' },
            { id: 'aa-5-4', label: '5.9 Kinematics', formula: '$v = \\frac{ds}{dt},\\quad a = \\frac{dv}{dt} = \\frac{d^2s}{dt^2},\\quad \\text{dist} = \\int_{t_1}^{t_2} |v(t)|\\,dt$' },
            { id: 'aa-5-5', label: '5.12 Further derivatives', note: 'HL', formula: '$(\\tan x)\'=\\sec^2 x,\\quad (\\arcsin x)\'=\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arccos x)\'=-\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)\'=\\frac{1}{1+x^2}$' },
            { id: 'aa-5-6', label: '5.15 Further integrals', note: 'HL', formula: '$\\int \\frac{1}{a^2+x^2}\\,dx = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right)+C,\\quad \\int \\frac{1}{\\sqrt{a^2-x^2}}\\,dx = \\arcsin\\left(\\frac{x}{a}\\right)+C$' },
            { id: 'aa-5-7', label: '5.16 Integration by parts', note: 'HL', formula: '$\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx$' },
            { id: 'aa-5-8', label: '5.17 Volume of revolution (x-axis)', note: 'HL', formula: '$V = \\pi\\int_a^b y^2\\,dx$' },
            { id: 'aa-5-9', label: '5.18 Euler\'s method & integrating factor', note: 'HL', formula: '$y_{n+1} = y_n + h f(x_n, y_n),\\quad I(x) = e^{\\int P(x)\\,dx}$' },
            { id: 'aa-5-10', label: '5.19 Maclaurin series', note: 'HL', formula: '$f(x) = f(0) + xf\'(0) + \\frac{x^2}{2!}f\'\'(0) + \\dots$' }
          ]
        }
      ]
    },

    'math-ai': {
      title: 'IB Mathematics: Applications and Interpretation Formula Booklet',
      subtitle: 'First assessment 2021 · SL and HL Official Formulae',
      sections: [
        {
          id: 'ai-prior',
          title: 'Prior Learning · SL and HL',
          items: [
            { id: 'ai-p-1', label: 'Area of parallelogram, triangle & trapezoid', formula: '$A = bh,\\quad A = \\frac{1}{2}bh,\\quad A = \\frac{1}{2}(a+b)h$' },
            { id: 'ai-p-2', label: 'Circle & cylinder', formula: '$A = \\pi r^2,\\quad C = 2\\pi r,\\quad V_{\\text{cyl}} = \\pi r^2 h,\\quad A_{\\text{curved}} = 2\\pi rh$' },
            { id: 'ai-p-3', label: 'Distance & midpoint (2D)', formula: '$d = \\sqrt{(x_1-x_2)^2+(y_1-y_2)^2},\\quad M = \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$' }
          ]
        },
        {
          id: 'ai-t1',
          title: 'Topic 1 · Number and Algebra',
          items: [
            { id: 'ai-1-1', label: '1.2 Arithmetic sequence & series', formula: '$u_n = u_1 + (n-1)d,\\quad S_n = \\frac{n}{2}(2u_1 + (n-1)d) = \\frac{n}{2}(u_1 + u_n)$' },
            { id: 'ai-1-2', label: '1.3 Geometric sequence & series', formula: '$u_n = u_1 r^{n-1},\\quad S_n = \\frac{u_1(r^n-1)}{r-1}\\;(r\\neq 1)$' },
            { id: 'ai-1-3', label: '1.4 Compound interest', formula: '$FV = PV\\left(1 + \\frac{r}{100k}\\right)^{kn}$' },
            { id: 'ai-1-4', label: '1.6 Percentage error', formula: '$\\varepsilon = \\left|\\frac{v_A - v_E}{v_E}\\right| \\times 100\\%$' },
            { id: 'ai-1-5', label: '1.9 Sum of infinite geometric series', note: 'HL', formula: '$S_\\infty = \\frac{u_1}{1 - r},\\quad |r| < 1$' },
            { id: 'ai-1-6', label: '1.12 Complex numbers (polar & Euler)', note: 'HL', formula: '$z = a + bi = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$' },
            { id: 'ai-1-7', label: '1.14 Matrix determinant & inverse (2×2)', note: 'HL', formula: '$\\det A = ad - bc,\\quad A^{-1} = \\frac{1}{ad-bc}\\,[d,\\; -b;\\; -c,\\; a]$ for $A = [a,\\; b;\\; c,\\; d]$' },
            { id: 'ai-1-8', label: '1.15 Eigenvalues & diagonalization', note: 'HL', formula: '$M = PDP^{-1},\\quad M^n = PD^nP^{-1}$' }
          ]
        },
        {
          id: 'ai-t2',
          title: 'Topic 2 · Functions',
          items: [
            { id: 'ai-2-1', label: '2.1 Straight line & gradient', formula: '$y = mx + c,\\quad ax + by + d = 0,\\quad y - y_1 = m(x - x_1)$' },
            { id: 'ai-2-2', label: '2.5 Axis of symmetry of quadratic', formula: '$x = -\\frac{b}{2a}$' },
            { id: 'ai-2-3', label: '2.9 Logistic & sinusoidal models', note: 'HL', formula: '$f(x) = \\frac{L}{1 + C e^{-kx}},\\quad f(x) = a\\sin(b(x-c)) + d$' }
          ]
        },
        {
          id: 'ai-t3',
          title: 'Topic 3 · Geometry and Trigonometry',
          items: [
            { id: 'ai-3-1', label: '3.1 3D distance, midpoint & solids', formula: '$V_{\\text{pyr}} = \\frac{1}{3}Ah,\\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h,\\quad V_{\\text{sph}} = \\frac{4}{3}\\pi r^3,\\quad A_{\\text{sph}} = 4\\pi r^2$' },
            { id: 'ai-3-2', label: '3.2 Sine rule, Cosine rule & triangle area', formula: '$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C},\\quad c^2 = a^2+b^2-2ab\\cos C,\\quad A = \\frac{1}{2}ab\\sin C$' },
            { id: 'ai-3-3', label: '3.4 Arc & sector (degrees / radians)', formula: '$l = \\frac{\\theta}{360^\\circ}\\times 2\\pi r = r\\theta_{\\text{rad}},\\quad A = \\frac{\\theta}{360^\\circ}\\times \\pi r^2 = \\frac{1}{2}r^2\\theta_{\\text{rad}}$' },
            { id: 'ai-3-4', label: '3.11 Scalar product & vector line', note: 'HL', formula: '$\\mathbf{v}\\cdot\\mathbf{w} = v_1w_1+v_2w_2+v_3w_3 = |\\mathbf{v}||\\mathbf{w}|\\cos\\theta,\\quad \\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b}$' },
            { id: 'ai-3-5', label: '3.12 Vector cross product', note: 'HL', formula: '$|\\mathbf{v}\\times\\mathbf{w}| = |\\mathbf{v}||\\mathbf{w}|\\sin\\theta$' }
          ]
        },
        {
          id: 'ai-t4',
          title: 'Topic 4 · Statistics and Probability',
          items: [
            { id: 'ai-4-1', label: '4.3 IQR & mean', formula: '$\\text{IQR} = Q_3 - Q_1,\\quad \\bar{x} = \\frac{\\sum f_i x_i}{n}$' },
            { id: 'ai-4-2', label: '4.5 Combined & conditional probability', formula: '$P(A\\cup B) = P(A)+P(B)-P(A\\cap B),\\quad P(A|B) = \\frac{P(A\\cap B)}{P(B)}$' },
            { id: 'ai-4-3', label: '4.7 Expected value', formula: '$E(X) = \\sum x\\, P(X=x)$' },
            { id: 'ai-4-4', label: '4.8 Binomial distribution X ~ B(n, p)', formula: '$E(X) = np,\\quad \\text{Var}(X) = np(1-p)$' },
            { id: 'ai-4-5', label: '4.14 Poisson distribution X ~ Po(m)', note: 'HL', formula: '$E(X) = m,\\quad \\text{Var}(X) = m$' },
            { id: 'ai-4-6', label: '4.15 Linear combination of RVs', note: 'HL', formula: '$E(aX \\pm bY) = aE(X) \\pm bE(Y),\\quad \\text{Var}(aX \\pm bY) = a^2\\text{Var}(X) + b^2\\text{Var}(Y)$' },
            { id: 'ai-4-7', label: '4.16 Unbiased estimate of population variance', note: 'HL', formula: '$s_{n-1}^2 = \\frac{n}{n-1}s_n^2$' }
          ]
        },
        {
          id: 'ai-t5',
          title: 'Topic 5 · Calculus',
          items: [
            { id: 'ai-5-1', label: '5.3 & 5.5 Power rule derivative & integral', formula: '$\\frac{d}{dx}(x^n) = nx^{n-1},\\quad \\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C\\;(n\\neq -1)$' },
            { id: 'ai-5-2', label: '5.8 Trapezoidal rule', formula: '$\\int_a^b y\\,dx \\approx \\frac{1}{2}h\\left((y_0+y_n) + 2(y_1+\\dots+y_{n-1})\\right),\\quad h = \\frac{b-a}{n}$' },
            { id: 'ai-5-3', label: '5.11 Kinematics', note: 'HL', formula: '$v = \\frac{ds}{dt},\\quad a = \\frac{dv}{dt} = \\frac{d^2s}{dt^2} = v\\frac{dv}{ds}$' },
            { id: 'ai-5-4', label: '5.16 Euler\'s method (coupled ODEs)', note: 'HL', formula: '$x_{n+1} = x_n + h f(x_n, y_n, t_n),\\quad y_{n+1} = y_n + h g(x_n, y_n, t_n)$' }
          ]
        }
      ]
    },

    'computer-science': {
      title: 'IB Computer Science Exam Reference',
      subtitle: 'Approved Pseudocode Notation, Data Structures, Complexity & Logic',
      sections: [
        {
          id: 'cs-pseudo',
          title: 'Approved Pseudocode Notation',
          items: [
            { id: 'cs-p-1', label: 'Assignment & arithmetic', formula: '`X = 5`, `div` (integer division), `mod` (remainder)' },
            { id: 'cs-p-2', label: 'Relational & Boolean operators', formula: '`=`, `!=`, `<`, `<=`, `>`, `>=`, `AND`, `OR`, `NOT`' },
            { id: 'cs-p-3', label: 'Selection (if / else)', formula: '`if CONDITION then ... else if ... else ... end if`' },
            { id: 'cs-p-4', label: 'While loop', formula: '`loop while CONDITION ... end loop`' },
            { id: 'cs-p-5', label: 'Counted for loop', formula: '`loop C from A to B ... end loop`' },
            { id: 'cs-p-6', label: 'Arrays (0-indexed)', formula: '`ARR[I]`, `ARR.length` (or given size `N`)' }
          ]
        },
        {
          id: 'cs-adt',
          title: 'Collections, Stacks & Queues (ADT Methods)',
          items: [
            { id: 'cs-a-1', label: 'Collection methods', formula: '`.addItem(X)`, `.getNext()`, `.resetNext()`, `.hasNext()`, `.isEmpty()`' },
            { id: 'cs-a-2', label: 'Stack methods (LIFO)', formula: '`.push(X)`, `.pop()`, `.isEmpty()`' },
            { id: 'cs-a-3', label: 'Queue methods (FIFO)', formula: '`.enqueue(X)`, `.dequeue()`, `.isEmpty()`' }
          ]
        },
        {
          id: 'cs-algo',
          title: 'Standard Algorithms & Time Complexity',
          items: [
            { id: 'cs-al-1', label: 'Linear search', formula: 'Unsorted array · Worst/Avg $O(n)$, Best $O(1)$' },
            { id: 'cs-al-2', label: 'Binary search', formula: 'Sorted array · Worst/Avg $O(\\log n)$, Best $O(1)$' },
            { id: 'cs-al-3', label: 'Bubble sort & Selection sort', formula: 'In-place comparison · Worst/Avg $O(n^2)$' },
            { id: 'cs-al-4', label: 'Merge sort', note: 'HL', formula: 'Divide & conquer · All cases $O(n \\log n)$, Space $O(n)$' }
          ]
        },
        {
          id: 'cs-logic',
          title: 'Logic Gates, Boolean Algebra & Number Systems',
          items: [
            { id: 'cs-l-1', label: 'De Morgan\'s laws', formula: '$\\overline{A \\cdot B} = \\bar{A} + \\bar{B},\\quad \\overline{A + B} = \\bar{A} \\cdot \\bar{B}$' },
            { id: 'cs-l-2', label: 'Boolean identities', formula: '$A + \\bar{A} = 1,\\quad A \\cdot \\bar{A} = 0,\\quad A + AB = A,\\quad A(B+C) = AB + AC$' },
            { id: 'cs-l-3', label: 'XOR gate expression', formula: '$A \\oplus B = A\\bar{B} + \\bar{A}B$' },
            { id: 'cs-l-4', label: 'Two\'s complement range (n bits)', formula: '$-2^{n-1}$ to $2^{n-1} - 1$' }
          ]
        },
        {
          id: 'cs-sql',
          title: 'SQL Quick Reference',
          items: [
            { id: 'cs-q-1', label: 'Query structure', formula: '`SELECT col FROM table WHERE cond ORDER BY col ASC|DESC`' },
            { id: 'cs-q-2', label: 'Joins & aggregation', formula: '`INNER JOIN t2 ON t1.id = t2.id`, `GROUP BY`, `COUNT()`, `SUM()`, `AVG()`' }
          ]
        }
      ]
    }
  };
})(window);
