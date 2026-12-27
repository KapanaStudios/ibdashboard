/**
 * Official IB Data Booklets & Formula References
 * - Chemistry: First assessment 2025, Version 1.1 (Sections 1–23, strictly official PDF content)
 * - Physics: First assessment 2025, Version 1.1 (with B.1 thermal conduction corrected to -kA)
 * - Math AA HL: First examinations 2021 (Prior learning + Topics 1–5 SL & HL)
 */
(function (global) {
  global.IB_DATA_BOOKLETS = {
  "chemistry": {
    "title": "IB Chemistry Data Booklet",
    "subtitle": "First assessment 2025 · Version 1.1",
    "sections": [
      {
        "id": "chem-s1",
        "title": "1. Some relevant equations",
        "defaultOpen": true,
        "items": [
          {
            "id": "chem-1-1",
            "label": "Wave speed",
            "formula": "$c = f\\lambda$"
          },
          {
            "id": "chem-1-2",
            "label": "Photon energy",
            "formula": "$E = hf$"
          },
          {
            "id": "chem-1-3",
            "label": "Amount of substance (mass)",
            "formula": "$n = \\frac{m}{M}$"
          },
          {
            "id": "chem-1-4",
            "label": "Amount of substance (solution)",
            "formula": "$n = CV$"
          },
          {
            "id": "chem-1-5",
            "label": "Ideal gas equation",
            "formula": "$PV = nRT$"
          },
          {
            "id": "chem-1-6",
            "label": "Combined gas law",
            "formula": "$\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$"
          },
          {
            "id": "chem-1-7",
            "label": "Calorimetry",
            "formula": "$Q = mc\\Delta T$"
          },
          {
            "id": "chem-1-8",
            "label": "Percentage atom economy",
            "formula": "$\\%\\text{ atom economy} = \\frac{\\text{molar mass of desired product}}{\\text{molar mass of all reactants}} \\times 100$"
          },
          {
            "id": "chem-1-9",
            "label": "Enthalpy change from formation",
            "formula": "$\\Delta H^\\ominus = \\sum(\\Delta H_f^\\ominus\\text{ products}) - \\sum(\\Delta H_f^\\ominus\\text{ reactants})$"
          },
          {
            "id": "chem-1-10",
            "label": "Enthalpy change from combustion",
            "formula": "$\\Delta H^\\ominus = \\sum(\\Delta H_c^\\ominus\\text{ reactants}) - \\sum(\\Delta H_c^\\ominus\\text{ products})$"
          },
          {
            "id": "chem-1-11",
            "label": "Gibbs energy change",
            "formula": "$\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$"
          },
          {
            "id": "chem-1-12",
            "label": "Gibbs energy and reaction quotient",
            "formula": "$\\Delta G = \\Delta G^\\ominus + RT\\ln Q$"
          },
          {
            "id": "chem-1-13",
            "label": "Gibbs energy and equilibrium constant",
            "formula": "$\\Delta G^\\ominus = -RT\\ln K$"
          },
          {
            "id": "chem-1-14",
            "label": "Gibbs energy and cell potential",
            "formula": "$\\Delta G^\\ominus = -nFE^\\ominus$"
          },
          {
            "id": "chem-1-15",
            "label": "Arrhenius equation",
            "formula": "$k = A e^{\\frac{-E_a}{RT}}$"
          },
          {
            "id": "chem-1-16",
            "label": "Arrhenius equation (logarithmic)",
            "formula": "$\\ln k = \\frac{-E_a}{RT} + \\ln A$"
          },
          {
            "id": "chem-1-17",
            "label": "pH",
            "formula": "$\\text{pH} = -\\log_{10}[\\text{H}_3\\text{O}^+]$ or $\\text{pH} = -\\log_{10}[\\text{H}^+]$"
          },
          {
            "id": "chem-1-18",
            "label": "Ionic product of water",
            "formula": "$K_w = [\\text{H}^+][\\text{OH}^-]$"
          },
          {
            "id": "chem-1-19",
            "label": "pOH",
            "formula": "$\\text{pOH} = -\\log_{10}[\\text{OH}^-]$"
          }
        ]
      },
      {
        "id": "chem-s2",
        "title": "2. Physical constants",
        "defaultOpen": true,
        "items": [
          {
            "id": "chem-2-1",
            "label": "Elementary charge",
            "formula": "$e = 1.602177 \\times 10^{-19}\\text{ C}$"
          },
          {
            "id": "chem-2-2",
            "label": "Electron rest mass",
            "formula": "$m_e = 9.109384 \\times 10^{-31}\\text{ kg}$"
          },
          {
            "id": "chem-2-3",
            "label": "Proton rest mass",
            "formula": "$m_p = 1.672622 \\times 10^{-27}\\text{ kg}$"
          },
          {
            "id": "chem-2-4",
            "label": "Neutron rest mass",
            "formula": "$m_n = 1.674927 \\times 10^{-27}\\text{ kg}$"
          },
          {
            "id": "chem-2-5",
            "label": "Speed of light in vacuum",
            "formula": "$c = 3.00 \\times 10^8\\text{ m s}^{-1}$"
          },
          {
            "id": "chem-2-6",
            "label": "Planck constant",
            "formula": "$h = 6.63 \\times 10^{-34}\\text{ J s}$"
          },
          {
            "id": "chem-2-7",
            "label": "Avogadro constant",
            "formula": "$N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$"
          },
          {
            "id": "chem-2-8",
            "label": "Gas constant",
            "formula": "$R = 8.31\\text{ J K}^{-1}\\text{ mol}^{-1}$"
          },
          {
            "id": "chem-2-9",
            "label": "Molar volume of an ideal gas at STP",
            "formula": "$V_m = 2.27 \\times 10^{-2}\\text{ m}^3\\text{ mol}^{-1} = 22.7\\text{ dm}^3\\text{ mol}^{-1}$"
          },
          {
            "id": "chem-2-10",
            "label": "Specific heat capacity of water",
            "formula": "$c_w = 4.18\\text{ kJ kg}^{-1}\\text{ K}^{-1} = 4.18\\text{ J g}^{-1}\\text{ K}^{-1}$"
          },
          {
            "id": "chem-2-11",
            "label": "Ionic product constant for water at 298.15 K",
            "formula": "$K_w = 1.00 \\times 10^{-14}\\text{ mol}^2\\text{ dm}^{-6}$"
          },
          {
            "id": "chem-2-12",
            "label": "Faraday constant",
            "formula": "$F = 9.65 \\times 10^4\\text{ C mol}^{-1}$"
          }
        ]
      },
      {
        "id": "chem-s3",
        "title": "3. Metric (SI) multipliers",
        "display": "table",
        "columns": [
          "Prefix",
          "Abbr.",
          "Value"
        ],
        "items": [
          {
            "id": "chem-3-1",
            "label": "SI prefix peta (P)",
            "formula": "peta (P) = $10^{15}$",
            "cells": [
              "peta",
              "P",
              "$10^{15}$"
            ]
          },
          {
            "id": "chem-3-2",
            "label": "SI prefix tera (T)",
            "formula": "tera (T) = $10^{12}$",
            "cells": [
              "tera",
              "T",
              "$10^{12}$"
            ]
          },
          {
            "id": "chem-3-3",
            "label": "SI prefix giga (G)",
            "formula": "giga (G) = $10^9$",
            "cells": [
              "giga",
              "G",
              "$10^9$"
            ]
          },
          {
            "id": "chem-3-4",
            "label": "SI prefix mega (M)",
            "formula": "mega (M) = $10^6$",
            "cells": [
              "mega",
              "M",
              "$10^6$"
            ]
          },
          {
            "id": "chem-3-5",
            "label": "SI prefix kilo (k)",
            "formula": "kilo (k) = $10^3$",
            "cells": [
              "kilo",
              "k",
              "$10^3$"
            ]
          },
          {
            "id": "chem-3-6",
            "label": "SI prefix hecto (h)",
            "formula": "hecto (h) = $10^2$",
            "cells": [
              "hecto",
              "h",
              "$10^2$"
            ]
          },
          {
            "id": "chem-3-7",
            "label": "SI prefix deca (da)",
            "formula": "deca (da) = $10^1$",
            "cells": [
              "deca",
              "da",
              "$10^1$"
            ]
          },
          {
            "id": "chem-3-8",
            "label": "SI prefix deci (d)",
            "formula": "deci (d) = $10^{-1}$",
            "cells": [
              "deci",
              "d",
              "$10^{-1}$"
            ]
          },
          {
            "id": "chem-3-9",
            "label": "SI prefix centi (c)",
            "formula": "centi (c) = $10^{-2}$",
            "cells": [
              "centi",
              "c",
              "$10^{-2}$"
            ]
          },
          {
            "id": "chem-3-10",
            "label": "SI prefix milli (m)",
            "formula": "milli (m) = $10^{-3}$",
            "cells": [
              "milli",
              "m",
              "$10^{-3}$"
            ]
          },
          {
            "id": "chem-3-11",
            "label": "SI prefix micro (μ)",
            "formula": "micro (μ) = $10^{-6}$",
            "cells": [
              "micro",
              "μ",
              "$10^{-6}$"
            ]
          },
          {
            "id": "chem-3-12",
            "label": "SI prefix nano (n)",
            "formula": "nano (n) = $10^{-9}$",
            "cells": [
              "nano",
              "n",
              "$10^{-9}$"
            ]
          },
          {
            "id": "chem-3-13",
            "label": "SI prefix pico (p)",
            "formula": "pico (p) = $10^{-12}$",
            "cells": [
              "pico",
              "p",
              "$10^{-12}$"
            ]
          },
          {
            "id": "chem-3-14",
            "label": "SI prefix femto (f)",
            "formula": "femto (f) = $10^{-15}$",
            "cells": [
              "femto",
              "f",
              "$10^{-15}$"
            ]
          }
        ]
      },
      {
        "id": "chem-s4",
        "title": "4. Unit conversions and standard conditions",
        "items": [
          {
            "id": "chem-4-1",
            "label": "Temperature conversion",
            "formula": "$\\text{Temperature (K)} = \\text{temperature }(^\\circ\\text{C}) + 273.15$"
          },
          {
            "id": "chem-4-2",
            "label": "Volume conversion",
            "formula": "$1\\text{ dm}^3 = 1\\text{ litre} = 1 \\times 10^{-3}\\text{ m}^3 = 1 \\times 10^3\\text{ cm}^3$"
          },
          {
            "id": "chem-4-3",
            "label": "STP conditions",
            "formula": "$273.15\\text{ K}$ and $100\\text{ kPa}$"
          },
          {
            "id": "chem-4-4",
            "label": "SATP conditions",
            "formula": "$298.15\\text{ K}$ and $100\\text{ kPa}$"
          }
        ]
      },
      {
        "id": "chem-s5",
        "title": "5. The electromagnetic spectrum",
        "svg": "<svg class=\"booklet-svg\" viewBox=\"0 0 420 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electromagnetic spectrum\">\n  <defs>\n    <marker id=\"em-arrow\" viewBox=\"0 0 10 10\" refX=\"2\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\">\n      <path d=\"M 10 1 L 0 5 L 10 9 z\" fill=\"var(--text-muted)\"/>\n    </marker>\n    <linearGradient id=\"vis-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#7c3aed\"/>\n      <stop offset=\"20%\" stop-color=\"#3b82f6\"/>\n      <stop offset=\"45%\" stop-color=\"#10b981\"/>\n      <stop offset=\"68%\" stop-color=\"#eab308\"/>\n      <stop offset=\"84%\" stop-color=\"#f97316\"/>\n      <stop offset=\"100%\" stop-color=\"#ef4444\"/>\n    </linearGradient>\n  </defs>\n  <line x1=\"88\" y1=\"16\" x2=\"292\" y2=\"16\" stroke=\"var(--text-muted)\" stroke-width=\"1.3\" marker-start=\"url(#em-arrow)\"/>\n  <text x=\"190\" y=\"11\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-sans)\">increasing energy</text>\n  <g font-size=\"7.5\" fill=\"var(--text-subtle)\" font-family=\"var(--font-mono)\" text-anchor=\"middle\">\n    <text x=\"18\" y=\"34\">10⁻¹⁶</text><text x=\"48\" y=\"34\">10⁻¹⁴</text><text x=\"78\" y=\"34\">10⁻¹²</text>\n    <text x=\"108\" y=\"34\">10⁻¹⁰</text><text x=\"138\" y=\"34\">10⁻⁸</text><text x=\"168\" y=\"34\">10⁻⁶</text>\n    <text x=\"198\" y=\"34\">10⁻⁴</text><text x=\"228\" y=\"34\">10⁻²</text><text x=\"258\" y=\"34\">10⁰</text>\n    <text x=\"288\" y=\"34\">10²</text><text x=\"318\" y=\"34\">10⁴</text><text x=\"348\" y=\"34\">10⁶</text>\n    <text x=\"378\" y=\"34\">10⁸</text>\n  </g>\n  <text x=\"398\" y=\"34\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-sans)\">λ / m</text>\n  <rect x=\"18\" y=\"40\" width=\"360\" height=\"28\" fill=\"var(--surface)\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n  <g stroke=\"var(--border-strong)\" stroke-width=\"1\">\n    <line x1=\"93\" y1=\"40\" x2=\"93\" y2=\"68\"/>\n    <line x1=\"138\" y1=\"40\" x2=\"138\" y2=\"68\"/>\n    <line x1=\"158\" y1=\"40\" x2=\"158\" y2=\"68\"/>\n    <line x1=\"163\" y1=\"40\" x2=\"163\" y2=\"68\"/>\n    <line x1=\"213\" y1=\"40\" x2=\"213\" y2=\"68\"/>\n    <line x1=\"258\" y1=\"40\" x2=\"258\" y2=\"68\"/>\n  </g>\n  <rect x=\"158\" y=\"40.5\" width=\"5\" height=\"27\" fill=\"url(#vis-grad)\" opacity=\"0.85\"/>\n  <g font-size=\"8.5\" fill=\"var(--text)\" font-family=\"var(--font-sans)\" text-anchor=\"middle\">\n    <text x=\"55\" y=\"57\">γ-rays</text>\n    <text x=\"115\" y=\"57\">X-rays</text>\n    <text x=\"148\" y=\"57\">UV</text>\n    <text x=\"188\" y=\"57\">IR</text>\n    <text x=\"235\" y=\"57\">microwaves</text>\n    <text x=\"318\" y=\"57\">radio waves</text>\n  </g>\n  <line x1=\"158\" y1=\"68\" x2=\"112\" y2=\"94\" stroke=\"var(--border-strong)\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"163\" y1=\"68\" x2=\"226\" y2=\"94\" stroke=\"var(--border-strong)\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n  <rect x=\"112\" y=\"94\" width=\"114\" height=\"14\" rx=\"2\" fill=\"url(#vis-grad)\" opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n  <text x=\"169\" y=\"104.5\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"4\" fill=\"var(--text)\" font-family=\"var(--font-sans)\">V I B G Y O R</text>\n  <text x=\"112\" y=\"121\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-mono)\">400</text>\n  <text x=\"169\" y=\"125\" text-anchor=\"middle\" font-size=\"8\" fill=\"var(--text-subtle)\" font-family=\"var(--font-sans)\">wavelength / nm</text>\n  <text x=\"226\" y=\"121\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-mono)\">700</text>\n</svg>",
        "items": [
          {
            "id": "chem-5-1",
            "label": "EM spectrum (increasing λ, decreasing energy)",
            "formula": "$\\gamma\\text{-rays} < \\text{X-rays} < \\text{UV} < \\text{Visible (400–700 nm, VIBGYOR)} < \\text{IR} < \\text{microwaves} < \\text{radio waves}$"
          }
        ]
      },
      {
        "id": "chem-s6",
        "title": "6. Names of the elements",
        "display": "table",
        "columns": [
          "Element",
          "Symbol",
          "Z"
        ],
        "items": [
          {
            "id": "chem-6-89",
            "label": "actinium (Ac)",
            "formula": "actinium · Ac · $Z = 89$, $A_r = (227)$",
            "cells": [
              "actinium",
              "Ac",
              "89"
            ]
          },
          {
            "id": "chem-6-13",
            "label": "aluminium (Al)",
            "formula": "aluminium · Al · $Z = 13$, $A_r = 26.98$",
            "cells": [
              "aluminium",
              "Al",
              "13"
            ]
          },
          {
            "id": "chem-6-95",
            "label": "americium (Am)",
            "formula": "americium · Am · $Z = 95$, $A_r = (243)$",
            "cells": [
              "americium",
              "Am",
              "95"
            ]
          },
          {
            "id": "chem-6-51",
            "label": "antimony (Sb)",
            "formula": "antimony · Sb · $Z = 51$, $A_r = 121.76$",
            "cells": [
              "antimony",
              "Sb",
              "51"
            ]
          },
          {
            "id": "chem-6-18",
            "label": "argon (Ar)",
            "formula": "argon · Ar · $Z = 18$, $A_r = 39.95$",
            "cells": [
              "argon",
              "Ar",
              "18"
            ]
          },
          {
            "id": "chem-6-33",
            "label": "arsenic (As)",
            "formula": "arsenic · As · $Z = 33$, $A_r = 74.92$",
            "cells": [
              "arsenic",
              "As",
              "33"
            ]
          },
          {
            "id": "chem-6-85",
            "label": "astatine (At)",
            "formula": "astatine · At · $Z = 85$, $A_r = (210)$",
            "cells": [
              "astatine",
              "At",
              "85"
            ]
          },
          {
            "id": "chem-6-56",
            "label": "barium (Ba)",
            "formula": "barium · Ba · $Z = 56$, $A_r = 137.33$",
            "cells": [
              "barium",
              "Ba",
              "56"
            ]
          },
          {
            "id": "chem-6-97",
            "label": "berkelium (Bk)",
            "formula": "berkelium · Bk · $Z = 97$, $A_r = (247)$",
            "cells": [
              "berkelium",
              "Bk",
              "97"
            ]
          },
          {
            "id": "chem-6-4",
            "label": "beryllium (Be)",
            "formula": "beryllium · Be · $Z = 4$, $A_r = 9.01$",
            "cells": [
              "beryllium",
              "Be",
              "4"
            ]
          },
          {
            "id": "chem-6-83",
            "label": "bismuth (Bi)",
            "formula": "bismuth · Bi · $Z = 83$, $A_r = 208.98$",
            "cells": [
              "bismuth",
              "Bi",
              "83"
            ]
          },
          {
            "id": "chem-6-107",
            "label": "bohrium (Bh)",
            "formula": "bohrium · Bh · $Z = 107$, $A_r = (270)$",
            "cells": [
              "bohrium",
              "Bh",
              "107"
            ]
          },
          {
            "id": "chem-6-5",
            "label": "boron (B)",
            "formula": "boron · B · $Z = 5$, $A_r = 10.81$",
            "cells": [
              "boron",
              "B",
              "5"
            ]
          },
          {
            "id": "chem-6-35",
            "label": "bromine (Br)",
            "formula": "bromine · Br · $Z = 35$, $A_r = 79.90$",
            "cells": [
              "bromine",
              "Br",
              "35"
            ]
          },
          {
            "id": "chem-6-48",
            "label": "cadmium (Cd)",
            "formula": "cadmium · Cd · $Z = 48$, $A_r = 112.41$",
            "cells": [
              "cadmium",
              "Cd",
              "48"
            ]
          },
          {
            "id": "chem-6-55",
            "label": "caesium (Cs)",
            "formula": "caesium · Cs · $Z = 55$, $A_r = 132.91$",
            "cells": [
              "caesium",
              "Cs",
              "55"
            ]
          },
          {
            "id": "chem-6-20",
            "label": "calcium (Ca)",
            "formula": "calcium · Ca · $Z = 20$, $A_r = 40.08$",
            "cells": [
              "calcium",
              "Ca",
              "20"
            ]
          },
          {
            "id": "chem-6-98",
            "label": "californium (Cf)",
            "formula": "californium · Cf · $Z = 98$, $A_r = (251)$",
            "cells": [
              "californium",
              "Cf",
              "98"
            ]
          },
          {
            "id": "chem-6-6",
            "label": "carbon (C)",
            "formula": "carbon · C · $Z = 6$, $A_r = 12.01$",
            "cells": [
              "carbon",
              "C",
              "6"
            ]
          },
          {
            "id": "chem-6-58",
            "label": "cerium (Ce)",
            "formula": "cerium · Ce · $Z = 58$, $A_r = 140.12$",
            "cells": [
              "cerium",
              "Ce",
              "58"
            ]
          },
          {
            "id": "chem-6-17",
            "label": "chlorine (Cl)",
            "formula": "chlorine · Cl · $Z = 17$, $A_r = 35.45$",
            "cells": [
              "chlorine",
              "Cl",
              "17"
            ]
          },
          {
            "id": "chem-6-24",
            "label": "chromium (Cr)",
            "formula": "chromium · Cr · $Z = 24$, $A_r = 52.00$",
            "cells": [
              "chromium",
              "Cr",
              "24"
            ]
          },
          {
            "id": "chem-6-27",
            "label": "cobalt (Co)",
            "formula": "cobalt · Co · $Z = 27$, $A_r = 58.93$",
            "cells": [
              "cobalt",
              "Co",
              "27"
            ]
          },
          {
            "id": "chem-6-112",
            "label": "copernicium (Cn)",
            "formula": "copernicium · Cn · $Z = 112$, $A_r = (285)$",
            "cells": [
              "copernicium",
              "Cn",
              "112"
            ]
          },
          {
            "id": "chem-6-29",
            "label": "copper (Cu)",
            "formula": "copper · Cu · $Z = 29$, $A_r = 63.55$",
            "cells": [
              "copper",
              "Cu",
              "29"
            ]
          },
          {
            "id": "chem-6-96",
            "label": "curium (Cm)",
            "formula": "curium · Cm · $Z = 96$, $A_r = (247)$",
            "cells": [
              "curium",
              "Cm",
              "96"
            ]
          },
          {
            "id": "chem-6-110",
            "label": "darmstadtium (Ds)",
            "formula": "darmstadtium · Ds · $Z = 110$, $A_r = (281)$",
            "cells": [
              "darmstadtium",
              "Ds",
              "110"
            ]
          },
          {
            "id": "chem-6-105",
            "label": "dubnium (Db)",
            "formula": "dubnium · Db · $Z = 105$, $A_r = (268)$",
            "cells": [
              "dubnium",
              "Db",
              "105"
            ]
          },
          {
            "id": "chem-6-66",
            "label": "dysprosium (Dy)",
            "formula": "dysprosium · Dy · $Z = 66$, $A_r = 162.50$",
            "cells": [
              "dysprosium",
              "Dy",
              "66"
            ]
          },
          {
            "id": "chem-6-99",
            "label": "einsteinium (Es)",
            "formula": "einsteinium · Es · $Z = 99$, $A_r = (252)$",
            "cells": [
              "einsteinium",
              "Es",
              "99"
            ]
          },
          {
            "id": "chem-6-68",
            "label": "erbium (Er)",
            "formula": "erbium · Er · $Z = 68$, $A_r = 167.26$",
            "cells": [
              "erbium",
              "Er",
              "68"
            ]
          },
          {
            "id": "chem-6-63",
            "label": "europium (Eu)",
            "formula": "europium · Eu · $Z = 63$, $A_r = 151.96$",
            "cells": [
              "europium",
              "Eu",
              "63"
            ]
          },
          {
            "id": "chem-6-100",
            "label": "fermium (Fm)",
            "formula": "fermium · Fm · $Z = 100$, $A_r = (257)$",
            "cells": [
              "fermium",
              "Fm",
              "100"
            ]
          },
          {
            "id": "chem-6-114",
            "label": "flerovium (Fl)",
            "formula": "flerovium · Fl · $Z = 114$, $A_r = (289)$",
            "cells": [
              "flerovium",
              "Fl",
              "114"
            ]
          },
          {
            "id": "chem-6-9",
            "label": "fluorine (F)",
            "formula": "fluorine · F · $Z = 9$, $A_r = 19.00$",
            "cells": [
              "fluorine",
              "F",
              "9"
            ]
          },
          {
            "id": "chem-6-87",
            "label": "francium (Fr)",
            "formula": "francium · Fr · $Z = 87$, $A_r = (223)$",
            "cells": [
              "francium",
              "Fr",
              "87"
            ]
          },
          {
            "id": "chem-6-64",
            "label": "gadolinium (Gd)",
            "formula": "gadolinium · Gd · $Z = 64$, $A_r = 157.25$",
            "cells": [
              "gadolinium",
              "Gd",
              "64"
            ]
          },
          {
            "id": "chem-6-31",
            "label": "gallium (Ga)",
            "formula": "gallium · Ga · $Z = 31$, $A_r = 69.72$",
            "cells": [
              "gallium",
              "Ga",
              "31"
            ]
          },
          {
            "id": "chem-6-32",
            "label": "germanium (Ge)",
            "formula": "germanium · Ge · $Z = 32$, $A_r = 72.63$",
            "cells": [
              "germanium",
              "Ge",
              "32"
            ]
          },
          {
            "id": "chem-6-79",
            "label": "gold (Au)",
            "formula": "gold · Au · $Z = 79$, $A_r = 196.97$",
            "cells": [
              "gold",
              "Au",
              "79"
            ]
          },
          {
            "id": "chem-6-72",
            "label": "hafnium (Hf)",
            "formula": "hafnium · Hf · $Z = 72$, $A_r = 178.49$",
            "cells": [
              "hafnium",
              "Hf",
              "72"
            ]
          },
          {
            "id": "chem-6-108",
            "label": "hassium (Hs)",
            "formula": "hassium · Hs · $Z = 108$, $A_r = (269)$",
            "cells": [
              "hassium",
              "Hs",
              "108"
            ]
          },
          {
            "id": "chem-6-2",
            "label": "helium (He)",
            "formula": "helium · He · $Z = 2$, $A_r = 4.00$",
            "cells": [
              "helium",
              "He",
              "2"
            ]
          },
          {
            "id": "chem-6-67",
            "label": "holmium (Ho)",
            "formula": "holmium · Ho · $Z = 67$, $A_r = 164.93$",
            "cells": [
              "holmium",
              "Ho",
              "67"
            ]
          },
          {
            "id": "chem-6-1",
            "label": "hydrogen (H)",
            "formula": "hydrogen · H · $Z = 1$, $A_r = 1.01$",
            "cells": [
              "hydrogen",
              "H",
              "1"
            ]
          },
          {
            "id": "chem-6-49",
            "label": "indium (In)",
            "formula": "indium · In · $Z = 49$, $A_r = 114.82$",
            "cells": [
              "indium",
              "In",
              "49"
            ]
          },
          {
            "id": "chem-6-53",
            "label": "iodine (I)",
            "formula": "iodine · I · $Z = 53$, $A_r = 126.90$",
            "cells": [
              "iodine",
              "I",
              "53"
            ]
          },
          {
            "id": "chem-6-77",
            "label": "iridium (Ir)",
            "formula": "iridium · Ir · $Z = 77$, $A_r = 192.22$",
            "cells": [
              "iridium",
              "Ir",
              "77"
            ]
          },
          {
            "id": "chem-6-26",
            "label": "iron (Fe)",
            "formula": "iron · Fe · $Z = 26$, $A_r = 55.85$",
            "cells": [
              "iron",
              "Fe",
              "26"
            ]
          },
          {
            "id": "chem-6-36",
            "label": "krypton (Kr)",
            "formula": "krypton · Kr · $Z = 36$, $A_r = 83.80$",
            "cells": [
              "krypton",
              "Kr",
              "36"
            ]
          },
          {
            "id": "chem-6-57",
            "label": "lanthanum (La)",
            "formula": "lanthanum · La · $Z = 57$, $A_r = 138.91$",
            "cells": [
              "lanthanum",
              "La",
              "57"
            ]
          },
          {
            "id": "chem-6-103",
            "label": "lawrencium (Lr)",
            "formula": "lawrencium · Lr · $Z = 103$, $A_r = (262)$",
            "cells": [
              "lawrencium",
              "Lr",
              "103"
            ]
          },
          {
            "id": "chem-6-82",
            "label": "lead (Pb)",
            "formula": "lead · Pb · $Z = 82$, $A_r = 207.20$",
            "cells": [
              "lead",
              "Pb",
              "82"
            ]
          },
          {
            "id": "chem-6-3",
            "label": "lithium (Li)",
            "formula": "lithium · Li · $Z = 3$, $A_r = 6.94$",
            "cells": [
              "lithium",
              "Li",
              "3"
            ]
          },
          {
            "id": "chem-6-116",
            "label": "livermorium (Lv)",
            "formula": "livermorium · Lv · $Z = 116$, $A_r = (293)$",
            "cells": [
              "livermorium",
              "Lv",
              "116"
            ]
          },
          {
            "id": "chem-6-71",
            "label": "lutetium (Lu)",
            "formula": "lutetium · Lu · $Z = 71$, $A_r = 174.97$",
            "cells": [
              "lutetium",
              "Lu",
              "71"
            ]
          },
          {
            "id": "chem-6-12",
            "label": "magnesium (Mg)",
            "formula": "magnesium · Mg · $Z = 12$, $A_r = 24.31$",
            "cells": [
              "magnesium",
              "Mg",
              "12"
            ]
          },
          {
            "id": "chem-6-25",
            "label": "manganese (Mn)",
            "formula": "manganese · Mn · $Z = 25$, $A_r = 54.94$",
            "cells": [
              "manganese",
              "Mn",
              "25"
            ]
          },
          {
            "id": "chem-6-109",
            "label": "meitnerium (Mt)",
            "formula": "meitnerium · Mt · $Z = 109$, $A_r = (278)$",
            "cells": [
              "meitnerium",
              "Mt",
              "109"
            ]
          },
          {
            "id": "chem-6-101",
            "label": "mendelevium (Md)",
            "formula": "mendelevium · Md · $Z = 101$, $A_r = (258)$",
            "cells": [
              "mendelevium",
              "Md",
              "101"
            ]
          },
          {
            "id": "chem-6-80",
            "label": "mercury (Hg)",
            "formula": "mercury · Hg · $Z = 80$, $A_r = 200.59$",
            "cells": [
              "mercury",
              "Hg",
              "80"
            ]
          },
          {
            "id": "chem-6-42",
            "label": "molybdenum (Mo)",
            "formula": "molybdenum · Mo · $Z = 42$, $A_r = 95.96$",
            "cells": [
              "molybdenum",
              "Mo",
              "42"
            ]
          },
          {
            "id": "chem-6-115",
            "label": "moscovium (Mc)",
            "formula": "moscovium · Mc · $Z = 115$, $A_r = (288)$",
            "cells": [
              "moscovium",
              "Mc",
              "115"
            ]
          },
          {
            "id": "chem-6-60",
            "label": "neodymium (Nd)",
            "formula": "neodymium · Nd · $Z = 60$, $A_r = 144.24$",
            "cells": [
              "neodymium",
              "Nd",
              "60"
            ]
          },
          {
            "id": "chem-6-10",
            "label": "neon (Ne)",
            "formula": "neon · Ne · $Z = 10$, $A_r = 20.18$",
            "cells": [
              "neon",
              "Ne",
              "10"
            ]
          },
          {
            "id": "chem-6-93",
            "label": "neptunium (Np)",
            "formula": "neptunium · Np · $Z = 93$, $A_r = (237)$",
            "cells": [
              "neptunium",
              "Np",
              "93"
            ]
          },
          {
            "id": "chem-6-28",
            "label": "nickel (Ni)",
            "formula": "nickel · Ni · $Z = 28$, $A_r = 58.69$",
            "cells": [
              "nickel",
              "Ni",
              "28"
            ]
          },
          {
            "id": "chem-6-113",
            "label": "nihonium (Nh)",
            "formula": "nihonium · Nh · $Z = 113$, $A_r = (286)$",
            "cells": [
              "nihonium",
              "Nh",
              "113"
            ]
          },
          {
            "id": "chem-6-41",
            "label": "niobium (Nb)",
            "formula": "niobium · Nb · $Z = 41$, $A_r = 92.91$",
            "cells": [
              "niobium",
              "Nb",
              "41"
            ]
          },
          {
            "id": "chem-6-7",
            "label": "nitrogen (N)",
            "formula": "nitrogen · N · $Z = 7$, $A_r = 14.01$",
            "cells": [
              "nitrogen",
              "N",
              "7"
            ]
          },
          {
            "id": "chem-6-102",
            "label": "nobelium (No)",
            "formula": "nobelium · No · $Z = 102$, $A_r = (259)$",
            "cells": [
              "nobelium",
              "No",
              "102"
            ]
          },
          {
            "id": "chem-6-118",
            "label": "oganesson (Og)",
            "formula": "oganesson · Og · $Z = 118$, $A_r = (294)$",
            "cells": [
              "oganesson",
              "Og",
              "118"
            ]
          },
          {
            "id": "chem-6-76",
            "label": "osmium (Os)",
            "formula": "osmium · Os · $Z = 76$, $A_r = 190.23$",
            "cells": [
              "osmium",
              "Os",
              "76"
            ]
          },
          {
            "id": "chem-6-8",
            "label": "oxygen (O)",
            "formula": "oxygen · O · $Z = 8$, $A_r = 16.00$",
            "cells": [
              "oxygen",
              "O",
              "8"
            ]
          },
          {
            "id": "chem-6-46",
            "label": "palladium (Pd)",
            "formula": "palladium · Pd · $Z = 46$, $A_r = 106.42$",
            "cells": [
              "palladium",
              "Pd",
              "46"
            ]
          },
          {
            "id": "chem-6-15",
            "label": "phosphorus (P)",
            "formula": "phosphorus · P · $Z = 15$, $A_r = 30.97$",
            "cells": [
              "phosphorus",
              "P",
              "15"
            ]
          },
          {
            "id": "chem-6-78",
            "label": "platinum (Pt)",
            "formula": "platinum · Pt · $Z = 78$, $A_r = 195.08$",
            "cells": [
              "platinum",
              "Pt",
              "78"
            ]
          },
          {
            "id": "chem-6-94",
            "label": "plutonium (Pu)",
            "formula": "plutonium · Pu · $Z = 94$, $A_r = (244)$",
            "cells": [
              "plutonium",
              "Pu",
              "94"
            ]
          },
          {
            "id": "chem-6-84",
            "label": "polonium (Po)",
            "formula": "polonium · Po · $Z = 84$, $A_r = (209)$",
            "cells": [
              "polonium",
              "Po",
              "84"
            ]
          },
          {
            "id": "chem-6-19",
            "label": "potassium (K)",
            "formula": "potassium · K · $Z = 19$, $A_r = 39.10$",
            "cells": [
              "potassium",
              "K",
              "19"
            ]
          },
          {
            "id": "chem-6-59",
            "label": "praseodymium (Pr)",
            "formula": "praseodymium · Pr · $Z = 59$, $A_r = 140.91$",
            "cells": [
              "praseodymium",
              "Pr",
              "59"
            ]
          },
          {
            "id": "chem-6-61",
            "label": "promethium (Pm)",
            "formula": "promethium · Pm · $Z = 61$, $A_r = (145)$",
            "cells": [
              "promethium",
              "Pm",
              "61"
            ]
          },
          {
            "id": "chem-6-91",
            "label": "protactinium (Pa)",
            "formula": "protactinium · Pa · $Z = 91$, $A_r = 231.04$",
            "cells": [
              "protactinium",
              "Pa",
              "91"
            ]
          },
          {
            "id": "chem-6-88",
            "label": "radium (Ra)",
            "formula": "radium · Ra · $Z = 88$, $A_r = (226)$",
            "cells": [
              "radium",
              "Ra",
              "88"
            ]
          },
          {
            "id": "chem-6-86",
            "label": "radon (Rn)",
            "formula": "radon · Rn · $Z = 86$, $A_r = (222)$",
            "cells": [
              "radon",
              "Rn",
              "86"
            ]
          },
          {
            "id": "chem-6-75",
            "label": "rhenium (Re)",
            "formula": "rhenium · Re · $Z = 75$, $A_r = 186.21$",
            "cells": [
              "rhenium",
              "Re",
              "75"
            ]
          },
          {
            "id": "chem-6-45",
            "label": "rhodium (Rh)",
            "formula": "rhodium · Rh · $Z = 45$, $A_r = 102.91$",
            "cells": [
              "rhodium",
              "Rh",
              "45"
            ]
          },
          {
            "id": "chem-6-111",
            "label": "roentgenium (Rg)",
            "formula": "roentgenium · Rg · $Z = 111$, $A_r = (281)$",
            "cells": [
              "roentgenium",
              "Rg",
              "111"
            ]
          },
          {
            "id": "chem-6-37",
            "label": "rubidium (Rb)",
            "formula": "rubidium · Rb · $Z = 37$, $A_r = 85.47$",
            "cells": [
              "rubidium",
              "Rb",
              "37"
            ]
          },
          {
            "id": "chem-6-44",
            "label": "ruthenium (Ru)",
            "formula": "ruthenium · Ru · $Z = 44$, $A_r = 101.07$",
            "cells": [
              "ruthenium",
              "Ru",
              "44"
            ]
          },
          {
            "id": "chem-6-104",
            "label": "rutherfordium (Rf)",
            "formula": "rutherfordium · Rf · $Z = 104$, $A_r = (267)$",
            "cells": [
              "rutherfordium",
              "Rf",
              "104"
            ]
          },
          {
            "id": "chem-6-62",
            "label": "samarium (Sm)",
            "formula": "samarium · Sm · $Z = 62$, $A_r = 150.36$",
            "cells": [
              "samarium",
              "Sm",
              "62"
            ]
          },
          {
            "id": "chem-6-21",
            "label": "scandium (Sc)",
            "formula": "scandium · Sc · $Z = 21$, $A_r = 44.96$",
            "cells": [
              "scandium",
              "Sc",
              "21"
            ]
          },
          {
            "id": "chem-6-106",
            "label": "seaborgium (Sg)",
            "formula": "seaborgium · Sg · $Z = 106$, $A_r = (269)$",
            "cells": [
              "seaborgium",
              "Sg",
              "106"
            ]
          },
          {
            "id": "chem-6-34",
            "label": "selenium (Se)",
            "formula": "selenium · Se · $Z = 34$, $A_r = 78.96$",
            "cells": [
              "selenium",
              "Se",
              "34"
            ]
          },
          {
            "id": "chem-6-14",
            "label": "silicon (Si)",
            "formula": "silicon · Si · $Z = 14$, $A_r = 28.09$",
            "cells": [
              "silicon",
              "Si",
              "14"
            ]
          },
          {
            "id": "chem-6-47",
            "label": "silver (Ag)",
            "formula": "silver · Ag · $Z = 47$, $A_r = 107.87$",
            "cells": [
              "silver",
              "Ag",
              "47"
            ]
          },
          {
            "id": "chem-6-11",
            "label": "sodium (Na)",
            "formula": "sodium · Na · $Z = 11$, $A_r = 22.99$",
            "cells": [
              "sodium",
              "Na",
              "11"
            ]
          },
          {
            "id": "chem-6-38",
            "label": "strontium (Sr)",
            "formula": "strontium · Sr · $Z = 38$, $A_r = 87.62$",
            "cells": [
              "strontium",
              "Sr",
              "38"
            ]
          },
          {
            "id": "chem-6-16",
            "label": "sulfur (S)",
            "formula": "sulfur · S · $Z = 16$, $A_r = 32.07$",
            "cells": [
              "sulfur",
              "S",
              "16"
            ]
          },
          {
            "id": "chem-6-73",
            "label": "tantalum (Ta)",
            "formula": "tantalum · Ta · $Z = 73$, $A_r = 180.95$",
            "cells": [
              "tantalum",
              "Ta",
              "73"
            ]
          },
          {
            "id": "chem-6-43",
            "label": "technetium (Tc)",
            "formula": "technetium · Tc · $Z = 43$, $A_r = (98)$",
            "cells": [
              "technetium",
              "Tc",
              "43"
            ]
          },
          {
            "id": "chem-6-52",
            "label": "tellurium (Te)",
            "formula": "tellurium · Te · $Z = 52$, $A_r = 127.60$",
            "cells": [
              "tellurium",
              "Te",
              "52"
            ]
          },
          {
            "id": "chem-6-117",
            "label": "tennessine (Ts)",
            "formula": "tennessine · Ts · $Z = 117$, $A_r = (294)$",
            "cells": [
              "tennessine",
              "Ts",
              "117"
            ]
          },
          {
            "id": "chem-6-65",
            "label": "terbium (Tb)",
            "formula": "terbium · Tb · $Z = 65$, $A_r = 158.93$",
            "cells": [
              "terbium",
              "Tb",
              "65"
            ]
          },
          {
            "id": "chem-6-81",
            "label": "thallium (Tl)",
            "formula": "thallium · Tl · $Z = 81$, $A_r = 204.38$",
            "cells": [
              "thallium",
              "Tl",
              "81"
            ]
          },
          {
            "id": "chem-6-90",
            "label": "thorium (Th)",
            "formula": "thorium · Th · $Z = 90$, $A_r = 232.04$",
            "cells": [
              "thorium",
              "Th",
              "90"
            ]
          },
          {
            "id": "chem-6-69",
            "label": "thulium (Tm)",
            "formula": "thulium · Tm · $Z = 69$, $A_r = 168.93$",
            "cells": [
              "thulium",
              "Tm",
              "69"
            ]
          },
          {
            "id": "chem-6-50",
            "label": "tin (Sn)",
            "formula": "tin · Sn · $Z = 50$, $A_r = 118.71$",
            "cells": [
              "tin",
              "Sn",
              "50"
            ]
          },
          {
            "id": "chem-6-22",
            "label": "titanium (Ti)",
            "formula": "titanium · Ti · $Z = 22$, $A_r = 47.87$",
            "cells": [
              "titanium",
              "Ti",
              "22"
            ]
          },
          {
            "id": "chem-6-74",
            "label": "tungsten (W)",
            "formula": "tungsten · W · $Z = 74$, $A_r = 183.84$",
            "cells": [
              "tungsten",
              "W",
              "74"
            ]
          },
          {
            "id": "chem-6-92",
            "label": "uranium (U)",
            "formula": "uranium · U · $Z = 92$, $A_r = 238.03$",
            "cells": [
              "uranium",
              "U",
              "92"
            ]
          },
          {
            "id": "chem-6-23",
            "label": "vanadium (V)",
            "formula": "vanadium · V · $Z = 23$, $A_r = 50.94$",
            "cells": [
              "vanadium",
              "V",
              "23"
            ]
          },
          {
            "id": "chem-6-54",
            "label": "xenon (Xe)",
            "formula": "xenon · Xe · $Z = 54$, $A_r = 131.29$",
            "cells": [
              "xenon",
              "Xe",
              "54"
            ]
          },
          {
            "id": "chem-6-70",
            "label": "ytterbium (Yb)",
            "formula": "ytterbium · Yb · $Z = 70$, $A_r = 173.05$",
            "cells": [
              "ytterbium",
              "Yb",
              "70"
            ]
          },
          {
            "id": "chem-6-39",
            "label": "yttrium (Y)",
            "formula": "yttrium · Y · $Z = 39$, $A_r = 88.91$",
            "cells": [
              "yttrium",
              "Y",
              "39"
            ]
          },
          {
            "id": "chem-6-30",
            "label": "zinc (Zn)",
            "formula": "zinc · Zn · $Z = 30$, $A_r = 65.38$",
            "cells": [
              "zinc",
              "Zn",
              "30"
            ]
          },
          {
            "id": "chem-6-40",
            "label": "zirconium (Zr)",
            "formula": "zirconium · Zr · $Z = 40$, $A_r = 91.22$",
            "cells": [
              "zirconium",
              "Zr",
              "40"
            ]
          }
        ]
      },
      {
        "id": "chem-s7",
        "title": "7. The periodic table",
        "display": "periodic-table",
        "elements": [
          {
            "z": 1,
            "sym": "H",
            "name": "hydrogen",
            "ar": "1.01",
            "g": 1,
            "p": 1,
            "id": "chem-7-1"
          },
          {
            "z": 2,
            "sym": "He",
            "name": "helium",
            "ar": "4.00",
            "g": 18,
            "p": 1,
            "id": "chem-7-2"
          },
          {
            "z": 3,
            "sym": "Li",
            "name": "lithium",
            "ar": "6.94",
            "g": 1,
            "p": 2,
            "id": "chem-7-3"
          },
          {
            "z": 4,
            "sym": "Be",
            "name": "beryllium",
            "ar": "9.01",
            "g": 2,
            "p": 2,
            "id": "chem-7-4"
          },
          {
            "z": 5,
            "sym": "B",
            "name": "boron",
            "ar": "10.81",
            "g": 13,
            "p": 2,
            "id": "chem-7-5"
          },
          {
            "z": 6,
            "sym": "C",
            "name": "carbon",
            "ar": "12.01",
            "g": 14,
            "p": 2,
            "id": "chem-7-6"
          },
          {
            "z": 7,
            "sym": "N",
            "name": "nitrogen",
            "ar": "14.01",
            "g": 15,
            "p": 2,
            "id": "chem-7-7"
          },
          {
            "z": 8,
            "sym": "O",
            "name": "oxygen",
            "ar": "16.00",
            "g": 16,
            "p": 2,
            "id": "chem-7-8"
          },
          {
            "z": 9,
            "sym": "F",
            "name": "fluorine",
            "ar": "19.00",
            "g": 17,
            "p": 2,
            "id": "chem-7-9"
          },
          {
            "z": 10,
            "sym": "Ne",
            "name": "neon",
            "ar": "20.18",
            "g": 18,
            "p": 2,
            "id": "chem-7-10"
          },
          {
            "z": 11,
            "sym": "Na",
            "name": "sodium",
            "ar": "22.99",
            "g": 1,
            "p": 3,
            "id": "chem-7-11"
          },
          {
            "z": 12,
            "sym": "Mg",
            "name": "magnesium",
            "ar": "24.31",
            "g": 2,
            "p": 3,
            "id": "chem-7-12"
          },
          {
            "z": 13,
            "sym": "Al",
            "name": "aluminium",
            "ar": "26.98",
            "g": 13,
            "p": 3,
            "id": "chem-7-13"
          },
          {
            "z": 14,
            "sym": "Si",
            "name": "silicon",
            "ar": "28.09",
            "g": 14,
            "p": 3,
            "id": "chem-7-14"
          },
          {
            "z": 15,
            "sym": "P",
            "name": "phosphorus",
            "ar": "30.97",
            "g": 15,
            "p": 3,
            "id": "chem-7-15"
          },
          {
            "z": 16,
            "sym": "S",
            "name": "sulfur",
            "ar": "32.07",
            "g": 16,
            "p": 3,
            "id": "chem-7-16"
          },
          {
            "z": 17,
            "sym": "Cl",
            "name": "chlorine",
            "ar": "35.45",
            "g": 17,
            "p": 3,
            "id": "chem-7-17"
          },
          {
            "z": 18,
            "sym": "Ar",
            "name": "argon",
            "ar": "39.95",
            "g": 18,
            "p": 3,
            "id": "chem-7-18"
          },
          {
            "z": 19,
            "sym": "K",
            "name": "potassium",
            "ar": "39.10",
            "g": 1,
            "p": 4,
            "id": "chem-7-19"
          },
          {
            "z": 20,
            "sym": "Ca",
            "name": "calcium",
            "ar": "40.08",
            "g": 2,
            "p": 4,
            "id": "chem-7-20"
          },
          {
            "z": 21,
            "sym": "Sc",
            "name": "scandium",
            "ar": "44.96",
            "g": 3,
            "p": 4,
            "id": "chem-7-21"
          },
          {
            "z": 22,
            "sym": "Ti",
            "name": "titanium",
            "ar": "47.87",
            "g": 4,
            "p": 4,
            "id": "chem-7-22"
          },
          {
            "z": 23,
            "sym": "V",
            "name": "vanadium",
            "ar": "50.94",
            "g": 5,
            "p": 4,
            "id": "chem-7-23"
          },
          {
            "z": 24,
            "sym": "Cr",
            "name": "chromium",
            "ar": "52.00",
            "g": 6,
            "p": 4,
            "id": "chem-7-24"
          },
          {
            "z": 25,
            "sym": "Mn",
            "name": "manganese",
            "ar": "54.94",
            "g": 7,
            "p": 4,
            "id": "chem-7-25"
          },
          {
            "z": 26,
            "sym": "Fe",
            "name": "iron",
            "ar": "55.85",
            "g": 8,
            "p": 4,
            "id": "chem-7-26"
          },
          {
            "z": 27,
            "sym": "Co",
            "name": "cobalt",
            "ar": "58.93",
            "g": 9,
            "p": 4,
            "id": "chem-7-27"
          },
          {
            "z": 28,
            "sym": "Ni",
            "name": "nickel",
            "ar": "58.69",
            "g": 10,
            "p": 4,
            "id": "chem-7-28"
          },
          {
            "z": 29,
            "sym": "Cu",
            "name": "copper",
            "ar": "63.55",
            "g": 11,
            "p": 4,
            "id": "chem-7-29"
          },
          {
            "z": 30,
            "sym": "Zn",
            "name": "zinc",
            "ar": "65.38",
            "g": 12,
            "p": 4,
            "id": "chem-7-30"
          },
          {
            "z": 31,
            "sym": "Ga",
            "name": "gallium",
            "ar": "69.72",
            "g": 13,
            "p": 4,
            "id": "chem-7-31"
          },
          {
            "z": 32,
            "sym": "Ge",
            "name": "germanium",
            "ar": "72.63",
            "g": 14,
            "p": 4,
            "id": "chem-7-32"
          },
          {
            "z": 33,
            "sym": "As",
            "name": "arsenic",
            "ar": "74.92",
            "g": 15,
            "p": 4,
            "id": "chem-7-33"
          },
          {
            "z": 34,
            "sym": "Se",
            "name": "selenium",
            "ar": "78.96",
            "g": 16,
            "p": 4,
            "id": "chem-7-34"
          },
          {
            "z": 35,
            "sym": "Br",
            "name": "bromine",
            "ar": "79.90",
            "g": 17,
            "p": 4,
            "id": "chem-7-35"
          },
          {
            "z": 36,
            "sym": "Kr",
            "name": "krypton",
            "ar": "83.80",
            "g": 18,
            "p": 4,
            "id": "chem-7-36"
          },
          {
            "z": 37,
            "sym": "Rb",
            "name": "rubidium",
            "ar": "85.47",
            "g": 1,
            "p": 5,
            "id": "chem-7-37"
          },
          {
            "z": 38,
            "sym": "Sr",
            "name": "strontium",
            "ar": "87.62",
            "g": 2,
            "p": 5,
            "id": "chem-7-38"
          },
          {
            "z": 39,
            "sym": "Y",
            "name": "yttrium",
            "ar": "88.91",
            "g": 3,
            "p": 5,
            "id": "chem-7-39"
          },
          {
            "z": 40,
            "sym": "Zr",
            "name": "zirconium",
            "ar": "91.22",
            "g": 4,
            "p": 5,
            "id": "chem-7-40"
          },
          {
            "z": 41,
            "sym": "Nb",
            "name": "niobium",
            "ar": "92.91",
            "g": 5,
            "p": 5,
            "id": "chem-7-41"
          },
          {
            "z": 42,
            "sym": "Mo",
            "name": "molybdenum",
            "ar": "95.96",
            "g": 6,
            "p": 5,
            "id": "chem-7-42"
          },
          {
            "z": 43,
            "sym": "Tc",
            "name": "technetium",
            "ar": "(98)",
            "g": 7,
            "p": 5,
            "id": "chem-7-43"
          },
          {
            "z": 44,
            "sym": "Ru",
            "name": "ruthenium",
            "ar": "101.07",
            "g": 8,
            "p": 5,
            "id": "chem-7-44"
          },
          {
            "z": 45,
            "sym": "Rh",
            "name": "rhodium",
            "ar": "102.91",
            "g": 9,
            "p": 5,
            "id": "chem-7-45"
          },
          {
            "z": 46,
            "sym": "Pd",
            "name": "palladium",
            "ar": "106.42",
            "g": 10,
            "p": 5,
            "id": "chem-7-46"
          },
          {
            "z": 47,
            "sym": "Ag",
            "name": "silver",
            "ar": "107.87",
            "g": 11,
            "p": 5,
            "id": "chem-7-47"
          },
          {
            "z": 48,
            "sym": "Cd",
            "name": "cadmium",
            "ar": "112.41",
            "g": 12,
            "p": 5,
            "id": "chem-7-48"
          },
          {
            "z": 49,
            "sym": "In",
            "name": "indium",
            "ar": "114.82",
            "g": 13,
            "p": 5,
            "id": "chem-7-49"
          },
          {
            "z": 50,
            "sym": "Sn",
            "name": "tin",
            "ar": "118.71",
            "g": 14,
            "p": 5,
            "id": "chem-7-50"
          },
          {
            "z": 51,
            "sym": "Sb",
            "name": "antimony",
            "ar": "121.76",
            "g": 15,
            "p": 5,
            "id": "chem-7-51"
          },
          {
            "z": 52,
            "sym": "Te",
            "name": "tellurium",
            "ar": "127.60",
            "g": 16,
            "p": 5,
            "id": "chem-7-52"
          },
          {
            "z": 53,
            "sym": "I",
            "name": "iodine",
            "ar": "126.90",
            "g": 17,
            "p": 5,
            "id": "chem-7-53"
          },
          {
            "z": 54,
            "sym": "Xe",
            "name": "xenon",
            "ar": "131.29",
            "g": 18,
            "p": 5,
            "id": "chem-7-54"
          },
          {
            "z": 55,
            "sym": "Cs",
            "name": "caesium",
            "ar": "132.91",
            "g": 1,
            "p": 6,
            "id": "chem-7-55"
          },
          {
            "z": 56,
            "sym": "Ba",
            "name": "barium",
            "ar": "137.33",
            "g": 2,
            "p": 6,
            "id": "chem-7-56"
          },
          {
            "z": 57,
            "sym": "La",
            "name": "lanthanum",
            "ar": "138.91",
            "g": 3,
            "p": 6,
            "id": "chem-7-57"
          },
          {
            "z": 58,
            "sym": "Ce",
            "name": "cerium",
            "ar": "140.12",
            "g": 4,
            "p": 8,
            "id": "chem-7-58"
          },
          {
            "z": 59,
            "sym": "Pr",
            "name": "praseodymium",
            "ar": "140.91",
            "g": 5,
            "p": 8,
            "id": "chem-7-59"
          },
          {
            "z": 60,
            "sym": "Nd",
            "name": "neodymium",
            "ar": "144.24",
            "g": 6,
            "p": 8,
            "id": "chem-7-60"
          },
          {
            "z": 61,
            "sym": "Pm",
            "name": "promethium",
            "ar": "(145)",
            "g": 7,
            "p": 8,
            "id": "chem-7-61"
          },
          {
            "z": 62,
            "sym": "Sm",
            "name": "samarium",
            "ar": "150.36",
            "g": 8,
            "p": 8,
            "id": "chem-7-62"
          },
          {
            "z": 63,
            "sym": "Eu",
            "name": "europium",
            "ar": "151.96",
            "g": 9,
            "p": 8,
            "id": "chem-7-63"
          },
          {
            "z": 64,
            "sym": "Gd",
            "name": "gadolinium",
            "ar": "157.25",
            "g": 10,
            "p": 8,
            "id": "chem-7-64"
          },
          {
            "z": 65,
            "sym": "Tb",
            "name": "terbium",
            "ar": "158.93",
            "g": 11,
            "p": 8,
            "id": "chem-7-65"
          },
          {
            "z": 66,
            "sym": "Dy",
            "name": "dysprosium",
            "ar": "162.50",
            "g": 12,
            "p": 8,
            "id": "chem-7-66"
          },
          {
            "z": 67,
            "sym": "Ho",
            "name": "holmium",
            "ar": "164.93",
            "g": 13,
            "p": 8,
            "id": "chem-7-67"
          },
          {
            "z": 68,
            "sym": "Er",
            "name": "erbium",
            "ar": "167.26",
            "g": 14,
            "p": 8,
            "id": "chem-7-68"
          },
          {
            "z": 69,
            "sym": "Tm",
            "name": "thulium",
            "ar": "168.93",
            "g": 15,
            "p": 8,
            "id": "chem-7-69"
          },
          {
            "z": 70,
            "sym": "Yb",
            "name": "ytterbium",
            "ar": "173.05",
            "g": 16,
            "p": 8,
            "id": "chem-7-70"
          },
          {
            "z": 71,
            "sym": "Lu",
            "name": "lutetium",
            "ar": "174.97",
            "g": 17,
            "p": 8,
            "id": "chem-7-71"
          },
          {
            "z": 72,
            "sym": "Hf",
            "name": "hafnium",
            "ar": "178.49",
            "g": 4,
            "p": 6,
            "id": "chem-7-72"
          },
          {
            "z": 73,
            "sym": "Ta",
            "name": "tantalum",
            "ar": "180.95",
            "g": 5,
            "p": 6,
            "id": "chem-7-73"
          },
          {
            "z": 74,
            "sym": "W",
            "name": "tungsten",
            "ar": "183.84",
            "g": 6,
            "p": 6,
            "id": "chem-7-74"
          },
          {
            "z": 75,
            "sym": "Re",
            "name": "rhenium",
            "ar": "186.21",
            "g": 7,
            "p": 6,
            "id": "chem-7-75"
          },
          {
            "z": 76,
            "sym": "Os",
            "name": "osmium",
            "ar": "190.23",
            "g": 8,
            "p": 6,
            "id": "chem-7-76"
          },
          {
            "z": 77,
            "sym": "Ir",
            "name": "iridium",
            "ar": "192.22",
            "g": 9,
            "p": 6,
            "id": "chem-7-77"
          },
          {
            "z": 78,
            "sym": "Pt",
            "name": "platinum",
            "ar": "195.08",
            "g": 10,
            "p": 6,
            "id": "chem-7-78"
          },
          {
            "z": 79,
            "sym": "Au",
            "name": "gold",
            "ar": "196.97",
            "g": 11,
            "p": 6,
            "id": "chem-7-79"
          },
          {
            "z": 80,
            "sym": "Hg",
            "name": "mercury",
            "ar": "200.59",
            "g": 12,
            "p": 6,
            "id": "chem-7-80"
          },
          {
            "z": 81,
            "sym": "Tl",
            "name": "thallium",
            "ar": "204.38",
            "g": 13,
            "p": 6,
            "id": "chem-7-81"
          },
          {
            "z": 82,
            "sym": "Pb",
            "name": "lead",
            "ar": "207.20",
            "g": 14,
            "p": 6,
            "id": "chem-7-82"
          },
          {
            "z": 83,
            "sym": "Bi",
            "name": "bismuth",
            "ar": "208.98",
            "g": 15,
            "p": 6,
            "id": "chem-7-83"
          },
          {
            "z": 84,
            "sym": "Po",
            "name": "polonium",
            "ar": "(209)",
            "g": 16,
            "p": 6,
            "id": "chem-7-84"
          },
          {
            "z": 85,
            "sym": "At",
            "name": "astatine",
            "ar": "(210)",
            "g": 17,
            "p": 6,
            "id": "chem-7-85"
          },
          {
            "z": 86,
            "sym": "Rn",
            "name": "radon",
            "ar": "(222)",
            "g": 18,
            "p": 6,
            "id": "chem-7-86"
          },
          {
            "z": 87,
            "sym": "Fr",
            "name": "francium",
            "ar": "(223)",
            "g": 1,
            "p": 7,
            "id": "chem-7-87"
          },
          {
            "z": 88,
            "sym": "Ra",
            "name": "radium",
            "ar": "(226)",
            "g": 2,
            "p": 7,
            "id": "chem-7-88"
          },
          {
            "z": 89,
            "sym": "Ac",
            "name": "actinium",
            "ar": "(227)",
            "g": 3,
            "p": 7,
            "id": "chem-7-89"
          },
          {
            "z": 90,
            "sym": "Th",
            "name": "thorium",
            "ar": "232.04",
            "g": 4,
            "p": 9,
            "id": "chem-7-90"
          },
          {
            "z": 91,
            "sym": "Pa",
            "name": "protactinium",
            "ar": "231.04",
            "g": 5,
            "p": 9,
            "id": "chem-7-91"
          },
          {
            "z": 92,
            "sym": "U",
            "name": "uranium",
            "ar": "238.03",
            "g": 6,
            "p": 9,
            "id": "chem-7-92"
          },
          {
            "z": 93,
            "sym": "Np",
            "name": "neptunium",
            "ar": "(237)",
            "g": 7,
            "p": 9,
            "id": "chem-7-93"
          },
          {
            "z": 94,
            "sym": "Pu",
            "name": "plutonium",
            "ar": "(244)",
            "g": 8,
            "p": 9,
            "id": "chem-7-94"
          },
          {
            "z": 95,
            "sym": "Am",
            "name": "americium",
            "ar": "(243)",
            "g": 9,
            "p": 9,
            "id": "chem-7-95"
          },
          {
            "z": 96,
            "sym": "Cm",
            "name": "curium",
            "ar": "(247)",
            "g": 10,
            "p": 9,
            "id": "chem-7-96"
          },
          {
            "z": 97,
            "sym": "Bk",
            "name": "berkelium",
            "ar": "(247)",
            "g": 11,
            "p": 9,
            "id": "chem-7-97"
          },
          {
            "z": 98,
            "sym": "Cf",
            "name": "californium",
            "ar": "(251)",
            "g": 12,
            "p": 9,
            "id": "chem-7-98"
          },
          {
            "z": 99,
            "sym": "Es",
            "name": "einsteinium",
            "ar": "(252)",
            "g": 13,
            "p": 9,
            "id": "chem-7-99"
          },
          {
            "z": 100,
            "sym": "Fm",
            "name": "fermium",
            "ar": "(257)",
            "g": 14,
            "p": 9,
            "id": "chem-7-100"
          },
          {
            "z": 101,
            "sym": "Md",
            "name": "mendelevium",
            "ar": "(258)",
            "g": 15,
            "p": 9,
            "id": "chem-7-101"
          },
          {
            "z": 102,
            "sym": "No",
            "name": "nobelium",
            "ar": "(259)",
            "g": 16,
            "p": 9,
            "id": "chem-7-102"
          },
          {
            "z": 103,
            "sym": "Lr",
            "name": "lawrencium",
            "ar": "(262)",
            "g": 17,
            "p": 9,
            "id": "chem-7-103"
          },
          {
            "z": 104,
            "sym": "Rf",
            "name": "rutherfordium",
            "ar": "(267)",
            "g": 4,
            "p": 7,
            "id": "chem-7-104"
          },
          {
            "z": 105,
            "sym": "Db",
            "name": "dubnium",
            "ar": "(268)",
            "g": 5,
            "p": 7,
            "id": "chem-7-105"
          },
          {
            "z": 106,
            "sym": "Sg",
            "name": "seaborgium",
            "ar": "(269)",
            "g": 6,
            "p": 7,
            "id": "chem-7-106"
          },
          {
            "z": 107,
            "sym": "Bh",
            "name": "bohrium",
            "ar": "(270)",
            "g": 7,
            "p": 7,
            "id": "chem-7-107"
          },
          {
            "z": 108,
            "sym": "Hs",
            "name": "hassium",
            "ar": "(269)",
            "g": 8,
            "p": 7,
            "id": "chem-7-108"
          },
          {
            "z": 109,
            "sym": "Mt",
            "name": "meitnerium",
            "ar": "(278)",
            "g": 9,
            "p": 7,
            "id": "chem-7-109"
          },
          {
            "z": 110,
            "sym": "Ds",
            "name": "darmstadtium",
            "ar": "(281)",
            "g": 10,
            "p": 7,
            "id": "chem-7-110"
          },
          {
            "z": 111,
            "sym": "Rg",
            "name": "roentgenium",
            "ar": "(281)",
            "g": 11,
            "p": 7,
            "id": "chem-7-111"
          },
          {
            "z": 112,
            "sym": "Cn",
            "name": "copernicium",
            "ar": "(285)",
            "g": 12,
            "p": 7,
            "id": "chem-7-112"
          },
          {
            "z": 113,
            "sym": "Nh",
            "name": "nihonium",
            "ar": "(286)",
            "g": 13,
            "p": 7,
            "id": "chem-7-113"
          },
          {
            "z": 114,
            "sym": "Fl",
            "name": "flerovium",
            "ar": "(289)",
            "g": 14,
            "p": 7,
            "id": "chem-7-114"
          },
          {
            "z": 115,
            "sym": "Mc",
            "name": "moscovium",
            "ar": "(288)",
            "g": 15,
            "p": 7,
            "id": "chem-7-115"
          },
          {
            "z": 116,
            "sym": "Lv",
            "name": "livermorium",
            "ar": "(293)",
            "g": 16,
            "p": 7,
            "id": "chem-7-116"
          },
          {
            "z": 117,
            "sym": "Ts",
            "name": "tennessine",
            "ar": "(294)",
            "g": 17,
            "p": 7,
            "id": "chem-7-117"
          },
          {
            "z": 118,
            "sym": "Og",
            "name": "oganesson",
            "ar": "(294)",
            "g": 18,
            "p": 7,
            "id": "chem-7-118"
          }
        ],
        "items": [
          {
            "id": "chem-7-1",
            "label": "H (hydrogen, Z=1)",
            "formula": "$A_r(\\text{H}) = 1.01$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-2",
            "label": "He (helium, Z=2)",
            "formula": "$A_r(\\text{He}) = 4.00$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-3",
            "label": "Li (lithium, Z=3)",
            "formula": "$A_r(\\text{Li}) = 6.94$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-4",
            "label": "Be (beryllium, Z=4)",
            "formula": "$A_r(\\text{Be}) = 9.01$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-5",
            "label": "B (boron, Z=5)",
            "formula": "$A_r(\\text{B}) = 10.81$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-6",
            "label": "C (carbon, Z=6)",
            "formula": "$A_r(\\text{C}) = 12.01$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-7",
            "label": "N (nitrogen, Z=7)",
            "formula": "$A_r(\\text{N}) = 14.01$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-8",
            "label": "O (oxygen, Z=8)",
            "formula": "$A_r(\\text{O}) = 16.00$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-9",
            "label": "F (fluorine, Z=9)",
            "formula": "$A_r(\\text{F}) = 19.00$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-10",
            "label": "Ne (neon, Z=10)",
            "formula": "$A_r(\\text{Ne}) = 20.18$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-11",
            "label": "Na (sodium, Z=11)",
            "formula": "$A_r(\\text{Na}) = 22.99$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-12",
            "label": "Mg (magnesium, Z=12)",
            "formula": "$A_r(\\text{Mg}) = 24.31$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-13",
            "label": "Al (aluminium, Z=13)",
            "formula": "$A_r(\\text{Al}) = 26.98$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-14",
            "label": "Si (silicon, Z=14)",
            "formula": "$A_r(\\text{Si}) = 28.09$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-15",
            "label": "P (phosphorus, Z=15)",
            "formula": "$A_r(\\text{P}) = 30.97$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-16",
            "label": "S (sulfur, Z=16)",
            "formula": "$A_r(\\text{S}) = 32.07$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-17",
            "label": "Cl (chlorine, Z=17)",
            "formula": "$A_r(\\text{Cl}) = 35.45$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-18",
            "label": "Ar (argon, Z=18)",
            "formula": "$A_r(\\text{Ar}) = 39.95$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-19",
            "label": "K (potassium, Z=19)",
            "formula": "$A_r(\\text{K}) = 39.10$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-20",
            "label": "Ca (calcium, Z=20)",
            "formula": "$A_r(\\text{Ca}) = 40.08$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-21",
            "label": "Sc (scandium, Z=21)",
            "formula": "$A_r(\\text{Sc}) = 44.96$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-22",
            "label": "Ti (titanium, Z=22)",
            "formula": "$A_r(\\text{Ti}) = 47.87$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-23",
            "label": "V (vanadium, Z=23)",
            "formula": "$A_r(\\text{V}) = 50.94$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-24",
            "label": "Cr (chromium, Z=24)",
            "formula": "$A_r(\\text{Cr}) = 52.00$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-25",
            "label": "Mn (manganese, Z=25)",
            "formula": "$A_r(\\text{Mn}) = 54.94$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-26",
            "label": "Fe (iron, Z=26)",
            "formula": "$A_r(\\text{Fe}) = 55.85$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-27",
            "label": "Co (cobalt, Z=27)",
            "formula": "$A_r(\\text{Co}) = 58.93$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-28",
            "label": "Ni (nickel, Z=28)",
            "formula": "$A_r(\\text{Ni}) = 58.69$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-29",
            "label": "Cu (copper, Z=29)",
            "formula": "$A_r(\\text{Cu}) = 63.55$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-30",
            "label": "Zn (zinc, Z=30)",
            "formula": "$A_r(\\text{Zn}) = 65.38$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-31",
            "label": "Ga (gallium, Z=31)",
            "formula": "$A_r(\\text{Ga}) = 69.72$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-32",
            "label": "Ge (germanium, Z=32)",
            "formula": "$A_r(\\text{Ge}) = 72.63$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-33",
            "label": "As (arsenic, Z=33)",
            "formula": "$A_r(\\text{As}) = 74.92$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-34",
            "label": "Se (selenium, Z=34)",
            "formula": "$A_r(\\text{Se}) = 78.96$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-35",
            "label": "Br (bromine, Z=35)",
            "formula": "$A_r(\\text{Br}) = 79.90$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-36",
            "label": "Kr (krypton, Z=36)",
            "formula": "$A_r(\\text{Kr}) = 83.80$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-37",
            "label": "Rb (rubidium, Z=37)",
            "formula": "$A_r(\\text{Rb}) = 85.47$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-38",
            "label": "Sr (strontium, Z=38)",
            "formula": "$A_r(\\text{Sr}) = 87.62$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-39",
            "label": "Y (yttrium, Z=39)",
            "formula": "$A_r(\\text{Y}) = 88.91$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-40",
            "label": "Zr (zirconium, Z=40)",
            "formula": "$A_r(\\text{Zr}) = 91.22$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-41",
            "label": "Nb (niobium, Z=41)",
            "formula": "$A_r(\\text{Nb}) = 92.91$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-42",
            "label": "Mo (molybdenum, Z=42)",
            "formula": "$A_r(\\text{Mo}) = 95.96$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-43",
            "label": "Tc (technetium, Z=43)",
            "formula": "$A_r(\\text{Tc}) = (98)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-44",
            "label": "Ru (ruthenium, Z=44)",
            "formula": "$A_r(\\text{Ru}) = 101.07$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-45",
            "label": "Rh (rhodium, Z=45)",
            "formula": "$A_r(\\text{Rh}) = 102.91$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-46",
            "label": "Pd (palladium, Z=46)",
            "formula": "$A_r(\\text{Pd}) = 106.42$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-47",
            "label": "Ag (silver, Z=47)",
            "formula": "$A_r(\\text{Ag}) = 107.87$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-48",
            "label": "Cd (cadmium, Z=48)",
            "formula": "$A_r(\\text{Cd}) = 112.41$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-49",
            "label": "In (indium, Z=49)",
            "formula": "$A_r(\\text{In}) = 114.82$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-50",
            "label": "Sn (tin, Z=50)",
            "formula": "$A_r(\\text{Sn}) = 118.71$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-51",
            "label": "Sb (antimony, Z=51)",
            "formula": "$A_r(\\text{Sb}) = 121.76$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-52",
            "label": "Te (tellurium, Z=52)",
            "formula": "$A_r(\\text{Te}) = 127.60$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-53",
            "label": "I (iodine, Z=53)",
            "formula": "$A_r(\\text{I}) = 126.90$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-54",
            "label": "Xe (xenon, Z=54)",
            "formula": "$A_r(\\text{Xe}) = 131.29$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-55",
            "label": "Cs (caesium, Z=55)",
            "formula": "$A_r(\\text{Cs}) = 132.91$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-56",
            "label": "Ba (barium, Z=56)",
            "formula": "$A_r(\\text{Ba}) = 137.33$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-57",
            "label": "La (lanthanum, Z=57)",
            "formula": "$A_r(\\text{La}) = 138.91$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-58",
            "label": "Ce (cerium, Z=58)",
            "formula": "$A_r(\\text{Ce}) = 140.12$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-59",
            "label": "Pr (praseodymium, Z=59)",
            "formula": "$A_r(\\text{Pr}) = 140.91$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-60",
            "label": "Nd (neodymium, Z=60)",
            "formula": "$A_r(\\text{Nd}) = 144.24$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-61",
            "label": "Pm (promethium, Z=61)",
            "formula": "$A_r(\\text{Pm}) = (145)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-62",
            "label": "Sm (samarium, Z=62)",
            "formula": "$A_r(\\text{Sm}) = 150.36$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-63",
            "label": "Eu (europium, Z=63)",
            "formula": "$A_r(\\text{Eu}) = 151.96$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-64",
            "label": "Gd (gadolinium, Z=64)",
            "formula": "$A_r(\\text{Gd}) = 157.25$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-65",
            "label": "Tb (terbium, Z=65)",
            "formula": "$A_r(\\text{Tb}) = 158.93$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-66",
            "label": "Dy (dysprosium, Z=66)",
            "formula": "$A_r(\\text{Dy}) = 162.50$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-67",
            "label": "Ho (holmium, Z=67)",
            "formula": "$A_r(\\text{Ho}) = 164.93$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-68",
            "label": "Er (erbium, Z=68)",
            "formula": "$A_r(\\text{Er}) = 167.26$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-69",
            "label": "Tm (thulium, Z=69)",
            "formula": "$A_r(\\text{Tm}) = 168.93$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-70",
            "label": "Yb (ytterbium, Z=70)",
            "formula": "$A_r(\\text{Yb}) = 173.05$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-71",
            "label": "Lu (lutetium, Z=71)",
            "formula": "$A_r(\\text{Lu}) = 174.97$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-72",
            "label": "Hf (hafnium, Z=72)",
            "formula": "$A_r(\\text{Hf}) = 178.49$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-73",
            "label": "Ta (tantalum, Z=73)",
            "formula": "$A_r(\\text{Ta}) = 180.95$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-74",
            "label": "W (tungsten, Z=74)",
            "formula": "$A_r(\\text{W}) = 183.84$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-75",
            "label": "Re (rhenium, Z=75)",
            "formula": "$A_r(\\text{Re}) = 186.21$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-76",
            "label": "Os (osmium, Z=76)",
            "formula": "$A_r(\\text{Os}) = 190.23$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-77",
            "label": "Ir (iridium, Z=77)",
            "formula": "$A_r(\\text{Ir}) = 192.22$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-78",
            "label": "Pt (platinum, Z=78)",
            "formula": "$A_r(\\text{Pt}) = 195.08$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-79",
            "label": "Au (gold, Z=79)",
            "formula": "$A_r(\\text{Au}) = 196.97$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-80",
            "label": "Hg (mercury, Z=80)",
            "formula": "$A_r(\\text{Hg}) = 200.59$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-81",
            "label": "Tl (thallium, Z=81)",
            "formula": "$A_r(\\text{Tl}) = 204.38$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-82",
            "label": "Pb (lead, Z=82)",
            "formula": "$A_r(\\text{Pb}) = 207.20$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-83",
            "label": "Bi (bismuth, Z=83)",
            "formula": "$A_r(\\text{Bi}) = 208.98$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-84",
            "label": "Po (polonium, Z=84)",
            "formula": "$A_r(\\text{Po}) = (209)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-85",
            "label": "At (astatine, Z=85)",
            "formula": "$A_r(\\text{At}) = (210)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-86",
            "label": "Rn (radon, Z=86)",
            "formula": "$A_r(\\text{Rn}) = (222)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-87",
            "label": "Fr (francium, Z=87)",
            "formula": "$A_r(\\text{Fr}) = (223)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-88",
            "label": "Ra (radium, Z=88)",
            "formula": "$A_r(\\text{Ra}) = (226)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-89",
            "label": "Ac (actinium, Z=89)",
            "formula": "$A_r(\\text{Ac}) = (227)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-90",
            "label": "Th (thorium, Z=90)",
            "formula": "$A_r(\\text{Th}) = 232.04$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-91",
            "label": "Pa (protactinium, Z=91)",
            "formula": "$A_r(\\text{Pa}) = 231.04$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-92",
            "label": "U (uranium, Z=92)",
            "formula": "$A_r(\\text{U}) = 238.03$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-93",
            "label": "Np (neptunium, Z=93)",
            "formula": "$A_r(\\text{Np}) = (237)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-94",
            "label": "Pu (plutonium, Z=94)",
            "formula": "$A_r(\\text{Pu}) = (244)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-95",
            "label": "Am (americium, Z=95)",
            "formula": "$A_r(\\text{Am}) = (243)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-96",
            "label": "Cm (curium, Z=96)",
            "formula": "$A_r(\\text{Cm}) = (247)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-97",
            "label": "Bk (berkelium, Z=97)",
            "formula": "$A_r(\\text{Bk}) = (247)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-98",
            "label": "Cf (californium, Z=98)",
            "formula": "$A_r(\\text{Cf}) = (251)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-99",
            "label": "Es (einsteinium, Z=99)",
            "formula": "$A_r(\\text{Es}) = (252)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-100",
            "label": "Fm (fermium, Z=100)",
            "formula": "$A_r(\\text{Fm}) = (257)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-101",
            "label": "Md (mendelevium, Z=101)",
            "formula": "$A_r(\\text{Md}) = (258)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-102",
            "label": "No (nobelium, Z=102)",
            "formula": "$A_r(\\text{No}) = (259)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-103",
            "label": "Lr (lawrencium, Z=103)",
            "formula": "$A_r(\\text{Lr}) = (262)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-104",
            "label": "Rf (rutherfordium, Z=104)",
            "formula": "$A_r(\\text{Rf}) = (267)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-105",
            "label": "Db (dubnium, Z=105)",
            "formula": "$A_r(\\text{Db}) = (268)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-106",
            "label": "Sg (seaborgium, Z=106)",
            "formula": "$A_r(\\text{Sg}) = (269)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-107",
            "label": "Bh (bohrium, Z=107)",
            "formula": "$A_r(\\text{Bh}) = (270)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-108",
            "label": "Hs (hassium, Z=108)",
            "formula": "$A_r(\\text{Hs}) = (269)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-109",
            "label": "Mt (meitnerium, Z=109)",
            "formula": "$A_r(\\text{Mt}) = (278)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-110",
            "label": "Ds (darmstadtium, Z=110)",
            "formula": "$A_r(\\text{Ds}) = (281)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-111",
            "label": "Rg (roentgenium, Z=111)",
            "formula": "$A_r(\\text{Rg}) = (281)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-112",
            "label": "Cn (copernicium, Z=112)",
            "formula": "$A_r(\\text{Cn}) = (285)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-113",
            "label": "Nh (nihonium, Z=113)",
            "formula": "$A_r(\\text{Nh}) = (286)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-114",
            "label": "Fl (flerovium, Z=114)",
            "formula": "$A_r(\\text{Fl}) = (289)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-115",
            "label": "Mc (moscovium, Z=115)",
            "formula": "$A_r(\\text{Mc}) = (288)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-116",
            "label": "Lv (livermorium, Z=116)",
            "formula": "$A_r(\\text{Lv}) = (293)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-117",
            "label": "Ts (tennessine, Z=117)",
            "formula": "$A_r(\\text{Ts}) = (294)$",
            "hiddenFromList": true
          },
          {
            "id": "chem-7-118",
            "label": "Og (oganesson, Z=118)",
            "formula": "$A_r(\\text{Og}) = (294)$",
            "hiddenFromList": true
          }
        ]
      },
      {
        "id": "chem-s8",
        "title": "8. Melting points and boiling points of the elements at 101.325 kPa",
        "display": "table",
        "columns": [
          "Element",
          "MP / °C",
          "BP / °C"
        ],
        "items": [
          {
            "id": "chem-8-h",
            "label": "H MP / BP",
            "formula": "H: MP $−259.2^\\circ\\text{C}$, BP $−252.9^\\circ\\text{C}$",
            "cells": [
              "H",
              "−259.2",
              "−252.9"
            ]
          },
          {
            "id": "chem-8-he",
            "label": "He MP / BP",
            "formula": "He: MP $—^\\circ\\text{C}$, BP $−268.9^\\circ\\text{C}$",
            "cells": [
              "He",
              "—",
              "−268.9"
            ]
          },
          {
            "id": "chem-8-li",
            "label": "Li MP / BP",
            "formula": "Li: MP $180.5^\\circ\\text{C}$, BP $1342^\\circ\\text{C}$",
            "cells": [
              "Li",
              "180.5",
              "1342"
            ]
          },
          {
            "id": "chem-8-be",
            "label": "Be MP / BP",
            "formula": "Be: MP $1287^\\circ\\text{C}$, BP $2468^\\circ\\text{C}$",
            "cells": [
              "Be",
              "1287",
              "2468"
            ]
          },
          {
            "id": "chem-8-b",
            "label": "B MP / BP",
            "formula": "B: MP $2077^\\circ\\text{C}$, BP $4000^\\circ\\text{C}$",
            "cells": [
              "B",
              "2077",
              "4000"
            ]
          },
          {
            "id": "chem-8-c",
            "label": "C MP / BP",
            "formula": "C: MP $3500^\\circ\\text{C}$, BP $4827^\\circ\\text{C}$",
            "cells": [
              "C",
              "3500",
              "4827"
            ]
          },
          {
            "id": "chem-8-n",
            "label": "N MP / BP",
            "formula": "N: MP $−210.0^\\circ\\text{C}$, BP $−195.8^\\circ\\text{C}$",
            "cells": [
              "N",
              "−210.0",
              "−195.8"
            ]
          },
          {
            "id": "chem-8-o",
            "label": "O MP / BP",
            "formula": "O: MP $−218.8^\\circ\\text{C}$, BP $−183.0^\\circ\\text{C}$",
            "cells": [
              "O",
              "−218.8",
              "−183.0"
            ]
          },
          {
            "id": "chem-8-f",
            "label": "F MP / BP",
            "formula": "F: MP $−219.7^\\circ\\text{C}$, BP $−188.1^\\circ\\text{C}$",
            "cells": [
              "F",
              "−219.7",
              "−188.1"
            ]
          },
          {
            "id": "chem-8-ne",
            "label": "Ne MP / BP",
            "formula": "Ne: MP $−248.6^\\circ\\text{C}$, BP $−246.0^\\circ\\text{C}$",
            "cells": [
              "Ne",
              "−248.6",
              "−246.0"
            ]
          },
          {
            "id": "chem-8-na",
            "label": "Na MP / BP",
            "formula": "Na: MP $97.79^\\circ\\text{C}$, BP $882.9^\\circ\\text{C}$",
            "cells": [
              "Na",
              "97.79",
              "882.9"
            ]
          },
          {
            "id": "chem-8-mg",
            "label": "Mg MP / BP",
            "formula": "Mg: MP $650.0^\\circ\\text{C}$, BP $1090^\\circ\\text{C}$",
            "cells": [
              "Mg",
              "650.0",
              "1090"
            ]
          },
          {
            "id": "chem-8-al",
            "label": "Al MP / BP",
            "formula": "Al: MP $660.3^\\circ\\text{C}$, BP $2519^\\circ\\text{C}$",
            "cells": [
              "Al",
              "660.3",
              "2519"
            ]
          },
          {
            "id": "chem-8-si",
            "label": "Si MP / BP",
            "formula": "Si: MP $1414^\\circ\\text{C}$, BP $3265^\\circ\\text{C}$",
            "cells": [
              "Si",
              "1414",
              "3265"
            ]
          },
          {
            "id": "chem-8-p",
            "label": "P MP / BP",
            "formula": "P: MP $44.15^\\circ\\text{C}$, BP $280.5^\\circ\\text{C}$",
            "cells": [
              "P",
              "44.15",
              "280.5"
            ]
          },
          {
            "id": "chem-8-s",
            "label": "S MP / BP",
            "formula": "S: MP $115.2^\\circ\\text{C}$, BP $444.6^\\circ\\text{C}$",
            "cells": [
              "S",
              "115.2",
              "444.6"
            ]
          },
          {
            "id": "chem-8-cl",
            "label": "Cl MP / BP",
            "formula": "Cl: MP $−101.5^\\circ\\text{C}$, BP $−34.04^\\circ\\text{C}$",
            "cells": [
              "Cl",
              "−101.5",
              "−34.04"
            ]
          },
          {
            "id": "chem-8-ar",
            "label": "Ar MP / BP",
            "formula": "Ar: MP $−189.3^\\circ\\text{C}$, BP $−185.8^\\circ\\text{C}$",
            "cells": [
              "Ar",
              "−189.3",
              "−185.8"
            ]
          },
          {
            "id": "chem-8-k",
            "label": "K MP / BP",
            "formula": "K: MP $63.38^\\circ\\text{C}$, BP $758.8^\\circ\\text{C}$",
            "cells": [
              "K",
              "63.38",
              "758.8"
            ]
          },
          {
            "id": "chem-8-ca",
            "label": "Ca MP / BP",
            "formula": "Ca: MP $842.0^\\circ\\text{C}$, BP $1484^\\circ\\text{C}$",
            "cells": [
              "Ca",
              "842.0",
              "1484"
            ]
          },
          {
            "id": "chem-8-sc",
            "label": "Sc MP / BP",
            "formula": "Sc: MP $1541^\\circ\\text{C}$, BP $2836^\\circ\\text{C}$",
            "cells": [
              "Sc",
              "1541",
              "2836"
            ]
          },
          {
            "id": "chem-8-ti",
            "label": "Ti MP / BP",
            "formula": "Ti: MP $1670^\\circ\\text{C}$, BP $3287^\\circ\\text{C}$",
            "cells": [
              "Ti",
              "1670",
              "3287"
            ]
          },
          {
            "id": "chem-8-v",
            "label": "V MP / BP",
            "formula": "V: MP $1910^\\circ\\text{C}$, BP $3407^\\circ\\text{C}$",
            "cells": [
              "V",
              "1910",
              "3407"
            ]
          },
          {
            "id": "chem-8-cr",
            "label": "Cr MP / BP",
            "formula": "Cr: MP $1907^\\circ\\text{C}$, BP $2671^\\circ\\text{C}$",
            "cells": [
              "Cr",
              "1907",
              "2671"
            ]
          },
          {
            "id": "chem-8-mn",
            "label": "Mn MP / BP",
            "formula": "Mn: MP $1246^\\circ\\text{C}$, BP $2061^\\circ\\text{C}$",
            "cells": [
              "Mn",
              "1246",
              "2061"
            ]
          },
          {
            "id": "chem-8-fe",
            "label": "Fe MP / BP",
            "formula": "Fe: MP $1538^\\circ\\text{C}$, BP $2861^\\circ\\text{C}$",
            "cells": [
              "Fe",
              "1538",
              "2861"
            ]
          },
          {
            "id": "chem-8-co",
            "label": "Co MP / BP",
            "formula": "Co: MP $1495^\\circ\\text{C}$, BP $2927^\\circ\\text{C}$",
            "cells": [
              "Co",
              "1495",
              "2927"
            ]
          },
          {
            "id": "chem-8-ni",
            "label": "Ni MP / BP",
            "formula": "Ni: MP $1455^\\circ\\text{C}$, BP $2913^\\circ\\text{C}$",
            "cells": [
              "Ni",
              "1455",
              "2913"
            ]
          },
          {
            "id": "chem-8-cu",
            "label": "Cu MP / BP",
            "formula": "Cu: MP $1085^\\circ\\text{C}$, BP $2560^\\circ\\text{C}$",
            "cells": [
              "Cu",
              "1085",
              "2560"
            ]
          },
          {
            "id": "chem-8-zn",
            "label": "Zn MP / BP",
            "formula": "Zn: MP $419.5^\\circ\\text{C}$, BP $907.0^\\circ\\text{C}$",
            "cells": [
              "Zn",
              "419.5",
              "907.0"
            ]
          },
          {
            "id": "chem-8-ga",
            "label": "Ga MP / BP",
            "formula": "Ga: MP $29.77^\\circ\\text{C}$, BP $2229^\\circ\\text{C}$",
            "cells": [
              "Ga",
              "29.77",
              "2229"
            ]
          },
          {
            "id": "chem-8-ge",
            "label": "Ge MP / BP",
            "formula": "Ge: MP $938.2^\\circ\\text{C}$, BP $2833^\\circ\\text{C}$",
            "cells": [
              "Ge",
              "938.2",
              "2833"
            ]
          },
          {
            "id": "chem-8-as",
            "label": "As MP / BP",
            "formula": "As: MP $816.8^\\circ\\text{C}$, BP $613.0^\\circ\\text{C}$",
            "cells": [
              "As",
              "816.8",
              "613.0"
            ]
          },
          {
            "id": "chem-8-se",
            "label": "Se MP / BP",
            "formula": "Se: MP $220.8^\\circ\\text{C}$, BP $684.8^\\circ\\text{C}$",
            "cells": [
              "Se",
              "220.8",
              "684.8"
            ]
          },
          {
            "id": "chem-8-br",
            "label": "Br MP / BP",
            "formula": "Br: MP $−7.050^\\circ\\text{C}$, BP $58.78^\\circ\\text{C}$",
            "cells": [
              "Br",
              "−7.050",
              "58.78"
            ]
          },
          {
            "id": "chem-8-kr",
            "label": "Kr MP / BP",
            "formula": "Kr: MP $−157.4^\\circ\\text{C}$, BP $−153.4^\\circ\\text{C}$",
            "cells": [
              "Kr",
              "−157.4",
              "−153.4"
            ]
          },
          {
            "id": "chem-8-rb",
            "label": "Rb MP / BP",
            "formula": "Rb: MP $39.30^\\circ\\text{C}$, BP $687.8^\\circ\\text{C}$",
            "cells": [
              "Rb",
              "39.30",
              "687.8"
            ]
          },
          {
            "id": "chem-8-sr",
            "label": "Sr MP / BP",
            "formula": "Sr: MP $768.8^\\circ\\text{C}$, BP $1377^\\circ\\text{C}$",
            "cells": [
              "Sr",
              "768.8",
              "1377"
            ]
          },
          {
            "id": "chem-8-y",
            "label": "Y MP / BP",
            "formula": "Y: MP $1522^\\circ\\text{C}$, BP $3345^\\circ\\text{C}$",
            "cells": [
              "Y",
              "1522",
              "3345"
            ]
          },
          {
            "id": "chem-8-zr",
            "label": "Zr MP / BP",
            "formula": "Zr: MP $1854^\\circ\\text{C}$, BP $4406^\\circ\\text{C}$",
            "cells": [
              "Zr",
              "1854",
              "4406"
            ]
          },
          {
            "id": "chem-8-nb",
            "label": "Nb MP / BP",
            "formula": "Nb: MP $2477^\\circ\\text{C}$, BP $4741^\\circ\\text{C}$",
            "cells": [
              "Nb",
              "2477",
              "4741"
            ]
          },
          {
            "id": "chem-8-mo",
            "label": "Mo MP / BP",
            "formula": "Mo: MP $2622^\\circ\\text{C}$, BP $4639^\\circ\\text{C}$",
            "cells": [
              "Mo",
              "2622",
              "4639"
            ]
          },
          {
            "id": "chem-8-tc",
            "label": "Tc MP / BP",
            "formula": "Tc: MP $2157^\\circ\\text{C}$, BP $4262^\\circ\\text{C}$",
            "cells": [
              "Tc",
              "2157",
              "4262"
            ]
          },
          {
            "id": "chem-8-ru",
            "label": "Ru MP / BP",
            "formula": "Ru: MP $2333^\\circ\\text{C}$, BP $4147^\\circ\\text{C}$",
            "cells": [
              "Ru",
              "2333",
              "4147"
            ]
          },
          {
            "id": "chem-8-rh",
            "label": "Rh MP / BP",
            "formula": "Rh: MP $1963^\\circ\\text{C}$, BP $3695^\\circ\\text{C}$",
            "cells": [
              "Rh",
              "1963",
              "3695"
            ]
          },
          {
            "id": "chem-8-pd",
            "label": "Pd MP / BP",
            "formula": "Pd: MP $1555^\\circ\\text{C}$, BP $2963^\\circ\\text{C}$",
            "cells": [
              "Pd",
              "1555",
              "2963"
            ]
          },
          {
            "id": "chem-8-ag",
            "label": "Ag MP / BP",
            "formula": "Ag: MP $961.8^\\circ\\text{C}$, BP $2162^\\circ\\text{C}$",
            "cells": [
              "Ag",
              "961.8",
              "2162"
            ]
          },
          {
            "id": "chem-8-cd",
            "label": "Cd MP / BP",
            "formula": "Cd: MP $321.1^\\circ\\text{C}$, BP $766.8^\\circ\\text{C}$",
            "cells": [
              "Cd",
              "321.1",
              "766.8"
            ]
          },
          {
            "id": "chem-8-in",
            "label": "In MP / BP",
            "formula": "In: MP $156.6^\\circ\\text{C}$, BP $2027^\\circ\\text{C}$",
            "cells": [
              "In",
              "156.6",
              "2027"
            ]
          },
          {
            "id": "chem-8-sn",
            "label": "Sn MP / BP",
            "formula": "Sn: MP $231.9^\\circ\\text{C}$, BP $2586^\\circ\\text{C}$",
            "cells": [
              "Sn",
              "231.9",
              "2586"
            ]
          },
          {
            "id": "chem-8-sb",
            "label": "Sb MP / BP",
            "formula": "Sb: MP $630.6^\\circ\\text{C}$, BP $1587^\\circ\\text{C}$",
            "cells": [
              "Sb",
              "630.6",
              "1587"
            ]
          },
          {
            "id": "chem-8-te",
            "label": "Te MP / BP",
            "formula": "Te: MP $449.5^\\circ\\text{C}$, BP $987.8^\\circ\\text{C}$",
            "cells": [
              "Te",
              "449.5",
              "987.8"
            ]
          },
          {
            "id": "chem-8-i",
            "label": "I MP / BP",
            "formula": "I: MP $113.7^\\circ\\text{C}$, BP $184.4^\\circ\\text{C}$",
            "cells": [
              "I",
              "113.7",
              "184.4"
            ]
          },
          {
            "id": "chem-8-xe",
            "label": "Xe MP / BP",
            "formula": "Xe: MP $−111.8^\\circ\\text{C}$, BP $−108.1^\\circ\\text{C}$",
            "cells": [
              "Xe",
              "−111.8",
              "−108.1"
            ]
          },
          {
            "id": "chem-8-cs",
            "label": "Cs MP / BP",
            "formula": "Cs: MP $28.44^\\circ\\text{C}$, BP $670.8^\\circ\\text{C}$",
            "cells": [
              "Cs",
              "28.44",
              "670.8"
            ]
          },
          {
            "id": "chem-8-ba",
            "label": "Ba MP / BP",
            "formula": "Ba: MP $725.0^\\circ\\text{C}$, BP $1845^\\circ\\text{C}$",
            "cells": [
              "Ba",
              "725.0",
              "1845"
            ]
          },
          {
            "id": "chem-8-la",
            "label": "La MP / BP",
            "formula": "La: MP $920.0^\\circ\\text{C}$, BP $3464^\\circ\\text{C}$",
            "cells": [
              "La",
              "920.0",
              "3464"
            ]
          },
          {
            "id": "chem-8-ce",
            "label": "Ce MP / BP",
            "formula": "Ce: MP $795^\\circ\\text{C}$, BP $3433^\\circ\\text{C}$",
            "cells": [
              "Ce",
              "795",
              "3433"
            ]
          },
          {
            "id": "chem-8-pr",
            "label": "Pr MP / BP",
            "formula": "Pr: MP $935^\\circ\\text{C}$, BP $3510^\\circ\\text{C}$",
            "cells": [
              "Pr",
              "935",
              "3510"
            ]
          },
          {
            "id": "chem-8-nd",
            "label": "Nd MP / BP",
            "formula": "Nd: MP $1024^\\circ\\text{C}$, BP $3074^\\circ\\text{C}$",
            "cells": [
              "Nd",
              "1024",
              "3074"
            ]
          },
          {
            "id": "chem-8-pm",
            "label": "Pm MP / BP",
            "formula": "Pm: MP $1042^\\circ\\text{C}$, BP $(2730)^\\circ\\text{C}$",
            "cells": [
              "Pm",
              "1042",
              "(2730)"
            ]
          },
          {
            "id": "chem-8-sm",
            "label": "Sm MP / BP",
            "formula": "Sm: MP $1072^\\circ\\text{C}$, BP $1791^\\circ\\text{C}$",
            "cells": [
              "Sm",
              "1072",
              "1791"
            ]
          },
          {
            "id": "chem-8-eu",
            "label": "Eu MP / BP",
            "formula": "Eu: MP $826^\\circ\\text{C}$, BP $1596^\\circ\\text{C}$",
            "cells": [
              "Eu",
              "826",
              "1596"
            ]
          },
          {
            "id": "chem-8-gd",
            "label": "Gd MP / BP",
            "formula": "Gd: MP $1313^\\circ\\text{C}$, BP $3273^\\circ\\text{C}$",
            "cells": [
              "Gd",
              "1313",
              "3273"
            ]
          },
          {
            "id": "chem-8-tb",
            "label": "Tb MP / BP",
            "formula": "Tb: MP $1360^\\circ\\text{C}$, BP $3230^\\circ\\text{C}$",
            "cells": [
              "Tb",
              "1360",
              "3230"
            ]
          },
          {
            "id": "chem-8-dy",
            "label": "Dy MP / BP",
            "formula": "Dy: MP $1410^\\circ\\text{C}$, BP $2567^\\circ\\text{C}$",
            "cells": [
              "Dy",
              "1410",
              "2567"
            ]
          },
          {
            "id": "chem-8-ho",
            "label": "Ho MP / BP",
            "formula": "Ho: MP $1472^\\circ\\text{C}$, BP $2694^\\circ\\text{C}$",
            "cells": [
              "Ho",
              "1472",
              "2694"
            ]
          },
          {
            "id": "chem-8-er",
            "label": "Er MP / BP",
            "formula": "Er: MP $1529^\\circ\\text{C}$, BP $2900^\\circ\\text{C}$",
            "cells": [
              "Er",
              "1529",
              "2900"
            ]
          },
          {
            "id": "chem-8-tm",
            "label": "Tm MP / BP",
            "formula": "Tm: MP $1545^\\circ\\text{C}$, BP $1950^\\circ\\text{C}$",
            "cells": [
              "Tm",
              "1545",
              "1950"
            ]
          },
          {
            "id": "chem-8-yb",
            "label": "Yb MP / BP",
            "formula": "Yb: MP $824^\\circ\\text{C}$, BP $1194^\\circ\\text{C}$",
            "cells": [
              "Yb",
              "824",
              "1194"
            ]
          },
          {
            "id": "chem-8-lu",
            "label": "Lu MP / BP",
            "formula": "Lu: MP $1663^\\circ\\text{C}$, BP $3402^\\circ\\text{C}$",
            "cells": [
              "Lu",
              "1663",
              "3402"
            ]
          },
          {
            "id": "chem-8-hf",
            "label": "Hf MP / BP",
            "formula": "Hf: MP $2233^\\circ\\text{C}$, BP $4600^\\circ\\text{C}$",
            "cells": [
              "Hf",
              "2233",
              "4600"
            ]
          },
          {
            "id": "chem-8-ta",
            "label": "Ta MP / BP",
            "formula": "Ta: MP $3017^\\circ\\text{C}$, BP $5455^\\circ\\text{C}$",
            "cells": [
              "Ta",
              "3017",
              "5455"
            ]
          },
          {
            "id": "chem-8-w",
            "label": "W MP / BP",
            "formula": "W: MP $3414^\\circ\\text{C}$, BP $5555^\\circ\\text{C}$",
            "cells": [
              "W",
              "3414",
              "5555"
            ]
          },
          {
            "id": "chem-8-re",
            "label": "Re MP / BP",
            "formula": "Re: MP $3453^\\circ\\text{C}$, BP $5900^\\circ\\text{C}$",
            "cells": [
              "Re",
              "3453",
              "5900"
            ]
          },
          {
            "id": "chem-8-os",
            "label": "Os MP / BP",
            "formula": "Os: MP $3033^\\circ\\text{C}$, BP $5008^\\circ\\text{C}$",
            "cells": [
              "Os",
              "3033",
              "5008"
            ]
          },
          {
            "id": "chem-8-ir",
            "label": "Ir MP / BP",
            "formula": "Ir: MP $2446^\\circ\\text{C}$, BP $4428^\\circ\\text{C}$",
            "cells": [
              "Ir",
              "2446",
              "4428"
            ]
          },
          {
            "id": "chem-8-pt",
            "label": "Pt MP / BP",
            "formula": "Pt: MP $1768^\\circ\\text{C}$, BP $3825^\\circ\\text{C}$",
            "cells": [
              "Pt",
              "1768",
              "3825"
            ]
          },
          {
            "id": "chem-8-au",
            "label": "Au MP / BP",
            "formula": "Au: MP $1064^\\circ\\text{C}$, BP $2836^\\circ\\text{C}$",
            "cells": [
              "Au",
              "1064",
              "2836"
            ]
          },
          {
            "id": "chem-8-hg",
            "label": "Hg MP / BP",
            "formula": "Hg: MP $−38.83^\\circ\\text{C}$, BP $356.6^\\circ\\text{C}$",
            "cells": [
              "Hg",
              "−38.83",
              "356.6"
            ]
          },
          {
            "id": "chem-8-tl",
            "label": "Tl MP / BP",
            "formula": "Tl: MP $303.8^\\circ\\text{C}$, BP $1473^\\circ\\text{C}$",
            "cells": [
              "Tl",
              "303.8",
              "1473"
            ]
          },
          {
            "id": "chem-8-pb",
            "label": "Pb MP / BP",
            "formula": "Pb: MP $327.5^\\circ\\text{C}$, BP $1749^\\circ\\text{C}$",
            "cells": [
              "Pb",
              "327.5",
              "1749"
            ]
          },
          {
            "id": "chem-8-bi",
            "label": "Bi MP / BP",
            "formula": "Bi: MP $271.4^\\circ\\text{C}$, BP $1564^\\circ\\text{C}$",
            "cells": [
              "Bi",
              "271.4",
              "1564"
            ]
          },
          {
            "id": "chem-8-po",
            "label": "Po MP / BP",
            "formula": "Po: MP $253.8^\\circ\\text{C}$, BP $962.0^\\circ\\text{C}$",
            "cells": [
              "Po",
              "253.8",
              "962.0"
            ]
          },
          {
            "id": "chem-8-at",
            "label": "At MP / BP",
            "formula": "At: MP $301.8^\\circ\\text{C}$, BP $336.8^\\circ\\text{C}$",
            "cells": [
              "At",
              "301.8",
              "336.8"
            ]
          },
          {
            "id": "chem-8-rn",
            "label": "Rn MP / BP",
            "formula": "Rn: MP $−71.15^\\circ\\text{C}$, BP $−61.85^\\circ\\text{C}$",
            "cells": [
              "Rn",
              "−71.15",
              "−61.85"
            ]
          },
          {
            "id": "chem-8-fr",
            "label": "Fr MP / BP",
            "formula": "Fr: MP $27.00^\\circ\\text{C}$, BP $676.8^\\circ\\text{C}$",
            "cells": [
              "Fr",
              "27.00",
              "676.8"
            ]
          },
          {
            "id": "chem-8-ra",
            "label": "Ra MP / BP",
            "formula": "Ra: MP $699.8^\\circ\\text{C}$, BP $1140^\\circ\\text{C}$",
            "cells": [
              "Ra",
              "699.8",
              "1140"
            ]
          },
          {
            "id": "chem-8-ac",
            "label": "Ac MP / BP",
            "formula": "Ac: MP $1050^\\circ\\text{C}$, BP $3200^\\circ\\text{C}$",
            "cells": [
              "Ac",
              "1050",
              "3200"
            ]
          },
          {
            "id": "chem-8-th",
            "label": "Th MP / BP",
            "formula": "Th: MP $1750^\\circ\\text{C}$, BP $4788^\\circ\\text{C}$",
            "cells": [
              "Th",
              "1750",
              "4788"
            ]
          },
          {
            "id": "chem-8-pa",
            "label": "Pa MP / BP",
            "formula": "Pa: MP $1572^\\circ\\text{C}$, BP $(4000)^\\circ\\text{C}$",
            "cells": [
              "Pa",
              "1572",
              "(4000)"
            ]
          },
          {
            "id": "chem-8-u",
            "label": "U MP / BP",
            "formula": "U: MP $1135^\\circ\\text{C}$, BP $3818^\\circ\\text{C}$",
            "cells": [
              "U",
              "1135",
              "3818"
            ]
          },
          {
            "id": "chem-8-np",
            "label": "Np MP / BP",
            "formula": "Np: MP $637^\\circ\\text{C}$, BP $(3900)^\\circ\\text{C}$",
            "cells": [
              "Np",
              "637",
              "(3900)"
            ]
          },
          {
            "id": "chem-8-pu",
            "label": "Pu MP / BP",
            "formula": "Pu: MP $640^\\circ\\text{C}$, BP $3230^\\circ\\text{C}$",
            "cells": [
              "Pu",
              "640",
              "3230"
            ]
          },
          {
            "id": "chem-8-am",
            "label": "Am MP / BP",
            "formula": "Am: MP $1176^\\circ\\text{C}$, BP $(2067)^\\circ\\text{C}$",
            "cells": [
              "Am",
              "1176",
              "(2067)"
            ]
          },
          {
            "id": "chem-8-cm",
            "label": "Cm MP / BP",
            "formula": "Cm: MP $1340^\\circ\\text{C}$, BP $3110^\\circ\\text{C}$",
            "cells": [
              "Cm",
              "1340",
              "3110"
            ]
          },
          {
            "id": "chem-8-bk",
            "label": "Bk MP / BP",
            "formula": "Bk: MP $986^\\circ\\text{C}$, BP $(2623)^\\circ\\text{C}$",
            "cells": [
              "Bk",
              "986",
              "(2623)"
            ]
          },
          {
            "id": "chem-8-cf",
            "label": "Cf MP / BP",
            "formula": "Cf: MP $900^\\circ\\text{C}$, BP $—^\\circ\\text{C}$",
            "cells": [
              "Cf",
              "900",
              "—"
            ]
          },
          {
            "id": "chem-8-es",
            "label": "Es MP / BP",
            "formula": "Es: MP $(860)^\\circ\\text{C}$, BP $—^\\circ\\text{C}$",
            "cells": [
              "Es",
              "(860)",
              "—"
            ]
          },
          {
            "id": "chem-8-md",
            "label": "Md MP / BP",
            "formula": "Md: MP $827^\\circ\\text{C}$, BP $—^\\circ\\text{C}$",
            "cells": [
              "Md",
              "827",
              "—"
            ]
          }
        ]
      },
      {
        "id": "chem-s9",
        "title": "9. First ionization energy, electron affinity and electronegativity",
        "display": "table",
        "columns": [
          "El.",
          "IE₁ / kJ mol⁻¹",
          "EA / kJ mol⁻¹",
          "EN"
        ],
        "items": [
          {
            "id": "chem-9-h",
            "label": "H IE₁ / EA / EN",
            "formula": "H: $\\text{IE}_1 = 1312$, $\\text{EA} = −73\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "H",
              "1312",
              "−73",
              "2.2"
            ]
          },
          {
            "id": "chem-9-he",
            "label": "He IE₁ / EA / EN",
            "formula": "He: $\\text{IE}_1 = 2372$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "He",
              "2372",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-li",
            "label": "Li IE₁ / EA / EN",
            "formula": "Li: $\\text{IE}_1 = 520$, $\\text{EA} = −60\\text{ kJ mol}^{-1}$, $\\chi = 1.0$",
            "cells": [
              "Li",
              "520",
              "−60",
              "1.0"
            ]
          },
          {
            "id": "chem-9-be",
            "label": "Be IE₁ / EA / EN",
            "formula": "Be: $\\text{IE}_1 = 900$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.6$",
            "cells": [
              "Be",
              "900",
              "—",
              "1.6"
            ]
          },
          {
            "id": "chem-9-b",
            "label": "B IE₁ / EA / EN",
            "formula": "B: $\\text{IE}_1 = 801$, $\\text{EA} = −27\\text{ kJ mol}^{-1}$, $\\chi = 2.0$",
            "cells": [
              "B",
              "801",
              "−27",
              "2.0"
            ]
          },
          {
            "id": "chem-9-c",
            "label": "C IE₁ / EA / EN",
            "formula": "C: $\\text{IE}_1 = 1086$, $\\text{EA} = −122\\text{ kJ mol}^{-1}$, $\\chi = 2.6$",
            "cells": [
              "C",
              "1086",
              "−122",
              "2.6"
            ]
          },
          {
            "id": "chem-9-n",
            "label": "N IE₁ / EA / EN",
            "formula": "N: $\\text{IE}_1 = 1402$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 3.0$",
            "cells": [
              "N",
              "1402",
              "—",
              "3.0"
            ]
          },
          {
            "id": "chem-9-o",
            "label": "O IE₁ / EA / EN",
            "formula": "O: $\\text{IE}_1 = 1314$, $\\text{EA} = −141 (+753)\\text{ kJ mol}^{-1}$, $\\chi = 3.4$",
            "cells": [
              "O",
              "1314",
              "−141 (+753)",
              "3.4"
            ]
          },
          {
            "id": "chem-9-f",
            "label": "F IE₁ / EA / EN",
            "formula": "F: $\\text{IE}_1 = 1681$, $\\text{EA} = −328\\text{ kJ mol}^{-1}$, $\\chi = 4.0$",
            "cells": [
              "F",
              "1681",
              "−328",
              "4.0"
            ]
          },
          {
            "id": "chem-9-ne",
            "label": "Ne IE₁ / EA / EN",
            "formula": "Ne: $\\text{IE}_1 = 2081$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Ne",
              "2081",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-na",
            "label": "Na IE₁ / EA / EN",
            "formula": "Na: $\\text{IE}_1 = 496$, $\\text{EA} = −53\\text{ kJ mol}^{-1}$, $\\chi = 0.9$",
            "cells": [
              "Na",
              "496",
              "−53",
              "0.9"
            ]
          },
          {
            "id": "chem-9-mg",
            "label": "Mg IE₁ / EA / EN",
            "formula": "Mg: $\\text{IE}_1 = 738$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Mg",
              "738",
              "—",
              "1.3"
            ]
          },
          {
            "id": "chem-9-al",
            "label": "Al IE₁ / EA / EN",
            "formula": "Al: $\\text{IE}_1 = 578$, $\\text{EA} = −42\\text{ kJ mol}^{-1}$, $\\chi = 1.6$",
            "cells": [
              "Al",
              "578",
              "−42",
              "1.6"
            ]
          },
          {
            "id": "chem-9-si",
            "label": "Si IE₁ / EA / EN",
            "formula": "Si: $\\text{IE}_1 = 787$, $\\text{EA} = −134\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Si",
              "787",
              "−134",
              "1.9"
            ]
          },
          {
            "id": "chem-9-p",
            "label": "P IE₁ / EA / EN",
            "formula": "P: $\\text{IE}_1 = 1012$, $\\text{EA} = −72\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "P",
              "1012",
              "−72",
              "2.2"
            ]
          },
          {
            "id": "chem-9-s",
            "label": "S IE₁ / EA / EN",
            "formula": "S: $\\text{IE}_1 = 1000$, $\\text{EA} = −200 (+545)\\text{ kJ mol}^{-1}$, $\\chi = 2.6$",
            "cells": [
              "S",
              "1000",
              "−200 (+545)",
              "2.6"
            ]
          },
          {
            "id": "chem-9-cl",
            "label": "Cl IE₁ / EA / EN",
            "formula": "Cl: $\\text{IE}_1 = 1251$, $\\text{EA} = −349\\text{ kJ mol}^{-1}$, $\\chi = 3.2$",
            "cells": [
              "Cl",
              "1251",
              "−349",
              "3.2"
            ]
          },
          {
            "id": "chem-9-ar",
            "label": "Ar IE₁ / EA / EN",
            "formula": "Ar: $\\text{IE}_1 = 1520$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Ar",
              "1520",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-k",
            "label": "K IE₁ / EA / EN",
            "formula": "K: $\\text{IE}_1 = 419$, $\\text{EA} = −48\\text{ kJ mol}^{-1}$, $\\chi = 0.8$",
            "cells": [
              "K",
              "419",
              "−48",
              "0.8"
            ]
          },
          {
            "id": "chem-9-ca",
            "label": "Ca IE₁ / EA / EN",
            "formula": "Ca: $\\text{IE}_1 = 590$, $\\text{EA} = −2\\text{ kJ mol}^{-1}$, $\\chi = 1.0$",
            "cells": [
              "Ca",
              "590",
              "−2",
              "1.0"
            ]
          },
          {
            "id": "chem-9-sc",
            "label": "Sc IE₁ / EA / EN",
            "formula": "Sc: $\\text{IE}_1 = 633$, $\\text{EA} = −18\\text{ kJ mol}^{-1}$, $\\chi = 1.4$",
            "cells": [
              "Sc",
              "633",
              "−18",
              "1.4"
            ]
          },
          {
            "id": "chem-9-ti",
            "label": "Ti IE₁ / EA / EN",
            "formula": "Ti: $\\text{IE}_1 = 659$, $\\text{EA} = −8\\text{ kJ mol}^{-1}$, $\\chi = 1.5$",
            "cells": [
              "Ti",
              "659",
              "−8",
              "1.5"
            ]
          },
          {
            "id": "chem-9-v",
            "label": "V IE₁ / EA / EN",
            "formula": "V: $\\text{IE}_1 = 651$, $\\text{EA} = −51\\text{ kJ mol}^{-1}$, $\\chi = 1.6$",
            "cells": [
              "V",
              "651",
              "−51",
              "1.6"
            ]
          },
          {
            "id": "chem-9-cr",
            "label": "Cr IE₁ / EA / EN",
            "formula": "Cr: $\\text{IE}_1 = 653$, $\\text{EA} = −64\\text{ kJ mol}^{-1}$, $\\chi = 1.7$",
            "cells": [
              "Cr",
              "653",
              "−64",
              "1.7"
            ]
          },
          {
            "id": "chem-9-mn",
            "label": "Mn IE₁ / EA / EN",
            "formula": "Mn: $\\text{IE}_1 = 717$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.6$",
            "cells": [
              "Mn",
              "717",
              "—",
              "1.6"
            ]
          },
          {
            "id": "chem-9-fe",
            "label": "Fe IE₁ / EA / EN",
            "formula": "Fe: $\\text{IE}_1 = 762$, $\\text{EA} = −15\\text{ kJ mol}^{-1}$, $\\chi = 1.8$",
            "cells": [
              "Fe",
              "762",
              "−15",
              "1.8"
            ]
          },
          {
            "id": "chem-9-co",
            "label": "Co IE₁ / EA / EN",
            "formula": "Co: $\\text{IE}_1 = 760$, $\\text{EA} = −64\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Co",
              "760",
              "−64",
              "1.9"
            ]
          },
          {
            "id": "chem-9-ni",
            "label": "Ni IE₁ / EA / EN",
            "formula": "Ni: $\\text{IE}_1 = 737$, $\\text{EA} = −112\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Ni",
              "737",
              "−112",
              "1.9"
            ]
          },
          {
            "id": "chem-9-cu",
            "label": "Cu IE₁ / EA / EN",
            "formula": "Cu: $\\text{IE}_1 = 745$, $\\text{EA} = −119\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Cu",
              "745",
              "−119",
              "1.9"
            ]
          },
          {
            "id": "chem-9-zn",
            "label": "Zn IE₁ / EA / EN",
            "formula": "Zn: $\\text{IE}_1 = 906$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.6$",
            "cells": [
              "Zn",
              "906",
              "—",
              "1.6"
            ]
          },
          {
            "id": "chem-9-ga",
            "label": "Ga IE₁ / EA / EN",
            "formula": "Ga: $\\text{IE}_1 = 579$, $\\text{EA} = −41\\text{ kJ mol}^{-1}$, $\\chi = 1.8$",
            "cells": [
              "Ga",
              "579",
              "−41",
              "1.8"
            ]
          },
          {
            "id": "chem-9-ge",
            "label": "Ge IE₁ / EA / EN",
            "formula": "Ge: $\\text{IE}_1 = 762$, $\\text{EA} = −119\\text{ kJ mol}^{-1}$, $\\chi = 2.0$",
            "cells": [
              "Ge",
              "762",
              "−119",
              "2.0"
            ]
          },
          {
            "id": "chem-9-as",
            "label": "As IE₁ / EA / EN",
            "formula": "As: $\\text{IE}_1 = 944$, $\\text{EA} = −78\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "As",
              "944",
              "−78",
              "2.2"
            ]
          },
          {
            "id": "chem-9-se",
            "label": "Se IE₁ / EA / EN",
            "formula": "Se: $\\text{IE}_1 = 941$, $\\text{EA} = −195\\text{ kJ mol}^{-1}$, $\\chi = 2.6$",
            "cells": [
              "Se",
              "941",
              "−195",
              "2.6"
            ]
          },
          {
            "id": "chem-9-br",
            "label": "Br IE₁ / EA / EN",
            "formula": "Br: $\\text{IE}_1 = 1140$, $\\text{EA} = −325\\text{ kJ mol}^{-1}$, $\\chi = 3.0$",
            "cells": [
              "Br",
              "1140",
              "−325",
              "3.0"
            ]
          },
          {
            "id": "chem-9-kr",
            "label": "Kr IE₁ / EA / EN",
            "formula": "Kr: $\\text{IE}_1 = 1351$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Kr",
              "1351",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-rb",
            "label": "Rb IE₁ / EA / EN",
            "formula": "Rb: $\\text{IE}_1 = 403$, $\\text{EA} = −47\\text{ kJ mol}^{-1}$, $\\chi = 0.8$",
            "cells": [
              "Rb",
              "403",
              "−47",
              "0.8"
            ]
          },
          {
            "id": "chem-9-sr",
            "label": "Sr IE₁ / EA / EN",
            "formula": "Sr: $\\text{IE}_1 = 549$, $\\text{EA} = −5\\text{ kJ mol}^{-1}$, $\\chi = 1.0$",
            "cells": [
              "Sr",
              "549",
              "−5",
              "1.0"
            ]
          },
          {
            "id": "chem-9-y",
            "label": "Y IE₁ / EA / EN",
            "formula": "Y: $\\text{IE}_1 = 600$, $\\text{EA} = −30\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Y",
              "600",
              "−30",
              "1.2"
            ]
          },
          {
            "id": "chem-9-zr",
            "label": "Zr IE₁ / EA / EN",
            "formula": "Zr: $\\text{IE}_1 = 640$, $\\text{EA} = −41\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Zr",
              "640",
              "−41",
              "1.3"
            ]
          },
          {
            "id": "chem-9-nb",
            "label": "Nb IE₁ / EA / EN",
            "formula": "Nb: $\\text{IE}_1 = 652$, $\\text{EA} = −88\\text{ kJ mol}^{-1}$, $\\chi = 1.6$",
            "cells": [
              "Nb",
              "652",
              "−88",
              "1.6"
            ]
          },
          {
            "id": "chem-9-mo",
            "label": "Mo IE₁ / EA / EN",
            "formula": "Mo: $\\text{IE}_1 = 684$, $\\text{EA} = −72\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "Mo",
              "684",
              "−72",
              "2.2"
            ]
          },
          {
            "id": "chem-9-tc",
            "label": "Tc IE₁ / EA / EN",
            "formula": "Tc: $\\text{IE}_1 = 702$, $\\text{EA} = −53\\text{ kJ mol}^{-1}$, $\\chi = 2.1$",
            "cells": [
              "Tc",
              "702",
              "−53",
              "2.1"
            ]
          },
          {
            "id": "chem-9-ru",
            "label": "Ru IE₁ / EA / EN",
            "formula": "Ru: $\\text{IE}_1 = 710$, $\\text{EA} = −101\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "Ru",
              "710",
              "−101",
              "2.2"
            ]
          },
          {
            "id": "chem-9-rh",
            "label": "Rh IE₁ / EA / EN",
            "formula": "Rh: $\\text{IE}_1 = 720$, $\\text{EA} = −110\\text{ kJ mol}^{-1}$, $\\chi = 2.3$",
            "cells": [
              "Rh",
              "720",
              "−110",
              "2.3"
            ]
          },
          {
            "id": "chem-9-pd",
            "label": "Pd IE₁ / EA / EN",
            "formula": "Pd: $\\text{IE}_1 = 804$, $\\text{EA} = −54\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "Pd",
              "804",
              "−54",
              "2.2"
            ]
          },
          {
            "id": "chem-9-ag",
            "label": "Ag IE₁ / EA / EN",
            "formula": "Ag: $\\text{IE}_1 = 731$, $\\text{EA} = −126\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Ag",
              "731",
              "−126",
              "1.9"
            ]
          },
          {
            "id": "chem-9-cd",
            "label": "Cd IE₁ / EA / EN",
            "formula": "Cd: $\\text{IE}_1 = 868$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.7$",
            "cells": [
              "Cd",
              "868",
              "—",
              "1.7"
            ]
          },
          {
            "id": "chem-9-in",
            "label": "In IE₁ / EA / EN",
            "formula": "In: $\\text{IE}_1 = 558$, $\\text{EA} = −29\\text{ kJ mol}^{-1}$, $\\chi = 1.8$",
            "cells": [
              "In",
              "558",
              "−29",
              "1.8"
            ]
          },
          {
            "id": "chem-9-sn",
            "label": "Sn IE₁ / EA / EN",
            "formula": "Sn: $\\text{IE}_1 = 709$, $\\text{EA} = −107\\text{ kJ mol}^{-1}$, $\\chi = 2.0$",
            "cells": [
              "Sn",
              "709",
              "−107",
              "2.0"
            ]
          },
          {
            "id": "chem-9-sb",
            "label": "Sb IE₁ / EA / EN",
            "formula": "Sb: $\\text{IE}_1 = 831$, $\\text{EA} = −101\\text{ kJ mol}^{-1}$, $\\chi = 2.0$",
            "cells": [
              "Sb",
              "831",
              "−101",
              "2.0"
            ]
          },
          {
            "id": "chem-9-te",
            "label": "Te IE₁ / EA / EN",
            "formula": "Te: $\\text{IE}_1 = 869$, $\\text{EA} = −190\\text{ kJ mol}^{-1}$, $\\chi = 2.1$",
            "cells": [
              "Te",
              "869",
              "−190",
              "2.1"
            ]
          },
          {
            "id": "chem-9-i",
            "label": "I IE₁ / EA / EN",
            "formula": "I: $\\text{IE}_1 = 1008$, $\\text{EA} = −295\\text{ kJ mol}^{-1}$, $\\chi = 2.7$",
            "cells": [
              "I",
              "1008",
              "−295",
              "2.7"
            ]
          },
          {
            "id": "chem-9-xe",
            "label": "Xe IE₁ / EA / EN",
            "formula": "Xe: $\\text{IE}_1 = 1170$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Xe",
              "1170",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-cs",
            "label": "Cs IE₁ / EA / EN",
            "formula": "Cs: $\\text{IE}_1 = 376$, $\\text{EA} = −46\\text{ kJ mol}^{-1}$, $\\chi = 0.8$",
            "cells": [
              "Cs",
              "376",
              "−46",
              "0.8"
            ]
          },
          {
            "id": "chem-9-ba",
            "label": "Ba IE₁ / EA / EN",
            "formula": "Ba: $\\text{IE}_1 = 503$, $\\text{EA} = −14\\text{ kJ mol}^{-1}$, $\\chi = 0.9$",
            "cells": [
              "Ba",
              "503",
              "−14",
              "0.9"
            ]
          },
          {
            "id": "chem-9-la",
            "label": "La IE₁ / EA / EN",
            "formula": "La: $\\text{IE}_1 = 538$, $\\text{EA} = −45\\text{ kJ mol}^{-1}$, $\\chi = 1.1$",
            "cells": [
              "La",
              "538",
              "−45",
              "1.1"
            ]
          },
          {
            "id": "chem-9-ce",
            "label": "Ce IE₁ / EA / EN",
            "formula": "Ce: $\\text{IE}_1 = 534$, $\\text{EA} = −63\\text{ kJ mol}^{-1}$, $\\chi = 1.1$",
            "cells": [
              "Ce",
              "534",
              "−63",
              "1.1"
            ]
          },
          {
            "id": "chem-9-pr",
            "label": "Pr IE₁ / EA / EN",
            "formula": "Pr: $\\text{IE}_1 = 528$, $\\text{EA} = −93\\text{ kJ mol}^{-1}$, $\\chi = 1.1$",
            "cells": [
              "Pr",
              "528",
              "−93",
              "1.1"
            ]
          },
          {
            "id": "chem-9-nd",
            "label": "Nd IE₁ / EA / EN",
            "formula": "Nd: $\\text{IE}_1 = 533$, $\\text{EA} = −185\\text{ kJ mol}^{-1}$, $\\chi = 1.1$",
            "cells": [
              "Nd",
              "533",
              "−185",
              "1.1"
            ]
          },
          {
            "id": "chem-9-pm",
            "label": "Pm IE₁ / EA / EN",
            "formula": "Pm: $\\text{IE}_1 = 539$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Pm",
              "539",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-sm",
            "label": "Sm IE₁ / EA / EN",
            "formula": "Sm: $\\text{IE}_1 = 545$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Sm",
              "545",
              "—",
              "1.2"
            ]
          },
          {
            "id": "chem-9-eu",
            "label": "Eu IE₁ / EA / EN",
            "formula": "Eu: $\\text{IE}_1 = 547$, $\\text{EA} = −83\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Eu",
              "547",
              "−83",
              "—"
            ]
          },
          {
            "id": "chem-9-gd",
            "label": "Gd IE₁ / EA / EN",
            "formula": "Gd: $\\text{IE}_1 = 593$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Gd",
              "593",
              "—",
              "1.2"
            ]
          },
          {
            "id": "chem-9-tb",
            "label": "Tb IE₁ / EA / EN",
            "formula": "Tb: $\\text{IE}_1 = 566$, $\\text{EA} = −112\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Tb",
              "566",
              "−112",
              "1.2"
            ]
          },
          {
            "id": "chem-9-dy",
            "label": "Dy IE₁ / EA / EN",
            "formula": "Dy: $\\text{IE}_1 = 573$, $\\text{EA} = < 0\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Dy",
              "573",
              "< 0",
              "1.2"
            ]
          },
          {
            "id": "chem-9-ho",
            "label": "Ho IE₁ / EA / EN",
            "formula": "Ho: $\\text{IE}_1 = 581$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Ho",
              "581",
              "—",
              "1.2"
            ]
          },
          {
            "id": "chem-9-er",
            "label": "Er IE₁ / EA / EN",
            "formula": "Er: $\\text{IE}_1 = 589$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.2$",
            "cells": [
              "Er",
              "589",
              "—",
              "1.2"
            ]
          },
          {
            "id": "chem-9-tm",
            "label": "Tm IE₁ / EA / EN",
            "formula": "Tm: $\\text{IE}_1 = 597$, $\\text{EA} = −99\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Tm",
              "597",
              "−99",
              "1.3"
            ]
          },
          {
            "id": "chem-9-yb",
            "label": "Yb IE₁ / EA / EN",
            "formula": "Yb: $\\text{IE}_1 = 603$, $\\text{EA} = 2\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Yb",
              "603",
              "2",
              "—"
            ]
          },
          {
            "id": "chem-9-lu",
            "label": "Lu IE₁ / EA / EN",
            "formula": "Lu: $\\text{IE}_1 = 524$, $\\text{EA} = −33\\text{ kJ mol}^{-1}$, $\\chi = 1.0$",
            "cells": [
              "Lu",
              "524",
              "−33",
              "1.0"
            ]
          },
          {
            "id": "chem-9-hf",
            "label": "Hf IE₁ / EA / EN",
            "formula": "Hf: $\\text{IE}_1 = 659$, $\\text{EA} = −1\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Hf",
              "659",
              "−1",
              "1.3"
            ]
          },
          {
            "id": "chem-9-ta",
            "label": "Ta IE₁ / EA / EN",
            "formula": "Ta: $\\text{IE}_1 = 728$, $\\text{EA} = −31\\text{ kJ mol}^{-1}$, $\\chi = 1.5$",
            "cells": [
              "Ta",
              "728",
              "−31",
              "1.5"
            ]
          },
          {
            "id": "chem-9-w",
            "label": "W IE₁ / EA / EN",
            "formula": "W: $\\text{IE}_1 = 759$, $\\text{EA} = −79\\text{ kJ mol}^{-1}$, $\\chi = 1.7$",
            "cells": [
              "W",
              "759",
              "−79",
              "1.7"
            ]
          },
          {
            "id": "chem-9-re",
            "label": "Re IE₁ / EA / EN",
            "formula": "Re: $\\text{IE}_1 = 756$, $\\text{EA} = −14\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Re",
              "756",
              "−14",
              "1.9"
            ]
          },
          {
            "id": "chem-9-os",
            "label": "Os IE₁ / EA / EN",
            "formula": "Os: $\\text{IE}_1 = 814$, $\\text{EA} = −106\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "Os",
              "814",
              "−106",
              "2.2"
            ]
          },
          {
            "id": "chem-9-ir",
            "label": "Ir IE₁ / EA / EN",
            "formula": "Ir: $\\text{IE}_1 = 865$, $\\text{EA} = −151\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "Ir",
              "865",
              "−151",
              "2.2"
            ]
          },
          {
            "id": "chem-9-pt",
            "label": "Pt IE₁ / EA / EN",
            "formula": "Pt: $\\text{IE}_1 = 864$, $\\text{EA} = −205\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "Pt",
              "864",
              "−205",
              "2.2"
            ]
          },
          {
            "id": "chem-9-au",
            "label": "Au IE₁ / EA / EN",
            "formula": "Au: $\\text{IE}_1 = 890$, $\\text{EA} = −223\\text{ kJ mol}^{-1}$, $\\chi = 2.4$",
            "cells": [
              "Au",
              "890",
              "−223",
              "2.4"
            ]
          },
          {
            "id": "chem-9-hg",
            "label": "Hg IE₁ / EA / EN",
            "formula": "Hg: $\\text{IE}_1 = 1007$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Hg",
              "1007",
              "—",
              "1.9"
            ]
          },
          {
            "id": "chem-9-tl",
            "label": "Tl IE₁ / EA / EN",
            "formula": "Tl: $\\text{IE}_1 = 589$, $\\text{EA} = −36\\text{ kJ mol}^{-1}$, $\\chi = 1.8$",
            "cells": [
              "Tl",
              "589",
              "−36",
              "1.8"
            ]
          },
          {
            "id": "chem-9-pb",
            "label": "Pb IE₁ / EA / EN",
            "formula": "Pb: $\\text{IE}_1 = 716$, $\\text{EA} = −35\\text{ kJ mol}^{-1}$, $\\chi = 1.8$",
            "cells": [
              "Pb",
              "716",
              "−35",
              "1.8"
            ]
          },
          {
            "id": "chem-9-bi",
            "label": "Bi IE₁ / EA / EN",
            "formula": "Bi: $\\text{IE}_1 = 703$, $\\text{EA} = −91\\text{ kJ mol}^{-1}$, $\\chi = 1.9$",
            "cells": [
              "Bi",
              "703",
              "−91",
              "1.9"
            ]
          },
          {
            "id": "chem-9-po",
            "label": "Po IE₁ / EA / EN",
            "formula": "Po: $\\text{IE}_1 = 812$, $\\text{EA} = −183\\text{ kJ mol}^{-1}$, $\\chi = 2.0$",
            "cells": [
              "Po",
              "812",
              "−183",
              "2.0"
            ]
          },
          {
            "id": "chem-9-at",
            "label": "At IE₁ / EA / EN",
            "formula": "At: $\\text{IE}_1 = —$, $\\text{EA} = −270\\text{ kJ mol}^{-1}$, $\\chi = 2.2$",
            "cells": [
              "At",
              "—",
              "−270",
              "2.2"
            ]
          },
          {
            "id": "chem-9-rn",
            "label": "Rn IE₁ / EA / EN",
            "formula": "Rn: $\\text{IE}_1 = 1037$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Rn",
              "1037",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-fr",
            "label": "Fr IE₁ / EA / EN",
            "formula": "Fr: $\\text{IE}_1 = 393$, $\\text{EA} = −47\\text{ kJ mol}^{-1}$, $\\chi = 0.7$",
            "cells": [
              "Fr",
              "393",
              "−47",
              "0.7"
            ]
          },
          {
            "id": "chem-9-ra",
            "label": "Ra IE₁ / EA / EN",
            "formula": "Ra: $\\text{IE}_1 = 509$, $\\text{EA} = −10\\text{ kJ mol}^{-1}$, $\\chi = 0.9$",
            "cells": [
              "Ra",
              "509",
              "−10",
              "0.9"
            ]
          },
          {
            "id": "chem-9-ac",
            "label": "Ac IE₁ / EA / EN",
            "formula": "Ac: $\\text{IE}_1 = 499$, $\\text{EA} = −34\\text{ kJ mol}^{-1}$, $\\chi = 1.1$",
            "cells": [
              "Ac",
              "499",
              "−34",
              "1.1"
            ]
          },
          {
            "id": "chem-9-th",
            "label": "Th IE₁ / EA / EN",
            "formula": "Th: $\\text{IE}_1 = 609$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Th",
              "609",
              "—",
              "1.3"
            ]
          },
          {
            "id": "chem-9-pa",
            "label": "Pa IE₁ / EA / EN",
            "formula": "Pa: $\\text{IE}_1 = 568$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.5$",
            "cells": [
              "Pa",
              "568",
              "—",
              "1.5"
            ]
          },
          {
            "id": "chem-9-u",
            "label": "U IE₁ / EA / EN",
            "formula": "U: $\\text{IE}_1 = 598$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.7$",
            "cells": [
              "U",
              "598",
              "—",
              "1.7"
            ]
          },
          {
            "id": "chem-9-np",
            "label": "Np IE₁ / EA / EN",
            "formula": "Np: $\\text{IE}_1 = 605$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Np",
              "605",
              "—",
              "1.3"
            ]
          },
          {
            "id": "chem-9-pu",
            "label": "Pu IE₁ / EA / EN",
            "formula": "Pu: $\\text{IE}_1 = 581$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = 1.3$",
            "cells": [
              "Pu",
              "581",
              "—",
              "1.3"
            ]
          },
          {
            "id": "chem-9-am",
            "label": "Am IE₁ / EA / EN",
            "formula": "Am: $\\text{IE}_1 = 576$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Am",
              "576",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-cm",
            "label": "Cm IE₁ / EA / EN",
            "formula": "Cm: $\\text{IE}_1 = 578$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Cm",
              "578",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-bk",
            "label": "Bk IE₁ / EA / EN",
            "formula": "Bk: $\\text{IE}_1 = 598$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Bk",
              "598",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-cf",
            "label": "Cf IE₁ / EA / EN",
            "formula": "Cf: $\\text{IE}_1 = 606$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Cf",
              "606",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-es",
            "label": "Es IE₁ / EA / EN",
            "formula": "Es: $\\text{IE}_1 = 619$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Es",
              "619",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-fm",
            "label": "Fm IE₁ / EA / EN",
            "formula": "Fm: $\\text{IE}_1 = 627$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Fm",
              "627",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-md",
            "label": "Md IE₁ / EA / EN",
            "formula": "Md: $\\text{IE}_1 = 635$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Md",
              "635",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-no",
            "label": "No IE₁ / EA / EN",
            "formula": "No: $\\text{IE}_1 = 642$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "No",
              "642",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-9-lr",
            "label": "Lr IE₁ / EA / EN",
            "formula": "Lr: $\\text{IE}_1 = 473$, $\\text{EA} = —\\text{ kJ mol}^{-1}$, $\\chi = —$",
            "cells": [
              "Lr",
              "473",
              "—",
              "—"
            ]
          }
        ]
      },
      {
        "id": "chem-s10",
        "title": "10. Atomic and ionic radii of the elements",
        "note": "Values for atomic radii are covalent radii, in $10^{-12}\\text{ m}$.",
        "display": "table",
        "columns": [
          "El.",
          "Atomic r / pm",
          "Ionic r / pm (charge)"
        ],
        "items": [
          {
            "id": "chem-10-h",
            "label": "H atomic & ionic radii",
            "formula": "H: $r_{\\text{atom}} = 32\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "H",
              "32",
              "—"
            ]
          },
          {
            "id": "chem-10-he",
            "label": "He atomic & ionic radii",
            "formula": "He: $r_{\\text{atom}} = 37\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "He",
              "37",
              "—"
            ]
          },
          {
            "id": "chem-10-li",
            "label": "Li atomic & ionic radii",
            "formula": "Li: $r_{\\text{atom}} = 130\\text{ pm}$, $r_{\\text{ion}} = 76 (1+)$",
            "cells": [
              "Li",
              "130",
              "76 (1+)"
            ]
          },
          {
            "id": "chem-10-be",
            "label": "Be atomic & ionic radii",
            "formula": "Be: $r_{\\text{atom}} = 99\\text{ pm}$, $r_{\\text{ion}} = 45 (2+)$",
            "cells": [
              "Be",
              "99",
              "45 (2+)"
            ]
          },
          {
            "id": "chem-10-b",
            "label": "B atomic & ionic radii",
            "formula": "B: $r_{\\text{atom}} = 84\\text{ pm}$, $r_{\\text{ion}} = 27 (3+)$",
            "cells": [
              "B",
              "84",
              "27 (3+)"
            ]
          },
          {
            "id": "chem-10-c",
            "label": "C atomic & ionic radii",
            "formula": "C: $r_{\\text{atom}} = 75\\text{ pm}$, $r_{\\text{ion}} = 16 (4+)$",
            "cells": [
              "C",
              "75",
              "16 (4+)"
            ]
          },
          {
            "id": "chem-10-n",
            "label": "N atomic & ionic radii",
            "formula": "N: $r_{\\text{atom}} = 71\\text{ pm}$, $r_{\\text{ion}} = 146 (3−)$",
            "cells": [
              "N",
              "71",
              "146 (3−)"
            ]
          },
          {
            "id": "chem-10-o",
            "label": "O atomic & ionic radii",
            "formula": "O: $r_{\\text{atom}} = 64\\text{ pm}$, $r_{\\text{ion}} = 140 (2−)$",
            "cells": [
              "O",
              "64",
              "140 (2−)"
            ]
          },
          {
            "id": "chem-10-f",
            "label": "F atomic & ionic radii",
            "formula": "F: $r_{\\text{atom}} = 60\\text{ pm}$, $r_{\\text{ion}} = 133 (1−)$",
            "cells": [
              "F",
              "60",
              "133 (1−)"
            ]
          },
          {
            "id": "chem-10-ne",
            "label": "Ne atomic & ionic radii",
            "formula": "Ne: $r_{\\text{atom}} = 62\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Ne",
              "62",
              "—"
            ]
          },
          {
            "id": "chem-10-na",
            "label": "Na atomic & ionic radii",
            "formula": "Na: $r_{\\text{atom}} = 160\\text{ pm}$, $r_{\\text{ion}} = 102 (1+)$",
            "cells": [
              "Na",
              "160",
              "102 (1+)"
            ]
          },
          {
            "id": "chem-10-mg",
            "label": "Mg atomic & ionic radii",
            "formula": "Mg: $r_{\\text{atom}} = 140\\text{ pm}$, $r_{\\text{ion}} = 72 (2+)$",
            "cells": [
              "Mg",
              "140",
              "72 (2+)"
            ]
          },
          {
            "id": "chem-10-al",
            "label": "Al atomic & ionic radii",
            "formula": "Al: $r_{\\text{atom}} = 124\\text{ pm}$, $r_{\\text{ion}} = 54 (3+)$",
            "cells": [
              "Al",
              "124",
              "54 (3+)"
            ]
          },
          {
            "id": "chem-10-si",
            "label": "Si atomic & ionic radii",
            "formula": "Si: $r_{\\text{atom}} = 114\\text{ pm}$, $r_{\\text{ion}} = 40 (4+)$",
            "cells": [
              "Si",
              "114",
              "40 (4+)"
            ]
          },
          {
            "id": "chem-10-p",
            "label": "P atomic & ionic radii",
            "formula": "P: $r_{\\text{atom}} = 109\\text{ pm}$, $r_{\\text{ion}} = 38 (5+)$",
            "cells": [
              "P",
              "109",
              "38 (5+)"
            ]
          },
          {
            "id": "chem-10-s",
            "label": "S atomic & ionic radii",
            "formula": "S: $r_{\\text{atom}} = 104\\text{ pm}$, $r_{\\text{ion}} = 184 (2−)$",
            "cells": [
              "S",
              "104",
              "184 (2−)"
            ]
          },
          {
            "id": "chem-10-cl",
            "label": "Cl atomic & ionic radii",
            "formula": "Cl: $r_{\\text{atom}} = 100\\text{ pm}$, $r_{\\text{ion}} = 181 (1−)$",
            "cells": [
              "Cl",
              "100",
              "181 (1−)"
            ]
          },
          {
            "id": "chem-10-ar",
            "label": "Ar atomic & ionic radii",
            "formula": "Ar: $r_{\\text{atom}} = 101\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Ar",
              "101",
              "—"
            ]
          },
          {
            "id": "chem-10-k",
            "label": "K atomic & ionic radii",
            "formula": "K: $r_{\\text{atom}} = 200\\text{ pm}$, $r_{\\text{ion}} = 138 (1+)$",
            "cells": [
              "K",
              "200",
              "138 (1+)"
            ]
          },
          {
            "id": "chem-10-ca",
            "label": "Ca atomic & ionic radii",
            "formula": "Ca: $r_{\\text{atom}} = 174\\text{ pm}$, $r_{\\text{ion}} = 100 (2+)$",
            "cells": [
              "Ca",
              "174",
              "100 (2+)"
            ]
          },
          {
            "id": "chem-10-sc",
            "label": "Sc atomic & ionic radii",
            "formula": "Sc: $r_{\\text{atom}} = 159\\text{ pm}$, $r_{\\text{ion}} = 75 (3+)$",
            "cells": [
              "Sc",
              "159",
              "75 (3+)"
            ]
          },
          {
            "id": "chem-10-ti",
            "label": "Ti atomic & ionic radii",
            "formula": "Ti: $r_{\\text{atom}} = 148\\text{ pm}$, $r_{\\text{ion}} = 86 (2+), 61 (4+)$",
            "cells": [
              "Ti",
              "148",
              "86 (2+), 61 (4+)"
            ]
          },
          {
            "id": "chem-10-v",
            "label": "V atomic & ionic radii",
            "formula": "V: $r_{\\text{atom}} = 144\\text{ pm}$, $r_{\\text{ion}} = 79 (2+), 54 (5+)$",
            "cells": [
              "V",
              "144",
              "79 (2+), 54 (5+)"
            ]
          },
          {
            "id": "chem-10-cr",
            "label": "Cr atomic & ionic radii",
            "formula": "Cr: $r_{\\text{atom}} = 130\\text{ pm}$, $r_{\\text{ion}} = 62 (3+), 44 (6+)$",
            "cells": [
              "Cr",
              "130",
              "62 (3+), 44 (6+)"
            ]
          },
          {
            "id": "chem-10-mn",
            "label": "Mn atomic & ionic radii",
            "formula": "Mn: $r_{\\text{atom}} = 129\\text{ pm}$, $r_{\\text{ion}} = 83 (2+), 53 (4+)$",
            "cells": [
              "Mn",
              "129",
              "83 (2+), 53 (4+)"
            ]
          },
          {
            "id": "chem-10-fe",
            "label": "Fe atomic & ionic radii",
            "formula": "Fe: $r_{\\text{atom}} = 124\\text{ pm}$, $r_{\\text{ion}} = 61 (2+), 55 (3+)$",
            "cells": [
              "Fe",
              "124",
              "61 (2+), 55 (3+)"
            ]
          },
          {
            "id": "chem-10-co",
            "label": "Co atomic & ionic radii",
            "formula": "Co: $r_{\\text{atom}} = 118\\text{ pm}$, $r_{\\text{ion}} = 65 (2+), 55 (3+)$",
            "cells": [
              "Co",
              "118",
              "65 (2+), 55 (3+)"
            ]
          },
          {
            "id": "chem-10-ni",
            "label": "Ni atomic & ionic radii",
            "formula": "Ni: $r_{\\text{atom}} = 117\\text{ pm}$, $r_{\\text{ion}} = 69 (2+)$",
            "cells": [
              "Ni",
              "117",
              "69 (2+)"
            ]
          },
          {
            "id": "chem-10-cu",
            "label": "Cu atomic & ionic radii",
            "formula": "Cu: $r_{\\text{atom}} = 122\\text{ pm}$, $r_{\\text{ion}} = 77 (1+), 73 (2+)$",
            "cells": [
              "Cu",
              "122",
              "77 (1+), 73 (2+)"
            ]
          },
          {
            "id": "chem-10-zn",
            "label": "Zn atomic & ionic radii",
            "formula": "Zn: $r_{\\text{atom}} = 120\\text{ pm}$, $r_{\\text{ion}} = 74 (2+)$",
            "cells": [
              "Zn",
              "120",
              "74 (2+)"
            ]
          },
          {
            "id": "chem-10-ga",
            "label": "Ga atomic & ionic radii",
            "formula": "Ga: $r_{\\text{atom}} = 123\\text{ pm}$, $r_{\\text{ion}} = 62 (3+)$",
            "cells": [
              "Ga",
              "123",
              "62 (3+)"
            ]
          },
          {
            "id": "chem-10-ge",
            "label": "Ge atomic & ionic radii",
            "formula": "Ge: $r_{\\text{atom}} = 120\\text{ pm}$, $r_{\\text{ion}} = 53 (4+), 272 (4−)$",
            "cells": [
              "Ge",
              "120",
              "53 (4+), 272 (4−)"
            ]
          },
          {
            "id": "chem-10-as",
            "label": "As atomic & ionic radii",
            "formula": "As: $r_{\\text{atom}} = 120\\text{ pm}$, $r_{\\text{ion}} = 58 (3+), 46 (5+)$",
            "cells": [
              "As",
              "120",
              "58 (3+), 46 (5+)"
            ]
          },
          {
            "id": "chem-10-se",
            "label": "Se atomic & ionic radii",
            "formula": "Se: $r_{\\text{atom}} = 118\\text{ pm}$, $r_{\\text{ion}} = 198 (2−)$",
            "cells": [
              "Se",
              "118",
              "198 (2−)"
            ]
          },
          {
            "id": "chem-10-br",
            "label": "Br atomic & ionic radii",
            "formula": "Br: $r_{\\text{atom}} = 117\\text{ pm}$, $r_{\\text{ion}} = 196 (1−)$",
            "cells": [
              "Br",
              "117",
              "196 (1−)"
            ]
          },
          {
            "id": "chem-10-kr",
            "label": "Kr atomic & ionic radii",
            "formula": "Kr: $r_{\\text{atom}} = 116\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Kr",
              "116",
              "—"
            ]
          },
          {
            "id": "chem-10-rb",
            "label": "Rb atomic & ionic radii",
            "formula": "Rb: $r_{\\text{atom}} = 215\\text{ pm}$, $r_{\\text{ion}} = 152 (1+)$",
            "cells": [
              "Rb",
              "215",
              "152 (1+)"
            ]
          },
          {
            "id": "chem-10-sr",
            "label": "Sr atomic & ionic radii",
            "formula": "Sr: $r_{\\text{atom}} = 190\\text{ pm}$, $r_{\\text{ion}} = 118 (2+)$",
            "cells": [
              "Sr",
              "190",
              "118 (2+)"
            ]
          },
          {
            "id": "chem-10-y",
            "label": "Y atomic & ionic radii",
            "formula": "Y: $r_{\\text{atom}} = 176\\text{ pm}$, $r_{\\text{ion}} = 90 (3+)$",
            "cells": [
              "Y",
              "176",
              "90 (3+)"
            ]
          },
          {
            "id": "chem-10-zr",
            "label": "Zr atomic & ionic radii",
            "formula": "Zr: $r_{\\text{atom}} = 164\\text{ pm}$, $r_{\\text{ion}} = 72 (4+)$",
            "cells": [
              "Zr",
              "164",
              "72 (4+)"
            ]
          },
          {
            "id": "chem-10-nb",
            "label": "Nb atomic & ionic radii",
            "formula": "Nb: $r_{\\text{atom}} = 156\\text{ pm}$, $r_{\\text{ion}} = 72 (3+), 64 (5+)$",
            "cells": [
              "Nb",
              "156",
              "72 (3+), 64 (5+)"
            ]
          },
          {
            "id": "chem-10-mo",
            "label": "Mo atomic & ionic radii",
            "formula": "Mo: $r_{\\text{atom}} = 146\\text{ pm}$, $r_{\\text{ion}} = 65 (4+)$",
            "cells": [
              "Mo",
              "146",
              "65 (4+)"
            ]
          },
          {
            "id": "chem-10-tc",
            "label": "Tc atomic & ionic radii",
            "formula": "Tc: $r_{\\text{atom}} = 138\\text{ pm}$, $r_{\\text{ion}} = 65 (4+)$",
            "cells": [
              "Tc",
              "138",
              "65 (4+)"
            ]
          },
          {
            "id": "chem-10-ru",
            "label": "Ru atomic & ionic radii",
            "formula": "Ru: $r_{\\text{atom}} = 136\\text{ pm}$, $r_{\\text{ion}} = 68 (3+), 62 (4+)$",
            "cells": [
              "Ru",
              "136",
              "68 (3+), 62 (4+)"
            ]
          },
          {
            "id": "chem-10-rh",
            "label": "Rh atomic & ionic radii",
            "formula": "Rh: $r_{\\text{atom}} = 134\\text{ pm}$, $r_{\\text{ion}} = 67 (3+), 60 (4+)$",
            "cells": [
              "Rh",
              "134",
              "67 (3+), 60 (4+)"
            ]
          },
          {
            "id": "chem-10-pd",
            "label": "Pd atomic & ionic radii",
            "formula": "Pd: $r_{\\text{atom}} = 130\\text{ pm}$, $r_{\\text{ion}} = 86 (2+), 62 (4+)$",
            "cells": [
              "Pd",
              "130",
              "86 (2+), 62 (4+)"
            ]
          },
          {
            "id": "chem-10-ag",
            "label": "Ag atomic & ionic radii",
            "formula": "Ag: $r_{\\text{atom}} = 136\\text{ pm}$, $r_{\\text{ion}} = 115 (1+)$",
            "cells": [
              "Ag",
              "136",
              "115 (1+)"
            ]
          },
          {
            "id": "chem-10-cd",
            "label": "Cd atomic & ionic radii",
            "formula": "Cd: $r_{\\text{atom}} = 140\\text{ pm}$, $r_{\\text{ion}} = 95 (2+)$",
            "cells": [
              "Cd",
              "140",
              "95 (2+)"
            ]
          },
          {
            "id": "chem-10-in",
            "label": "In atomic & ionic radii",
            "formula": "In: $r_{\\text{atom}} = 142\\text{ pm}$, $r_{\\text{ion}} = 80 (3+)$",
            "cells": [
              "In",
              "142",
              "80 (3+)"
            ]
          },
          {
            "id": "chem-10-sn",
            "label": "Sn atomic & ionic radii",
            "formula": "Sn: $r_{\\text{atom}} = 140\\text{ pm}$, $r_{\\text{ion}} = 118 (2+), 69 (4+)$",
            "cells": [
              "Sn",
              "140",
              "118 (2+), 69 (4+)"
            ]
          },
          {
            "id": "chem-10-sb",
            "label": "Sb atomic & ionic radii",
            "formula": "Sb: $r_{\\text{atom}} = 140\\text{ pm}$, $r_{\\text{ion}} = 76 (3+)$",
            "cells": [
              "Sb",
              "140",
              "76 (3+)"
            ]
          },
          {
            "id": "chem-10-te",
            "label": "Te atomic & ionic radii",
            "formula": "Te: $r_{\\text{atom}} = 137\\text{ pm}$, $r_{\\text{ion}} = 221 (2−)$",
            "cells": [
              "Te",
              "137",
              "221 (2−)"
            ]
          },
          {
            "id": "chem-10-i",
            "label": "I atomic & ionic radii",
            "formula": "I: $r_{\\text{atom}} = 136\\text{ pm}$, $r_{\\text{ion}} = 220 (1−)$",
            "cells": [
              "I",
              "136",
              "220 (1−)"
            ]
          },
          {
            "id": "chem-10-xe",
            "label": "Xe atomic & ionic radii",
            "formula": "Xe: $r_{\\text{atom}} = 136\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Xe",
              "136",
              "—"
            ]
          },
          {
            "id": "chem-10-cs",
            "label": "Cs atomic & ionic radii",
            "formula": "Cs: $r_{\\text{atom}} = 238\\text{ pm}$, $r_{\\text{ion}} = 167 (1+)$",
            "cells": [
              "Cs",
              "238",
              "167 (1+)"
            ]
          },
          {
            "id": "chem-10-ba",
            "label": "Ba atomic & ionic radii",
            "formula": "Ba: $r_{\\text{atom}} = 206\\text{ pm}$, $r_{\\text{ion}} = 135 (2+)$",
            "cells": [
              "Ba",
              "206",
              "135 (2+)"
            ]
          },
          {
            "id": "chem-10-la",
            "label": "La atomic & ionic radii",
            "formula": "La: $r_{\\text{atom}} = 194\\text{ pm}$, $r_{\\text{ion}} = 103 (3+)$",
            "cells": [
              "La",
              "194",
              "103 (3+)"
            ]
          },
          {
            "id": "chem-10-ce",
            "label": "Ce atomic & ionic radii",
            "formula": "Ce: $r_{\\text{atom}} = 184\\text{ pm}$, $r_{\\text{ion}} = 101 (3+), 87 (4+)$",
            "cells": [
              "Ce",
              "184",
              "101 (3+), 87 (4+)"
            ]
          },
          {
            "id": "chem-10-pr",
            "label": "Pr atomic & ionic radii",
            "formula": "Pr: $r_{\\text{atom}} = 190\\text{ pm}$, $r_{\\text{ion}} = 99 (3+), 85 (4+)$",
            "cells": [
              "Pr",
              "190",
              "99 (3+), 85 (4+)"
            ]
          },
          {
            "id": "chem-10-nd",
            "label": "Nd atomic & ionic radii",
            "formula": "Nd: $r_{\\text{atom}} = 188\\text{ pm}$, $r_{\\text{ion}} = 98 (3+)$",
            "cells": [
              "Nd",
              "188",
              "98 (3+)"
            ]
          },
          {
            "id": "chem-10-pm",
            "label": "Pm atomic & ionic radii",
            "formula": "Pm: $r_{\\text{atom}} = 186\\text{ pm}$, $r_{\\text{ion}} = 97 (3+)$",
            "cells": [
              "Pm",
              "186",
              "97 (3+)"
            ]
          },
          {
            "id": "chem-10-sm",
            "label": "Sm atomic & ionic radii",
            "formula": "Sm: $r_{\\text{atom}} = 185\\text{ pm}$, $r_{\\text{ion}} = 96 (3+)$",
            "cells": [
              "Sm",
              "185",
              "96 (3+)"
            ]
          },
          {
            "id": "chem-10-eu",
            "label": "Eu atomic & ionic radii",
            "formula": "Eu: $r_{\\text{atom}} = 183\\text{ pm}$, $r_{\\text{ion}} = 117 (2+), 95 (3+)$",
            "cells": [
              "Eu",
              "183",
              "117 (2+), 95 (3+)"
            ]
          },
          {
            "id": "chem-10-gd",
            "label": "Gd atomic & ionic radii",
            "formula": "Gd: $r_{\\text{atom}} = 182\\text{ pm}$, $r_{\\text{ion}} = 94 (3+)$",
            "cells": [
              "Gd",
              "182",
              "94 (3+)"
            ]
          },
          {
            "id": "chem-10-tb",
            "label": "Tb atomic & ionic radii",
            "formula": "Tb: $r_{\\text{atom}} = 181\\text{ pm}$, $r_{\\text{ion}} = 92 (3+), 76 (4+)$",
            "cells": [
              "Tb",
              "181",
              "92 (3+), 76 (4+)"
            ]
          },
          {
            "id": "chem-10-dy",
            "label": "Dy atomic & ionic radii",
            "formula": "Dy: $r_{\\text{atom}} = 180\\text{ pm}$, $r_{\\text{ion}} = 91 (3+)$",
            "cells": [
              "Dy",
              "180",
              "91 (3+)"
            ]
          },
          {
            "id": "chem-10-ho",
            "label": "Ho atomic & ionic radii",
            "formula": "Ho: $r_{\\text{atom}} = 179\\text{ pm}$, $r_{\\text{ion}} = 90 (3+)$",
            "cells": [
              "Ho",
              "179",
              "90 (3+)"
            ]
          },
          {
            "id": "chem-10-er",
            "label": "Er atomic & ionic radii",
            "formula": "Er: $r_{\\text{atom}} = 177\\text{ pm}$, $r_{\\text{ion}} = 89 (3+)$",
            "cells": [
              "Er",
              "177",
              "89 (3+)"
            ]
          },
          {
            "id": "chem-10-tm",
            "label": "Tm atomic & ionic radii",
            "formula": "Tm: $r_{\\text{atom}} = 177\\text{ pm}$, $r_{\\text{ion}} = 88 (3+)$",
            "cells": [
              "Tm",
              "177",
              "88 (3+)"
            ]
          },
          {
            "id": "chem-10-yb",
            "label": "Yb atomic & ionic radii",
            "formula": "Yb: $r_{\\text{atom}} = 178\\text{ pm}$, $r_{\\text{ion}} = 87 (3+)$",
            "cells": [
              "Yb",
              "178",
              "87 (3+)"
            ]
          },
          {
            "id": "chem-10-lu",
            "label": "Lu atomic & ionic radii",
            "formula": "Lu: $r_{\\text{atom}} = 174\\text{ pm}$, $r_{\\text{ion}} = 86 (3+)$",
            "cells": [
              "Lu",
              "174",
              "86 (3+)"
            ]
          },
          {
            "id": "chem-10-hf",
            "label": "Hf atomic & ionic radii",
            "formula": "Hf: $r_{\\text{atom}} = 164\\text{ pm}$, $r_{\\text{ion}} = 71 (4+)$",
            "cells": [
              "Hf",
              "164",
              "71 (4+)"
            ]
          },
          {
            "id": "chem-10-ta",
            "label": "Ta atomic & ionic radii",
            "formula": "Ta: $r_{\\text{atom}} = 158\\text{ pm}$, $r_{\\text{ion}} = 64 (5+)$",
            "cells": [
              "Ta",
              "158",
              "64 (5+)"
            ]
          },
          {
            "id": "chem-10-w",
            "label": "W atomic & ionic radii",
            "formula": "W: $r_{\\text{atom}} = 150\\text{ pm}$, $r_{\\text{ion}} = 66 (4+), 60 (6+)$",
            "cells": [
              "W",
              "150",
              "66 (4+), 60 (6+)"
            ]
          },
          {
            "id": "chem-10-re",
            "label": "Re atomic & ionic radii",
            "formula": "Re: $r_{\\text{atom}} = 141\\text{ pm}$, $r_{\\text{ion}} = 63 (4+), 53 (7+)$",
            "cells": [
              "Re",
              "141",
              "63 (4+), 53 (7+)"
            ]
          },
          {
            "id": "chem-10-os",
            "label": "Os atomic & ionic radii",
            "formula": "Os: $r_{\\text{atom}} = 136\\text{ pm}$, $r_{\\text{ion}} = 63 (4+), 55 (6+)$",
            "cells": [
              "Os",
              "136",
              "63 (4+), 55 (6+)"
            ]
          },
          {
            "id": "chem-10-ir",
            "label": "Ir atomic & ionic radii",
            "formula": "Ir: $r_{\\text{atom}} = 132\\text{ pm}$, $r_{\\text{ion}} = 68 (3+), 63 (4+)$",
            "cells": [
              "Ir",
              "132",
              "68 (3+), 63 (4+)"
            ]
          },
          {
            "id": "chem-10-pt",
            "label": "Pt atomic & ionic radii",
            "formula": "Pt: $r_{\\text{atom}} = 130\\text{ pm}$, $r_{\\text{ion}} = 80 (2+), 63 (4+)$",
            "cells": [
              "Pt",
              "130",
              "80 (2+), 63 (4+)"
            ]
          },
          {
            "id": "chem-10-au",
            "label": "Au atomic & ionic radii",
            "formula": "Au: $r_{\\text{atom}} = 130\\text{ pm}$, $r_{\\text{ion}} = 137 (1+), 85 (3+)$",
            "cells": [
              "Au",
              "130",
              "137 (1+), 85 (3+)"
            ]
          },
          {
            "id": "chem-10-hg",
            "label": "Hg atomic & ionic radii",
            "formula": "Hg: $r_{\\text{atom}} = 132\\text{ pm}$, $r_{\\text{ion}} = 119 (1+), 102 (2+)$",
            "cells": [
              "Hg",
              "132",
              "119 (1+), 102 (2+)"
            ]
          },
          {
            "id": "chem-10-tl",
            "label": "Tl atomic & ionic radii",
            "formula": "Tl: $r_{\\text{atom}} = 144\\text{ pm}$, $r_{\\text{ion}} = 150 (1+), 89 (3+)$",
            "cells": [
              "Tl",
              "144",
              "150 (1+), 89 (3+)"
            ]
          },
          {
            "id": "chem-10-pb",
            "label": "Pb atomic & ionic radii",
            "formula": "Pb: $r_{\\text{atom}} = 145\\text{ pm}$, $r_{\\text{ion}} = 119 (2+), 78 (4+)$",
            "cells": [
              "Pb",
              "145",
              "119 (2+), 78 (4+)"
            ]
          },
          {
            "id": "chem-10-bi",
            "label": "Bi atomic & ionic radii",
            "formula": "Bi: $r_{\\text{atom}} = 150\\text{ pm}$, $r_{\\text{ion}} = 103 (3+), 76 (5+)$",
            "cells": [
              "Bi",
              "150",
              "103 (3+), 76 (5+)"
            ]
          },
          {
            "id": "chem-10-po",
            "label": "Po atomic & ionic radii",
            "formula": "Po: $r_{\\text{atom}} = 142\\text{ pm}$, $r_{\\text{ion}} = 97 (4+)$",
            "cells": [
              "Po",
              "142",
              "97 (4+)"
            ]
          },
          {
            "id": "chem-10-at",
            "label": "At atomic & ionic radii",
            "formula": "At: $r_{\\text{atom}} = 148\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "At",
              "148",
              "—"
            ]
          },
          {
            "id": "chem-10-rn",
            "label": "Rn atomic & ionic radii",
            "formula": "Rn: $r_{\\text{atom}} = 146\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Rn",
              "146",
              "—"
            ]
          },
          {
            "id": "chem-10-fr",
            "label": "Fr atomic & ionic radii",
            "formula": "Fr: $r_{\\text{atom}} = 242\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Fr",
              "242",
              "—"
            ]
          },
          {
            "id": "chem-10-ra",
            "label": "Ra atomic & ionic radii",
            "formula": "Ra: $r_{\\text{atom}} = 211\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Ra",
              "211",
              "—"
            ]
          },
          {
            "id": "chem-10-ac",
            "label": "Ac atomic & ionic radii",
            "formula": "Ac: $r_{\\text{atom}} = 201\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Ac",
              "201",
              "—"
            ]
          },
          {
            "id": "chem-10-th",
            "label": "Th atomic & ionic radii",
            "formula": "Th: $r_{\\text{atom}} = 190\\text{ pm}$, $r_{\\text{ion}} = 94 (4+)$",
            "cells": [
              "Th",
              "190",
              "94 (4+)"
            ]
          },
          {
            "id": "chem-10-pa",
            "label": "Pa atomic & ionic radii",
            "formula": "Pa: $r_{\\text{atom}} = 184\\text{ pm}$, $r_{\\text{ion}} = 104 (3+), 90 (4+)$",
            "cells": [
              "Pa",
              "184",
              "104 (3+), 90 (4+)"
            ]
          },
          {
            "id": "chem-10-u",
            "label": "U atomic & ionic radii",
            "formula": "U: $r_{\\text{atom}} = 183\\text{ pm}$, $r_{\\text{ion}} = 89 (4+), 73 (6+)$",
            "cells": [
              "U",
              "183",
              "89 (4+), 73 (6+)"
            ]
          },
          {
            "id": "chem-10-np",
            "label": "Np atomic & ionic radii",
            "formula": "Np: $r_{\\text{atom}} = 180\\text{ pm}$, $r_{\\text{ion}} = 101 (3+), 87 (4+)$",
            "cells": [
              "Np",
              "180",
              "101 (3+), 87 (4+)"
            ]
          },
          {
            "id": "chem-10-pu",
            "label": "Pu atomic & ionic radii",
            "formula": "Pu: $r_{\\text{atom}} = 180\\text{ pm}$, $r_{\\text{ion}} = 100 (3+), 86 (4+)$",
            "cells": [
              "Pu",
              "180",
              "100 (3+), 86 (4+)"
            ]
          },
          {
            "id": "chem-10-am",
            "label": "Am atomic & ionic radii",
            "formula": "Am: $r_{\\text{atom}} = 173\\text{ pm}$, $r_{\\text{ion}} = 98 (3+), 85 (4+)$",
            "cells": [
              "Am",
              "173",
              "98 (3+), 85 (4+)"
            ]
          },
          {
            "id": "chem-10-cm",
            "label": "Cm atomic & ionic radii",
            "formula": "Cm: $r_{\\text{atom}} = 168\\text{ pm}$, $r_{\\text{ion}} = 97 (3+)$",
            "cells": [
              "Cm",
              "168",
              "97 (3+)"
            ]
          },
          {
            "id": "chem-10-bk",
            "label": "Bk atomic & ionic radii",
            "formula": "Bk: $r_{\\text{atom}} = 168\\text{ pm}$, $r_{\\text{ion}} = 96 (3+)$",
            "cells": [
              "Bk",
              "168",
              "96 (3+)"
            ]
          },
          {
            "id": "chem-10-cf",
            "label": "Cf atomic & ionic radii",
            "formula": "Cf: $r_{\\text{atom}} = 168\\text{ pm}$, $r_{\\text{ion}} = 95 (3+)$",
            "cells": [
              "Cf",
              "168",
              "95 (3+)"
            ]
          },
          {
            "id": "chem-10-es",
            "label": "Es atomic & ionic radii",
            "formula": "Es: $r_{\\text{atom}} = 165\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Es",
              "165",
              "—"
            ]
          },
          {
            "id": "chem-10-fm",
            "label": "Fm atomic & ionic radii",
            "formula": "Fm: $r_{\\text{atom}} = 167\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Fm",
              "167",
              "—"
            ]
          },
          {
            "id": "chem-10-md",
            "label": "Md atomic & ionic radii",
            "formula": "Md: $r_{\\text{atom}} = 173\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Md",
              "173",
              "—"
            ]
          },
          {
            "id": "chem-10-no",
            "label": "No atomic & ionic radii",
            "formula": "No: $r_{\\text{atom}} = 176\\text{ pm}$, $r_{\\text{ion}} = 110 (2+)$",
            "cells": [
              "No",
              "176",
              "110 (2+)"
            ]
          },
          {
            "id": "chem-10-lr",
            "label": "Lr atomic & ionic radii",
            "formula": "Lr: $r_{\\text{atom}} = 161\\text{ pm}$, $r_{\\text{ion}} = —$",
            "cells": [
              "Lr",
              "161",
              "—"
            ]
          }
        ]
      },
      {
        "id": "chem-s11",
        "title": "11. Covalent or average covalent bond lengths",
        "display": "table",
        "columns": [
          "Bond",
          "Length / 10⁻¹² m",
          "Type"
        ],
        "items": [
          {
            "id": "chem-11-1",
            "label": "Bond length H–H",
            "formula": "H–H: $74 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "H–H",
              "74",
              "Single"
            ]
          },
          {
            "id": "chem-11-2",
            "label": "Bond length H–F",
            "formula": "H–F: $92 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "H–F",
              "92",
              "Single"
            ]
          },
          {
            "id": "chem-11-3",
            "label": "Bond length H–Cl",
            "formula": "H–Cl: $128 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "H–Cl",
              "128",
              "Single"
            ]
          },
          {
            "id": "chem-11-4",
            "label": "Bond length H–Br",
            "formula": "H–Br: $141 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "H–Br",
              "141",
              "Single"
            ]
          },
          {
            "id": "chem-11-5",
            "label": "Bond length H–I",
            "formula": "H–I: $160 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "H–I",
              "160",
              "Single"
            ]
          },
          {
            "id": "chem-11-6",
            "label": "Bond length C–H",
            "formula": "C–H: $108 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–H",
              "108",
              "Single"
            ]
          },
          {
            "id": "chem-11-7",
            "label": "Bond length C–C",
            "formula": "C–C: $154 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–C",
              "154",
              "Single"
            ]
          },
          {
            "id": "chem-11-8",
            "label": "Bond length C–N",
            "formula": "C–N: $147 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–N",
              "147",
              "Single"
            ]
          },
          {
            "id": "chem-11-9",
            "label": "Bond length C–O",
            "formula": "C–O: $143 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–O",
              "143",
              "Single"
            ]
          },
          {
            "id": "chem-11-10",
            "label": "Bond length C–Si",
            "formula": "C–Si: $185 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–Si",
              "185",
              "Single"
            ]
          },
          {
            "id": "chem-11-11",
            "label": "Bond length C–P",
            "formula": "C–P: $184 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–P",
              "184",
              "Single"
            ]
          },
          {
            "id": "chem-11-12",
            "label": "Bond length C–S",
            "formula": "C–S: $182 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–S",
              "182",
              "Single"
            ]
          },
          {
            "id": "chem-11-13",
            "label": "Bond length C–F",
            "formula": "C–F: $138 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–F",
              "138",
              "Single"
            ]
          },
          {
            "id": "chem-11-14",
            "label": "Bond length C–Cl",
            "formula": "C–Cl: $177 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–Cl",
              "177",
              "Single"
            ]
          },
          {
            "id": "chem-11-15",
            "label": "Bond length C–Br",
            "formula": "C–Br: $194 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–Br",
              "194",
              "Single"
            ]
          },
          {
            "id": "chem-11-16",
            "label": "Bond length C–I",
            "formula": "C–I: $214 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C–I",
              "214",
              "Single"
            ]
          },
          {
            "id": "chem-11-17",
            "label": "Bond length N–H",
            "formula": "N–H: $101 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–H",
              "101",
              "Single"
            ]
          },
          {
            "id": "chem-11-18",
            "label": "Bond length N–N",
            "formula": "N–N: $146 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–N",
              "146",
              "Single"
            ]
          },
          {
            "id": "chem-11-19",
            "label": "Bond length N–O",
            "formula": "N–O: $136 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–O",
              "136",
              "Single"
            ]
          },
          {
            "id": "chem-11-20",
            "label": "Bond length N–Si",
            "formula": "N–Si: $174 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–Si",
              "174",
              "Single"
            ]
          },
          {
            "id": "chem-11-21",
            "label": "Bond length N–S",
            "formula": "N–S: $175 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–S",
              "175",
              "Single"
            ]
          },
          {
            "id": "chem-11-22",
            "label": "Bond length N–F",
            "formula": "N–F: $136 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–F",
              "136",
              "Single"
            ]
          },
          {
            "id": "chem-11-23",
            "label": "Bond length N–Cl",
            "formula": "N–Cl: $197 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–Cl",
              "197",
              "Single"
            ]
          },
          {
            "id": "chem-11-24",
            "label": "Bond length N–Br",
            "formula": "N–Br: $214 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N–Br",
              "214",
              "Single"
            ]
          },
          {
            "id": "chem-11-25",
            "label": "Bond length O–H",
            "formula": "O–H: $97 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–H",
              "97",
              "Single"
            ]
          },
          {
            "id": "chem-11-26",
            "label": "Bond length O–O",
            "formula": "O–O: $148 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–O",
              "148",
              "Single"
            ]
          },
          {
            "id": "chem-11-27",
            "label": "Bond length O–Si",
            "formula": "O–Si: $163 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–Si",
              "163",
              "Single"
            ]
          },
          {
            "id": "chem-11-28",
            "label": "Bond length O–P",
            "formula": "O–P: $154 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–P",
              "154",
              "Single"
            ]
          },
          {
            "id": "chem-11-29",
            "label": "Bond length O–S",
            "formula": "O–S: $161 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–S",
              "161",
              "Single"
            ]
          },
          {
            "id": "chem-11-30",
            "label": "Bond length O–F",
            "formula": "O–F: $142 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–F",
              "142",
              "Single"
            ]
          },
          {
            "id": "chem-11-31",
            "label": "Bond length O–Cl",
            "formula": "O–Cl: $170 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O–Cl",
              "170",
              "Single"
            ]
          },
          {
            "id": "chem-11-32",
            "label": "Bond length Si–H",
            "formula": "Si–H: $148 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–H",
              "148",
              "Single"
            ]
          },
          {
            "id": "chem-11-33",
            "label": "Bond length Si–Si",
            "formula": "Si–Si: $232 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–Si",
              "232",
              "Single"
            ]
          },
          {
            "id": "chem-11-34",
            "label": "Bond length Si–S",
            "formula": "Si–S: $215 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–S",
              "215",
              "Single"
            ]
          },
          {
            "id": "chem-11-35",
            "label": "Bond length Si–F",
            "formula": "Si–F: $156 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–F",
              "156",
              "Single"
            ]
          },
          {
            "id": "chem-11-36",
            "label": "Bond length Si–Cl",
            "formula": "Si–Cl: $202 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–Cl",
              "202",
              "Single"
            ]
          },
          {
            "id": "chem-11-37",
            "label": "Bond length Si–Br",
            "formula": "Si–Br: $216 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–Br",
              "216",
              "Single"
            ]
          },
          {
            "id": "chem-11-38",
            "label": "Bond length Si–I",
            "formula": "Si–I: $243 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Si–I",
              "243",
              "Single"
            ]
          },
          {
            "id": "chem-11-39",
            "label": "Bond length P–H",
            "formula": "P–H: $142 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–H",
              "142",
              "Single"
            ]
          },
          {
            "id": "chem-11-40",
            "label": "Bond length P–P",
            "formula": "P–P: $221 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–P",
              "221",
              "Single"
            ]
          },
          {
            "id": "chem-11-41",
            "label": "Bond length P–S",
            "formula": "P–S: $210 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–S",
              "210",
              "Single"
            ]
          },
          {
            "id": "chem-11-42",
            "label": "Bond length P–F",
            "formula": "P–F: $154 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–F",
              "154",
              "Single"
            ]
          },
          {
            "id": "chem-11-43",
            "label": "Bond length P–Cl",
            "formula": "P–Cl: $203 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–Cl",
              "203",
              "Single"
            ]
          },
          {
            "id": "chem-11-44",
            "label": "Bond length P–Br",
            "formula": "P–Br: $220 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–Br",
              "220",
              "Single"
            ]
          },
          {
            "id": "chem-11-45",
            "label": "Bond length P–I",
            "formula": "P–I: $247 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "P–I",
              "247",
              "Single"
            ]
          },
          {
            "id": "chem-11-46",
            "label": "Bond length S–H",
            "formula": "S–H: $134 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "S–H",
              "134",
              "Single"
            ]
          },
          {
            "id": "chem-11-47",
            "label": "Bond length S–S",
            "formula": "S–S: $205 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "S–S",
              "205",
              "Single"
            ]
          },
          {
            "id": "chem-11-48",
            "label": "Bond length S–F",
            "formula": "S–F: $158 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "S–F",
              "158",
              "Single"
            ]
          },
          {
            "id": "chem-11-49",
            "label": "Bond length S–Cl",
            "formula": "S–Cl: $199 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "S–Cl",
              "199",
              "Single"
            ]
          },
          {
            "id": "chem-11-50",
            "label": "Bond length S–Br",
            "formula": "S–Br: $227 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "S–Br",
              "227",
              "Single"
            ]
          },
          {
            "id": "chem-11-51",
            "label": "Bond length F–F",
            "formula": "F–F: $142 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "F–F",
              "142",
              "Single"
            ]
          },
          {
            "id": "chem-11-52",
            "label": "Bond length F–Cl",
            "formula": "F–Cl: $163 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "F–Cl",
              "163",
              "Single"
            ]
          },
          {
            "id": "chem-11-53",
            "label": "Bond length F–Br",
            "formula": "F–Br: $176 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "F–Br",
              "176",
              "Single"
            ]
          },
          {
            "id": "chem-11-54",
            "label": "Bond length F–I",
            "formula": "F–I: $191 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "F–I",
              "191",
              "Single"
            ]
          },
          {
            "id": "chem-11-55",
            "label": "Bond length Cl–Cl",
            "formula": "Cl–Cl: $199 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Cl–Cl",
              "199",
              "Single"
            ]
          },
          {
            "id": "chem-11-56",
            "label": "Bond length Cl–Br",
            "formula": "Cl–Br: $214 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Cl–Br",
              "214",
              "Single"
            ]
          },
          {
            "id": "chem-11-57",
            "label": "Bond length Cl–I",
            "formula": "Cl–I: $232 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Cl–I",
              "232",
              "Single"
            ]
          },
          {
            "id": "chem-11-58",
            "label": "Bond length Br–Br",
            "formula": "Br–Br: $228 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Br–Br",
              "228",
              "Single"
            ]
          },
          {
            "id": "chem-11-59",
            "label": "Bond length Br–I",
            "formula": "Br–I: $247 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "Br–I",
              "247",
              "Single"
            ]
          },
          {
            "id": "chem-11-60",
            "label": "Bond length I–I",
            "formula": "I–I: $267 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "I–I",
              "267",
              "Single"
            ]
          },
          {
            "id": "chem-11-61",
            "label": "Bond length C=C",
            "formula": "C=C: $134 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C=C",
              "134",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-62",
            "label": "Bond length C=N",
            "formula": "C=N: $130 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C=N",
              "130",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-63",
            "label": "Bond length C=O",
            "formula": "C=O: $122 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C=O",
              "122",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-64",
            "label": "Bond length C=S",
            "formula": "C=S: $156 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C=S",
              "156",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-65",
            "label": "Bond length N=N",
            "formula": "N=N: $125 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N=N",
              "125",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-66",
            "label": "Bond length N=O",
            "formula": "N=O: $114 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N=O",
              "114",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-67",
            "label": "Bond length O=O",
            "formula": "O=O: $121 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O=O",
              "121",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-68",
            "label": "Bond length O=S",
            "formula": "O=S: $143 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "O=S",
              "143",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-69",
            "label": "Bond length S=S",
            "formula": "S=S: $189 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "S=S",
              "189",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-70",
            "label": "Bond length C≡C",
            "formula": "C≡C: $120 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C≡C",
              "120",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-71",
            "label": "Bond length C≡N",
            "formula": "C≡N: $116 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C≡N",
              "116",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-72",
            "label": "Bond length C≡O",
            "formula": "C≡O: $113 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "C≡O",
              "113",
              "Multiple"
            ]
          },
          {
            "id": "chem-11-73",
            "label": "Bond length N≡N",
            "formula": "N≡N: $110 \\times 10^{-12}\\text{ m}$",
            "cells": [
              "N≡N",
              "110",
              "Multiple"
            ]
          }
        ]
      },
      {
        "id": "chem-s12",
        "title": "12. Bond enthalpies or average bond enthalpies at 298.15 K",
        "display": "table",
        "columns": [
          "Bond",
          "Enthalpy / kJ mol⁻¹",
          "Type"
        ],
        "items": [
          {
            "id": "chem-12-1",
            "label": "Bond enthalpy H–H",
            "formula": "H–H: $436\\text{ kJ mol}^{-1}$",
            "cells": [
              "H–H",
              "436",
              "Single"
            ]
          },
          {
            "id": "chem-12-2",
            "label": "Bond enthalpy H–F",
            "formula": "H–F: $567\\text{ kJ mol}^{-1}$",
            "cells": [
              "H–F",
              "567",
              "Single"
            ]
          },
          {
            "id": "chem-12-3",
            "label": "Bond enthalpy H–Cl",
            "formula": "H–Cl: $431\\text{ kJ mol}^{-1}$",
            "cells": [
              "H–Cl",
              "431",
              "Single"
            ]
          },
          {
            "id": "chem-12-4",
            "label": "Bond enthalpy H–Br",
            "formula": "H–Br: $366\\text{ kJ mol}^{-1}$",
            "cells": [
              "H–Br",
              "366",
              "Single"
            ]
          },
          {
            "id": "chem-12-5",
            "label": "Bond enthalpy H–I",
            "formula": "H–I: $298\\text{ kJ mol}^{-1}$",
            "cells": [
              "H–I",
              "298",
              "Single"
            ]
          },
          {
            "id": "chem-12-6",
            "label": "Bond enthalpy C–H",
            "formula": "C–H: $414\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–H",
              "414",
              "Single"
            ]
          },
          {
            "id": "chem-12-7",
            "label": "Bond enthalpy C–C",
            "formula": "C–C: $346\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–C",
              "346",
              "Single"
            ]
          },
          {
            "id": "chem-12-8",
            "label": "Bond enthalpy C–N",
            "formula": "C–N: $286\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–N",
              "286",
              "Single"
            ]
          },
          {
            "id": "chem-12-9",
            "label": "Bond enthalpy C–O",
            "formula": "C–O: $358\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–O",
              "358",
              "Single"
            ]
          },
          {
            "id": "chem-12-10",
            "label": "Bond enthalpy C–Si",
            "formula": "C–Si: $307\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–Si",
              "307",
              "Single"
            ]
          },
          {
            "id": "chem-12-11",
            "label": "Bond enthalpy C–P",
            "formula": "C–P: $264\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–P",
              "264",
              "Single"
            ]
          },
          {
            "id": "chem-12-12",
            "label": "Bond enthalpy C–S",
            "formula": "C–S: $289\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–S",
              "289",
              "Single"
            ]
          },
          {
            "id": "chem-12-13",
            "label": "Bond enthalpy C–F",
            "formula": "C–F: $492\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–F",
              "492",
              "Single"
            ]
          },
          {
            "id": "chem-12-14",
            "label": "Bond enthalpy C–Cl",
            "formula": "C–Cl: $324\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–Cl",
              "324",
              "Single"
            ]
          },
          {
            "id": "chem-12-15",
            "label": "Bond enthalpy C–Br",
            "formula": "C–Br: $285\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–Br",
              "285",
              "Single"
            ]
          },
          {
            "id": "chem-12-16",
            "label": "Bond enthalpy C–I",
            "formula": "C–I: $228\\text{ kJ mol}^{-1}$",
            "cells": [
              "C–I",
              "228",
              "Single"
            ]
          },
          {
            "id": "chem-12-17",
            "label": "Bond enthalpy N–H",
            "formula": "N–H: $391\\text{ kJ mol}^{-1}$",
            "cells": [
              "N–H",
              "391",
              "Single"
            ]
          },
          {
            "id": "chem-12-18",
            "label": "Bond enthalpy N–N",
            "formula": "N–N: $158\\text{ kJ mol}^{-1}$",
            "cells": [
              "N–N",
              "158",
              "Single"
            ]
          },
          {
            "id": "chem-12-19",
            "label": "Bond enthalpy N–O",
            "formula": "N–O: $214\\text{ kJ mol}^{-1}$",
            "cells": [
              "N–O",
              "214",
              "Single"
            ]
          },
          {
            "id": "chem-12-20",
            "label": "Bond enthalpy N–F",
            "formula": "N–F: $278\\text{ kJ mol}^{-1}$",
            "cells": [
              "N–F",
              "278",
              "Single"
            ]
          },
          {
            "id": "chem-12-21",
            "label": "Bond enthalpy N–Cl",
            "formula": "N–Cl: $192\\text{ kJ mol}^{-1}$",
            "cells": [
              "N–Cl",
              "192",
              "Single"
            ]
          },
          {
            "id": "chem-12-22",
            "label": "Bond enthalpy O–H",
            "formula": "O–H: $463\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–H",
              "463",
              "Single"
            ]
          },
          {
            "id": "chem-12-23",
            "label": "Bond enthalpy O–O",
            "formula": "O–O: $144\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–O",
              "144",
              "Single"
            ]
          },
          {
            "id": "chem-12-24",
            "label": "Bond enthalpy O–Si",
            "formula": "O–Si: $466\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–Si",
              "466",
              "Single"
            ]
          },
          {
            "id": "chem-12-25",
            "label": "Bond enthalpy O–P",
            "formula": "O–P: $363\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–P",
              "363",
              "Single"
            ]
          },
          {
            "id": "chem-12-26",
            "label": "Bond enthalpy O–F",
            "formula": "O–F: $191\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–F",
              "191",
              "Single"
            ]
          },
          {
            "id": "chem-12-27",
            "label": "Bond enthalpy O–Cl",
            "formula": "O–Cl: $206\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–Cl",
              "206",
              "Single"
            ]
          },
          {
            "id": "chem-12-28",
            "label": "Bond enthalpy O–Br",
            "formula": "O–Br: $201\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–Br",
              "201",
              "Single"
            ]
          },
          {
            "id": "chem-12-29",
            "label": "Bond enthalpy O–I",
            "formula": "O–I: $201\\text{ kJ mol}^{-1}$",
            "cells": [
              "O–I",
              "201",
              "Single"
            ]
          },
          {
            "id": "chem-12-30",
            "label": "Bond enthalpy Si–H",
            "formula": "Si–H: $323\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–H",
              "323",
              "Single"
            ]
          },
          {
            "id": "chem-12-31",
            "label": "Bond enthalpy Si–Si",
            "formula": "Si–Si: $226\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–Si",
              "226",
              "Single"
            ]
          },
          {
            "id": "chem-12-32",
            "label": "Bond enthalpy Si–S",
            "formula": "Si–S: $293\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–S",
              "293",
              "Single"
            ]
          },
          {
            "id": "chem-12-33",
            "label": "Bond enthalpy Si–F",
            "formula": "Si–F: $597\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–F",
              "597",
              "Single"
            ]
          },
          {
            "id": "chem-12-34",
            "label": "Bond enthalpy Si–Cl",
            "formula": "Si–Cl: $400\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–Cl",
              "400",
              "Single"
            ]
          },
          {
            "id": "chem-12-35",
            "label": "Bond enthalpy Si–Br",
            "formula": "Si–Br: $330\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–Br",
              "330",
              "Single"
            ]
          },
          {
            "id": "chem-12-36",
            "label": "Bond enthalpy Si–I",
            "formula": "Si–I: $234\\text{ kJ mol}^{-1}$",
            "cells": [
              "Si–I",
              "234",
              "Single"
            ]
          },
          {
            "id": "chem-12-37",
            "label": "Bond enthalpy P–H",
            "formula": "P–H: $322\\text{ kJ mol}^{-1}$",
            "cells": [
              "P–H",
              "322",
              "Single"
            ]
          },
          {
            "id": "chem-12-38",
            "label": "Bond enthalpy P–P",
            "formula": "P–P: $198\\text{ kJ mol}^{-1}$",
            "cells": [
              "P–P",
              "198",
              "Single"
            ]
          },
          {
            "id": "chem-12-39",
            "label": "Bond enthalpy P–F",
            "formula": "P–F: $490\\text{ kJ mol}^{-1}$",
            "cells": [
              "P–F",
              "490",
              "Single"
            ]
          },
          {
            "id": "chem-12-40",
            "label": "Bond enthalpy P–Cl",
            "formula": "P–Cl: $322\\text{ kJ mol}^{-1}$",
            "cells": [
              "P–Cl",
              "322",
              "Single"
            ]
          },
          {
            "id": "chem-12-41",
            "label": "Bond enthalpy P–Br",
            "formula": "P–Br: $264\\text{ kJ mol}^{-1}$",
            "cells": [
              "P–Br",
              "264",
              "Single"
            ]
          },
          {
            "id": "chem-12-42",
            "label": "Bond enthalpy P–I",
            "formula": "P–I: $184\\text{ kJ mol}^{-1}$",
            "cells": [
              "P–I",
              "184",
              "Single"
            ]
          },
          {
            "id": "chem-12-43",
            "label": "Bond enthalpy S–H",
            "formula": "S–H: $364\\text{ kJ mol}^{-1}$",
            "cells": [
              "S–H",
              "364",
              "Single"
            ]
          },
          {
            "id": "chem-12-44",
            "label": "Bond enthalpy S–S",
            "formula": "S–S: $266\\text{ kJ mol}^{-1}$",
            "cells": [
              "S–S",
              "266",
              "Single"
            ]
          },
          {
            "id": "chem-12-45",
            "label": "Bond enthalpy S–F",
            "formula": "S–F: $327\\text{ kJ mol}^{-1}$",
            "cells": [
              "S–F",
              "327",
              "Single"
            ]
          },
          {
            "id": "chem-12-46",
            "label": "Bond enthalpy S–Cl",
            "formula": "S–Cl: $271\\text{ kJ mol}^{-1}$",
            "cells": [
              "S–Cl",
              "271",
              "Single"
            ]
          },
          {
            "id": "chem-12-47",
            "label": "Bond enthalpy S–Br",
            "formula": "S–Br: $218\\text{ kJ mol}^{-1}$",
            "cells": [
              "S–Br",
              "218",
              "Single"
            ]
          },
          {
            "id": "chem-12-48",
            "label": "Bond enthalpy F–F",
            "formula": "F–F: $159\\text{ kJ mol}^{-1}$",
            "cells": [
              "F–F",
              "159",
              "Single"
            ]
          },
          {
            "id": "chem-12-49",
            "label": "Bond enthalpy F–Cl",
            "formula": "F–Cl: $255\\text{ kJ mol}^{-1}$",
            "cells": [
              "F–Cl",
              "255",
              "Single"
            ]
          },
          {
            "id": "chem-12-50",
            "label": "Bond enthalpy F–Br",
            "formula": "F–Br: $249\\text{ kJ mol}^{-1}$",
            "cells": [
              "F–Br",
              "249",
              "Single"
            ]
          },
          {
            "id": "chem-12-51",
            "label": "Bond enthalpy F–I",
            "formula": "F–I: $280\\text{ kJ mol}^{-1}$",
            "cells": [
              "F–I",
              "280",
              "Single"
            ]
          },
          {
            "id": "chem-12-52",
            "label": "Bond enthalpy Cl–Cl",
            "formula": "Cl–Cl: $242\\text{ kJ mol}^{-1}$",
            "cells": [
              "Cl–Cl",
              "242",
              "Single"
            ]
          },
          {
            "id": "chem-12-53",
            "label": "Bond enthalpy Cl–Br",
            "formula": "Cl–Br: $219\\text{ kJ mol}^{-1}$",
            "cells": [
              "Cl–Br",
              "219",
              "Single"
            ]
          },
          {
            "id": "chem-12-54",
            "label": "Bond enthalpy Cl–I",
            "formula": "Cl–I: $211\\text{ kJ mol}^{-1}$",
            "cells": [
              "Cl–I",
              "211",
              "Single"
            ]
          },
          {
            "id": "chem-12-55",
            "label": "Bond enthalpy Br–Br",
            "formula": "Br–Br: $193\\text{ kJ mol}^{-1}$",
            "cells": [
              "Br–Br",
              "193",
              "Single"
            ]
          },
          {
            "id": "chem-12-56",
            "label": "Bond enthalpy Br–I",
            "formula": "Br–I: $178\\text{ kJ mol}^{-1}$",
            "cells": [
              "Br–I",
              "178",
              "Single"
            ]
          },
          {
            "id": "chem-12-57",
            "label": "Bond enthalpy I–I",
            "formula": "I–I: $151\\text{ kJ mol}^{-1}$",
            "cells": [
              "I–I",
              "151",
              "Single"
            ]
          },
          {
            "id": "chem-12-58",
            "label": "Bond enthalpy C=C",
            "formula": "C=C: $614\\text{ kJ mol}^{-1}$",
            "cells": [
              "C=C",
              "614",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-59",
            "label": "Bond enthalpy C=N",
            "formula": "C=N: $615\\text{ kJ mol}^{-1}$",
            "cells": [
              "C=N",
              "615",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-60",
            "label": "Bond enthalpy C=O",
            "formula": "C=O: $804\\text{ kJ mol}^{-1}$",
            "cells": [
              "C=O",
              "804",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-61",
            "label": "Bond enthalpy C=S",
            "formula": "C=S: $536\\text{ kJ mol}^{-1}$",
            "cells": [
              "C=S",
              "536",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-62",
            "label": "Bond enthalpy N=N",
            "formula": "N=N: $470\\text{ kJ mol}^{-1}$",
            "cells": [
              "N=N",
              "470",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-63",
            "label": "Bond enthalpy N=O",
            "formula": "N=O: $587\\text{ kJ mol}^{-1}$",
            "cells": [
              "N=O",
              "587",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-64",
            "label": "Bond enthalpy O=O",
            "formula": "O=O: $498\\text{ kJ mol}^{-1}$",
            "cells": [
              "O=O",
              "498",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-65",
            "label": "Bond enthalpy O=S",
            "formula": "O=S: $522\\text{ kJ mol}^{-1}$",
            "cells": [
              "O=S",
              "522",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-66",
            "label": "Bond enthalpy S=S",
            "formula": "S=S: $429\\text{ kJ mol}^{-1}$",
            "cells": [
              "S=S",
              "429",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-67",
            "label": "Bond enthalpy C≡C",
            "formula": "C≡C: $839\\text{ kJ mol}^{-1}$",
            "cells": [
              "C≡C",
              "839",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-68",
            "label": "Bond enthalpy C≡N",
            "formula": "C≡N: $890\\text{ kJ mol}^{-1}$",
            "cells": [
              "C≡N",
              "890",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-69",
            "label": "Bond enthalpy C≡O",
            "formula": "C≡O: $1077\\text{ kJ mol}^{-1}$",
            "cells": [
              "C≡O",
              "1077",
              "Multiple"
            ]
          },
          {
            "id": "chem-12-70",
            "label": "Bond enthalpy N≡N",
            "formula": "N≡N: $945\\text{ kJ mol}^{-1}$",
            "cells": [
              "N≡N",
              "945",
              "Multiple"
            ]
          }
        ]
      },
      {
        "id": "chem-s13",
        "title": "13. Thermodynamic data (selected compounds)",
        "display": "table",
        "columns": [
          "Substance",
          "Formula",
          "State",
          "ΔHf°",
          "ΔGf°",
          "S°"
        ],
        "note": "$\\Delta H_f^\\ominus$ and $\\Delta G_f^\\ominus$ in $\\text{kJ mol}^{-1}$; $S^\\ominus$ in $\\text{J K}^{-1}\\text{ mol}^{-1}$.",
        "items": [
          {
            "id": "chem-13-1",
            "label": "methane (CH₄, g)",
            "formula": "$\\Delta H_f^\\ominus = −74$, $\\Delta G_f^\\ominus = −50\\text{ kJ mol}^{-1}$, $S^\\ominus = +186\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "methane",
              "CH₄",
              "g",
              "−74",
              "−50",
              "+186"
            ]
          },
          {
            "id": "chem-13-2",
            "label": "ethane (C₂H₆, g)",
            "formula": "$\\Delta H_f^\\ominus = −84$, $\\Delta G_f^\\ominus = −32\\text{ kJ mol}^{-1}$, $S^\\ominus = +230\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethane",
              "C₂H₆",
              "g",
              "−84",
              "−32",
              "+230"
            ]
          },
          {
            "id": "chem-13-3",
            "label": "propane (C₃H₈, g)",
            "formula": "$\\Delta H_f^\\ominus = −105$, $\\Delta G_f^\\ominus = −24\\text{ kJ mol}^{-1}$, $S^\\ominus = +270\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "propane",
              "C₃H₈",
              "g",
              "−105",
              "−24",
              "+270"
            ]
          },
          {
            "id": "chem-13-4",
            "label": "butane (C₄H₁₀, g)",
            "formula": "$\\Delta H_f^\\ominus = −126$, $\\Delta G_f^\\ominus = −17\\text{ kJ mol}^{-1}$, $S^\\ominus = +310\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "butane",
              "C₄H₁₀",
              "g",
              "−126",
              "−17",
              "+310"
            ]
          },
          {
            "id": "chem-13-5",
            "label": "pentane (C₅H₁₂, l)",
            "formula": "$\\Delta H_f^\\ominus = −173$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "pentane",
              "C₅H₁₂",
              "l",
              "−173",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-6",
            "label": "hexane (C₆H₁₄, l)",
            "formula": "$\\Delta H_f^\\ominus = −199$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "hexane",
              "C₆H₁₄",
              "l",
              "−199",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-7",
            "label": "ethene (C₂H₄, g)",
            "formula": "$\\Delta H_f^\\ominus = +52$, $\\Delta G_f^\\ominus = +68\\text{ kJ mol}^{-1}$, $S^\\ominus = +220\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethene",
              "C₂H₄",
              "g",
              "+52",
              "+68",
              "+220"
            ]
          },
          {
            "id": "chem-13-8",
            "label": "propene (C₃H₆, g)",
            "formula": "$\\Delta H_f^\\ominus = +20$, $\\Delta G_f^\\ominus = +62\\text{ kJ mol}^{-1}$, $S^\\ominus = +267\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "propene",
              "C₃H₆",
              "g",
              "+20",
              "+62",
              "+267"
            ]
          },
          {
            "id": "chem-13-9",
            "label": "but-1-ene (C₄H₈, g)",
            "formula": "$\\Delta H_f^\\ominus = +0.1$, $\\Delta G_f^\\ominus = +71\\text{ kJ mol}^{-1}$, $S^\\ominus = +306\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "but-1-ene",
              "C₄H₈",
              "g",
              "+0.1",
              "+71",
              "+306"
            ]
          },
          {
            "id": "chem-13-10",
            "label": "cis-but-2-ene (C₄H₈, g)",
            "formula": "$\\Delta H_f^\\ominus = −7$, $\\Delta G_f^\\ominus = +66\\text{ kJ mol}^{-1}$, $S^\\ominus = +301\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "cis-but-2-ene",
              "C₄H₈",
              "g",
              "−7",
              "+66",
              "+301"
            ]
          },
          {
            "id": "chem-13-11",
            "label": "trans-but-2-ene (C₄H₈, g)",
            "formula": "$\\Delta H_f^\\ominus = −11$, $\\Delta G_f^\\ominus = +63\\text{ kJ mol}^{-1}$, $S^\\ominus = +297\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "trans-but-2-ene",
              "C₄H₈",
              "g",
              "−11",
              "+63",
              "+297"
            ]
          },
          {
            "id": "chem-13-12",
            "label": "ethyne (C₂H₂, g)",
            "formula": "$\\Delta H_f^\\ominus = +228$, $\\Delta G_f^\\ominus = +211\\text{ kJ mol}^{-1}$, $S^\\ominus = +201\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethyne",
              "C₂H₂",
              "g",
              "+228",
              "+211",
              "+201"
            ]
          },
          {
            "id": "chem-13-13",
            "label": "propyne (C₃H₄, g)",
            "formula": "$\\Delta H_f^\\ominus = +185$, $\\Delta G_f^\\ominus = +194\\text{ kJ mol}^{-1}$, $S^\\ominus = +248\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "propyne",
              "C₃H₄",
              "g",
              "+185",
              "+194",
              "+248"
            ]
          },
          {
            "id": "chem-13-14",
            "label": "buta-1,3-diene (C₄H₆, g)",
            "formula": "$\\Delta H_f^\\ominus = +110$, $\\Delta G_f^\\ominus = +151\\text{ kJ mol}^{-1}$, $S^\\ominus = +279\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "buta-1,3-diene",
              "C₄H₆",
              "g",
              "+110",
              "+151",
              "+279"
            ]
          },
          {
            "id": "chem-13-15",
            "label": "cyclohexane (C₆H₁₂, l)",
            "formula": "$\\Delta H_f^\\ominus = −156$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "cyclohexane",
              "C₆H₁₂",
              "l",
              "−156",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-16",
            "label": "benzene (C₆H₆, l)",
            "formula": "$\\Delta H_f^\\ominus = +49$, $\\Delta G_f^\\ominus = +125\\text{ kJ mol}^{-1}$, $S^\\ominus = +173\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "benzene",
              "C₆H₆",
              "l",
              "+49",
              "+125",
              "+173"
            ]
          },
          {
            "id": "chem-13-17",
            "label": "methylbenzene (C₆H₅CH₃, l)",
            "formula": "$\\Delta H_f^\\ominus = +12$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "methylbenzene",
              "C₆H₅CH₃",
              "l",
              "+12",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-18",
            "label": "ethylbenzene (C₆H₅CH₂CH₃, l)",
            "formula": "$\\Delta H_f^\\ominus = −12$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethylbenzene",
              "C₆H₅CH₂CH₃",
              "l",
              "−12",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-19",
            "label": "phenylethene (C₆H₅CHCH₂, l)",
            "formula": "$\\Delta H_f^\\ominus = +104$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "phenylethene",
              "C₆H₅CHCH₂",
              "l",
              "+104",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-20",
            "label": "chloromethane (CH₃Cl, g)",
            "formula": "$\\Delta H_f^\\ominus = −82$, $\\Delta G_f^\\ominus = −58\\text{ kJ mol}^{-1}$, $S^\\ominus = +235\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "chloromethane",
              "CH₃Cl",
              "g",
              "−82",
              "−58",
              "+235"
            ]
          },
          {
            "id": "chem-13-21",
            "label": "dichloromethane (CH₂Cl₂, l)",
            "formula": "$\\Delta H_f^\\ominus = −124$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = +178\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "dichloromethane",
              "CH₂Cl₂",
              "l",
              "−124",
              "—",
              "+178"
            ]
          },
          {
            "id": "chem-13-22",
            "label": "trichloromethane (CHCl₃, l)",
            "formula": "$\\Delta H_f^\\ominus = −134$, $\\Delta G_f^\\ominus = −74\\text{ kJ mol}^{-1}$, $S^\\ominus = +202\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "trichloromethane",
              "CHCl₃",
              "l",
              "−134",
              "−74",
              "+202"
            ]
          },
          {
            "id": "chem-13-23",
            "label": "bromomethane (CH₃Br, g)",
            "formula": "$\\Delta H_f^\\ominus = −36$, $\\Delta G_f^\\ominus = −26\\text{ kJ mol}^{-1}$, $S^\\ominus = +246\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "bromomethane",
              "CH₃Br",
              "g",
              "−36",
              "−26",
              "+246"
            ]
          },
          {
            "id": "chem-13-24",
            "label": "iodomethane (CH₃I, l)",
            "formula": "$\\Delta H_f^\\ominus = −14$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = +163\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "iodomethane",
              "CH₃I",
              "l",
              "−14",
              "—",
              "+163"
            ]
          },
          {
            "id": "chem-13-25",
            "label": "chloroethane (C₂H₅Cl, g)",
            "formula": "$\\Delta H_f^\\ominus = −137$, $\\Delta G_f^\\ominus = −53\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "chloroethane",
              "C₂H₅Cl",
              "g",
              "−137",
              "−53",
              "—"
            ]
          },
          {
            "id": "chem-13-26",
            "label": "bromoethane (C₂H₅Br, l)",
            "formula": "$\\Delta H_f^\\ominus = −90$, $\\Delta G_f^\\ominus = −26\\text{ kJ mol}^{-1}$, $S^\\ominus = +199\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "bromoethane",
              "C₂H₅Br",
              "l",
              "−90",
              "−26",
              "+199"
            ]
          },
          {
            "id": "chem-13-27",
            "label": "chlorobenzene (C₆H₅Cl, l)",
            "formula": "$\\Delta H_f^\\ominus = +11$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = —\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "chlorobenzene",
              "C₆H₅Cl",
              "l",
              "+11",
              "—",
              "—"
            ]
          },
          {
            "id": "chem-13-28",
            "label": "methanol (CH₃OH, l)",
            "formula": "$\\Delta H_f^\\ominus = −239$, $\\Delta G_f^\\ominus = −167\\text{ kJ mol}^{-1}$, $S^\\ominus = +127\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "methanol",
              "CH₃OH",
              "l",
              "−239",
              "−167",
              "+127"
            ]
          },
          {
            "id": "chem-13-29",
            "label": "ethanol (C₂H₅OH, l)",
            "formula": "$\\Delta H_f^\\ominus = −278$, $\\Delta G_f^\\ominus = −175\\text{ kJ mol}^{-1}$, $S^\\ominus = +161\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethanol",
              "C₂H₅OH",
              "l",
              "−278",
              "−175",
              "+161"
            ]
          },
          {
            "id": "chem-13-30",
            "label": "phenol (C₆H₅OH, s)",
            "formula": "$\\Delta H_f^\\ominus = −165$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = +144\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "phenol",
              "C₆H₅OH",
              "s",
              "−165",
              "—",
              "+144"
            ]
          },
          {
            "id": "chem-13-31",
            "label": "methanal (HCHO, g)",
            "formula": "$\\Delta H_f^\\ominus = −109$, $\\Delta G_f^\\ominus = −102\\text{ kJ mol}^{-1}$, $S^\\ominus = +219\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "methanal",
              "HCHO",
              "g",
              "−109",
              "−102",
              "+219"
            ]
          },
          {
            "id": "chem-13-32",
            "label": "ethanal (CH₃CHO, g)",
            "formula": "$\\Delta H_f^\\ominus = −166$, $\\Delta G_f^\\ominus = −133\\text{ kJ mol}^{-1}$, $S^\\ominus = +264\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethanal",
              "CH₃CHO",
              "g",
              "−166",
              "−133",
              "+264"
            ]
          },
          {
            "id": "chem-13-33",
            "label": "propanone ((CH₃)₂CO, l)",
            "formula": "$\\Delta H_f^\\ominus = −248$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = +200\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "propanone",
              "(CH₃)₂CO",
              "l",
              "−248",
              "—",
              "+200"
            ]
          },
          {
            "id": "chem-13-34",
            "label": "methanoic acid (HCOOH, l)",
            "formula": "$\\Delta H_f^\\ominus = −425$, $\\Delta G_f^\\ominus = −361\\text{ kJ mol}^{-1}$, $S^\\ominus = +129\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "methanoic acid",
              "HCOOH",
              "l",
              "−425",
              "−361",
              "+129"
            ]
          },
          {
            "id": "chem-13-35",
            "label": "ethanoic acid (CH₃COOH, l)",
            "formula": "$\\Delta H_f^\\ominus = −484$, $\\Delta G_f^\\ominus = −390\\text{ kJ mol}^{-1}$, $S^\\ominus = +160\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "ethanoic acid",
              "CH₃COOH",
              "l",
              "−484",
              "−390",
              "+160"
            ]
          },
          {
            "id": "chem-13-36",
            "label": "benzoic acid (C₆H₅COOH, s)",
            "formula": "$\\Delta H_f^\\ominus = −385$, $\\Delta G_f^\\ominus = —\\text{ kJ mol}^{-1}$, $S^\\ominus = +168\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "benzoic acid",
              "C₆H₅COOH",
              "s",
              "−385",
              "—",
              "+168"
            ]
          },
          {
            "id": "chem-13-37",
            "label": "methylamine (CH₃NH₂, g)",
            "formula": "$\\Delta H_f^\\ominus = −23$, $\\Delta G_f^\\ominus = +32\\text{ kJ mol}^{-1}$, $S^\\ominus = +243\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "methylamine",
              "CH₃NH₂",
              "g",
              "−23",
              "+32",
              "+243"
            ]
          },
          {
            "id": "chem-13-38",
            "label": "water (H₂O, l)",
            "formula": "$\\Delta H_f^\\ominus = −286$, $\\Delta G_f^\\ominus = −237\\text{ kJ mol}^{-1}$, $S^\\ominus = +70\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "water",
              "H₂O",
              "l",
              "−286",
              "−237",
              "+70"
            ]
          },
          {
            "id": "chem-13-39",
            "label": "steam (H₂O, g)",
            "formula": "$\\Delta H_f^\\ominus = −242$, $\\Delta G_f^\\ominus = −229\\text{ kJ mol}^{-1}$, $S^\\ominus = +189\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "steam",
              "H₂O",
              "g",
              "−242",
              "−229",
              "+189"
            ]
          },
          {
            "id": "chem-13-40",
            "label": "carbon monoxide (CO, g)",
            "formula": "$\\Delta H_f^\\ominus = −111$, $\\Delta G_f^\\ominus = −137\\text{ kJ mol}^{-1}$, $S^\\ominus = +198\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "carbon monoxide",
              "CO",
              "g",
              "−111",
              "−137",
              "+198"
            ]
          },
          {
            "id": "chem-13-41",
            "label": "carbon dioxide (CO₂, g)",
            "formula": "$\\Delta H_f^\\ominus = −394$, $\\Delta G_f^\\ominus = −394\\text{ kJ mol}^{-1}$, $S^\\ominus = +214\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "carbon dioxide",
              "CO₂",
              "g",
              "−394",
              "−394",
              "+214"
            ]
          },
          {
            "id": "chem-13-42",
            "label": "hydrogen bromide (HBr, g)",
            "formula": "$\\Delta H_f^\\ominus = −36$, $\\Delta G_f^\\ominus = −53\\text{ kJ mol}^{-1}$, $S^\\ominus = +199\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "hydrogen bromide",
              "HBr",
              "g",
              "−36",
              "−53",
              "+199"
            ]
          },
          {
            "id": "chem-13-43",
            "label": "hydrogen chloride (HCl, g)",
            "formula": "$\\Delta H_f^\\ominus = −92$, $\\Delta G_f^\\ominus = −95\\text{ kJ mol}^{-1}$, $S^\\ominus = +187\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "hydrogen chloride",
              "HCl",
              "g",
              "−92",
              "−95",
              "+187"
            ]
          },
          {
            "id": "chem-13-44",
            "label": "hydrogen fluoride (HF, g)",
            "formula": "$\\Delta H_f^\\ominus = −273$, $\\Delta G_f^\\ominus = −275\\text{ kJ mol}^{-1}$, $S^\\ominus = +174\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "hydrogen fluoride",
              "HF",
              "g",
              "−273",
              "−275",
              "+174"
            ]
          },
          {
            "id": "chem-13-45",
            "label": "hydrogen iodide (HI, g)",
            "formula": "$\\Delta H_f^\\ominus = +26$, $\\Delta G_f^\\ominus = +2\\text{ kJ mol}^{-1}$, $S^\\ominus = +207\\text{ J K}^{-1}\\text{ mol}^{-1}$",
            "cells": [
              "hydrogen iodide",
              "HI",
              "g",
              "+26",
              "+2",
              "+207"
            ]
          }
        ]
      },
      {
        "id": "chem-s14",
        "title": "14. Enthalpies of combustion",
        "note": "Values of $\\Delta H_c^\\ominus$ at $298.15\\text{ K}$ and $100\\text{ kPa}$, in $\\text{kJ mol}^{-1}$.",
        "display": "table",
        "columns": [
          "Substance",
          "Formula",
          "State",
          "ΔHc° / kJ mol⁻¹"
        ],
        "items": [
          {
            "id": "chem-14-1",
            "label": "ΔHc° hydrogen (H₂, g)",
            "formula": "$\\Delta H_c^\\ominus = −286\\text{ kJ mol}^{-1}$",
            "cells": [
              "hydrogen",
              "H₂",
              "g",
              "−286"
            ]
          },
          {
            "id": "chem-14-2",
            "label": "ΔHc° sulfur (S, s)",
            "formula": "$\\Delta H_c^\\ominus = −297\\text{ kJ mol}^{-1}$",
            "cells": [
              "sulfur",
              "S",
              "s",
              "−297"
            ]
          },
          {
            "id": "chem-14-3",
            "label": "ΔHc° carbon (graphite) (C, s)",
            "formula": "$\\Delta H_c^\\ominus = −394\\text{ kJ mol}^{-1}$",
            "cells": [
              "carbon (graphite)",
              "C",
              "s",
              "−394"
            ]
          },
          {
            "id": "chem-14-4",
            "label": "ΔHc° carbon monoxide (CO, g)",
            "formula": "$\\Delta H_c^\\ominus = −283\\text{ kJ mol}^{-1}$",
            "cells": [
              "carbon monoxide",
              "CO",
              "g",
              "−283"
            ]
          },
          {
            "id": "chem-14-5",
            "label": "ΔHc° methane (CH₄, g)",
            "formula": "$\\Delta H_c^\\ominus = −891\\text{ kJ mol}^{-1}$",
            "cells": [
              "methane",
              "CH₄",
              "g",
              "−891"
            ]
          },
          {
            "id": "chem-14-6",
            "label": "ΔHc° ethane (C₂H₆, g)",
            "formula": "$\\Delta H_c^\\ominus = −1561\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethane",
              "C₂H₆",
              "g",
              "−1561"
            ]
          },
          {
            "id": "chem-14-7",
            "label": "ΔHc° propane (C₃H₈, g)",
            "formula": "$\\Delta H_c^\\ominus = −2219\\text{ kJ mol}^{-1}$",
            "cells": [
              "propane",
              "C₃H₈",
              "g",
              "−2219"
            ]
          },
          {
            "id": "chem-14-8",
            "label": "ΔHc° butane (C₄H₁₀, g)",
            "formula": "$\\Delta H_c^\\ominus = −2878\\text{ kJ mol}^{-1}$",
            "cells": [
              "butane",
              "C₄H₁₀",
              "g",
              "−2878"
            ]
          },
          {
            "id": "chem-14-9",
            "label": "ΔHc° pentane (C₅H₁₂, l)",
            "formula": "$\\Delta H_c^\\ominus = −3509\\text{ kJ mol}^{-1}$",
            "cells": [
              "pentane",
              "C₅H₁₂",
              "l",
              "−3509"
            ]
          },
          {
            "id": "chem-14-10",
            "label": "ΔHc° hexane (C₆H₁₄, l)",
            "formula": "$\\Delta H_c^\\ominus = −4163\\text{ kJ mol}^{-1}$",
            "cells": [
              "hexane",
              "C₆H₁₄",
              "l",
              "−4163"
            ]
          },
          {
            "id": "chem-14-11",
            "label": "ΔHc° octane (C₈H₁₈, l)",
            "formula": "$\\Delta H_c^\\ominus = −5470\\text{ kJ mol}^{-1}$",
            "cells": [
              "octane",
              "C₈H₁₈",
              "l",
              "−5470"
            ]
          },
          {
            "id": "chem-14-12",
            "label": "ΔHc° cyclohexane (C₆H₁₂, l)",
            "formula": "$\\Delta H_c^\\ominus = −3920\\text{ kJ mol}^{-1}$",
            "cells": [
              "cyclohexane",
              "C₆H₁₂",
              "l",
              "−3920"
            ]
          },
          {
            "id": "chem-14-13",
            "label": "ΔHc° ethene (C₂H₄, g)",
            "formula": "$\\Delta H_c^\\ominus = −1411\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethene",
              "C₂H₄",
              "g",
              "−1411"
            ]
          },
          {
            "id": "chem-14-14",
            "label": "ΔHc° buta-1,3-diene (C₄H₆, g)",
            "formula": "$\\Delta H_c^\\ominus = −2541\\text{ kJ mol}^{-1}$",
            "cells": [
              "buta-1,3-diene",
              "C₄H₆",
              "g",
              "−2541"
            ]
          },
          {
            "id": "chem-14-15",
            "label": "ΔHc° ethyne (C₂H₂, g)",
            "formula": "$\\Delta H_c^\\ominus = −1301\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethyne",
              "C₂H₂",
              "g",
              "−1301"
            ]
          },
          {
            "id": "chem-14-16",
            "label": "ΔHc° benzene (C₆H₆, l)",
            "formula": "$\\Delta H_c^\\ominus = −3268\\text{ kJ mol}^{-1}$",
            "cells": [
              "benzene",
              "C₆H₆",
              "l",
              "−3268"
            ]
          },
          {
            "id": "chem-14-17",
            "label": "ΔHc° methylbenzene (C₆H₅CH₃, l)",
            "formula": "$\\Delta H_c^\\ominus = −3910\\text{ kJ mol}^{-1}$",
            "cells": [
              "methylbenzene",
              "C₆H₅CH₃",
              "l",
              "−3910"
            ]
          },
          {
            "id": "chem-14-18",
            "label": "ΔHc° naphthalene (C₁₀H₈, s)",
            "formula": "$\\Delta H_c^\\ominus = −5156\\text{ kJ mol}^{-1}$",
            "cells": [
              "naphthalene",
              "C₁₀H₈",
              "s",
              "−5156"
            ]
          },
          {
            "id": "chem-14-19",
            "label": "ΔHc° chloroethane (C₂H₅Cl, g)",
            "formula": "$\\Delta H_c^\\ominus = −1413\\text{ kJ mol}^{-1}$",
            "cells": [
              "chloroethane",
              "C₂H₅Cl",
              "g",
              "−1413"
            ]
          },
          {
            "id": "chem-14-20",
            "label": "ΔHc° iodoethane (C₂H₅I, l)",
            "formula": "$\\Delta H_c^\\ominus = −1463\\text{ kJ mol}^{-1}$",
            "cells": [
              "iodoethane",
              "C₂H₅I",
              "l",
              "−1463"
            ]
          },
          {
            "id": "chem-14-21",
            "label": "ΔHc° trichloromethane (CHCl₃, l)",
            "formula": "$\\Delta H_c^\\ominus = −473\\text{ kJ mol}^{-1}$",
            "cells": [
              "trichloromethane",
              "CHCl₃",
              "l",
              "−473"
            ]
          },
          {
            "id": "chem-14-22",
            "label": "ΔHc° methanol (CH₃OH, l)",
            "formula": "$\\Delta H_c^\\ominus = −726\\text{ kJ mol}^{-1}$",
            "cells": [
              "methanol",
              "CH₃OH",
              "l",
              "−726"
            ]
          },
          {
            "id": "chem-14-23",
            "label": "ΔHc° ethanol (C₂H₅OH, l)",
            "formula": "$\\Delta H_c^\\ominus = −1367\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethanol",
              "C₂H₅OH",
              "l",
              "−1367"
            ]
          },
          {
            "id": "chem-14-24",
            "label": "ΔHc° propan-1-ol (C₃H₇OH, l)",
            "formula": "$\\Delta H_c^\\ominus = −2021\\text{ kJ mol}^{-1}$",
            "cells": [
              "propan-1-ol",
              "C₃H₇OH",
              "l",
              "−2021"
            ]
          },
          {
            "id": "chem-14-25",
            "label": "ΔHc° butan-1-ol (C₄H₉OH, l)",
            "formula": "$\\Delta H_c^\\ominus = −2676\\text{ kJ mol}^{-1}$",
            "cells": [
              "butan-1-ol",
              "C₄H₉OH",
              "l",
              "−2676"
            ]
          },
          {
            "id": "chem-14-26",
            "label": "ΔHc° cyclohexanol (C₆H₁₁OH, s)",
            "formula": "$\\Delta H_c^\\ominus = −3728\\text{ kJ mol}^{-1}$",
            "cells": [
              "cyclohexanol",
              "C₆H₁₁OH",
              "s",
              "−3728"
            ]
          },
          {
            "id": "chem-14-27",
            "label": "ΔHc° phenol (C₆H₅OH, s)",
            "formula": "$\\Delta H_c^\\ominus = −3053\\text{ kJ mol}^{-1}$",
            "cells": [
              "phenol",
              "C₆H₅OH",
              "s",
              "−3053"
            ]
          },
          {
            "id": "chem-14-28",
            "label": "ΔHc° ethoxyethane ((C₂H₅)₂O, l)",
            "formula": "$\\Delta H_c^\\ominus = −2724\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethoxyethane",
              "(C₂H₅)₂O",
              "l",
              "−2724"
            ]
          },
          {
            "id": "chem-14-29",
            "label": "ΔHc° methanal (HCHO, g)",
            "formula": "$\\Delta H_c^\\ominus = −571\\text{ kJ mol}^{-1}$",
            "cells": [
              "methanal",
              "HCHO",
              "g",
              "−571"
            ]
          },
          {
            "id": "chem-14-30",
            "label": "ΔHc° ethanal (CH₃CHO, g)",
            "formula": "$\\Delta H_c^\\ominus = −1167\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethanal",
              "CH₃CHO",
              "g",
              "−1167"
            ]
          },
          {
            "id": "chem-14-31",
            "label": "ΔHc° benzaldehyde (C₆H₅CHO, l)",
            "formula": "$\\Delta H_c^\\ominus = −3525\\text{ kJ mol}^{-1}$",
            "cells": [
              "benzaldehyde",
              "C₆H₅CHO",
              "l",
              "−3525"
            ]
          },
          {
            "id": "chem-14-32",
            "label": "ΔHc° propanone ((CH₃)₂CO, l)",
            "formula": "$\\Delta H_c^\\ominus = −1790\\text{ kJ mol}^{-1}$",
            "cells": [
              "propanone",
              "(CH₃)₂CO",
              "l",
              "−1790"
            ]
          },
          {
            "id": "chem-14-33",
            "label": "ΔHc° pentan-3-one ((C₂H₅)₂CO, l)",
            "formula": "$\\Delta H_c^\\ominus = −3100\\text{ kJ mol}^{-1}$",
            "cells": [
              "pentan-3-one",
              "(C₂H₅)₂CO",
              "l",
              "−3100"
            ]
          },
          {
            "id": "chem-14-34",
            "label": "ΔHc° phenylethanone (CH₃COC₆H₅, l)",
            "formula": "$\\Delta H_c^\\ominus = −4149\\text{ kJ mol}^{-1}$",
            "cells": [
              "phenylethanone",
              "CH₃COC₆H₅",
              "l",
              "−4149"
            ]
          },
          {
            "id": "chem-14-35",
            "label": "ΔHc° methanoic acid (HCOOH, l)",
            "formula": "$\\Delta H_c^\\ominus = −255\\text{ kJ mol}^{-1}$",
            "cells": [
              "methanoic acid",
              "HCOOH",
              "l",
              "−255"
            ]
          },
          {
            "id": "chem-14-36",
            "label": "ΔHc° ethanoic acid (CH₃COOH, l)",
            "formula": "$\\Delta H_c^\\ominus = −874\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethanoic acid",
              "CH₃COOH",
              "l",
              "−874"
            ]
          },
          {
            "id": "chem-14-37",
            "label": "ΔHc° benzoic acid (C₆H₅COOH, s)",
            "formula": "$\\Delta H_c^\\ominus = −3228\\text{ kJ mol}^{-1}$",
            "cells": [
              "benzoic acid",
              "C₆H₅COOH",
              "s",
              "−3228"
            ]
          },
          {
            "id": "chem-14-38",
            "label": "ΔHc° ethanedioic acid ((COOH)₂, s)",
            "formula": "$\\Delta H_c^\\ominus = −243\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethanedioic acid",
              "(COOH)₂",
              "s",
              "−243"
            ]
          },
          {
            "id": "chem-14-39",
            "label": "ΔHc° ethyl ethanoate (CH₃COOC₂H₅, l)",
            "formula": "$\\Delta H_c^\\ominus = −2238\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethyl ethanoate",
              "CH₃COOC₂H₅",
              "l",
              "−2238"
            ]
          },
          {
            "id": "chem-14-40",
            "label": "ΔHc° ethanamide (CH₃CONH₂, s)",
            "formula": "$\\Delta H_c^\\ominus = −1186\\text{ kJ mol}^{-1}$",
            "cells": [
              "ethanamide",
              "CH₃CONH₂",
              "s",
              "−1186"
            ]
          },
          {
            "id": "chem-14-41",
            "label": "ΔHc° methylamine (CH₃NH₂, g)",
            "formula": "$\\Delta H_c^\\ominus = −1086\\text{ kJ mol}^{-1}$",
            "cells": [
              "methylamine",
              "CH₃NH₂",
              "g",
              "−1086"
            ]
          },
          {
            "id": "chem-14-42",
            "label": "ΔHc° phenylamine (C₆H₅NH₂, l)",
            "formula": "$\\Delta H_c^\\ominus = −3393\\text{ kJ mol}^{-1}$",
            "cells": [
              "phenylamine",
              "C₆H₅NH₂",
              "l",
              "−3393"
            ]
          },
          {
            "id": "chem-14-43",
            "label": "ΔHc° nitrobenzene (C₆H₅NO₂, l)",
            "formula": "$\\Delta H_c^\\ominus = −3088\\text{ kJ mol}^{-1}$",
            "cells": [
              "nitrobenzene",
              "C₆H₅NO₂",
              "l",
              "−3088"
            ]
          },
          {
            "id": "chem-14-44",
            "label": "ΔHc° urea (CO(NH₂)₂, s)",
            "formula": "$\\Delta H_c^\\ominus = −633\\text{ kJ mol}^{-1}$",
            "cells": [
              "urea",
              "CO(NH₂)₂",
              "s",
              "−633"
            ]
          },
          {
            "id": "chem-14-45",
            "label": "ΔHc° glucose (C₆H₁₂O₆, s)",
            "formula": "$\\Delta H_c^\\ominus = −2803\\text{ kJ mol}^{-1}$",
            "cells": [
              "glucose",
              "C₆H₁₂O₆",
              "s",
              "−2803"
            ]
          },
          {
            "id": "chem-14-46",
            "label": "ΔHc° sucrose (C₁₂H₂₂O₁₁, s)",
            "formula": "$\\Delta H_c^\\ominus = −5640\\text{ kJ mol}^{-1}$",
            "cells": [
              "sucrose",
              "C₁₂H₂₂O₁₁",
              "s",
              "−5640"
            ]
          }
        ]
      },
      {
        "id": "chem-s15",
        "title": "15. Colour wheel with wavelengths of the visible spectrum",
        "svg": "<svg class=\"booklet-svg booklet-svg-sq\" viewBox=\"0 0 260 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Colour wheel with wavelengths of the visible spectrum\">\n  <g transform=\"translate(130,110)\">\n    <path d=\"M 0,0 L 0,-72 A 72,72 0 0,1 62.35,-36 Z\" fill=\"#f97316\" fill-opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n    <path d=\"M 0,0 L 62.35,-36 A 72,72 0 0,1 62.35,36 Z\" fill=\"#eab308\" fill-opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n    <path d=\"M 0,0 L 62.35,36 A 72,72 0 0,1 0,72 Z\" fill=\"#22c55e\" fill-opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n    <path d=\"M 0,0 L 0,72 A 72,72 0 0,1 -62.35,36 Z\" fill=\"#3b82f6\" fill-opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n    <path d=\"M 0,0 L -62.35,36 A 72,72 0 0,1 -62.35,-36 Z\" fill=\"#8b5cf6\" fill-opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n    <path d=\"M 0,0 L -62.35,-36 A 72,72 0 0,1 0,-72 Z\" fill=\"#ef4444\" fill-opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n    <g font-size=\"10\" font-weight=\"600\" fill=\"var(--text)\" font-family=\"var(--font-sans)\" text-anchor=\"middle\">\n      <text x=\"24\" y=\"-36\">Orange</text>\n      <text x=\"45\" y=\"4\">Yellow</text>\n      <text x=\"24\" y=\"42\">Green</text>\n      <text x=\"-24\" y=\"42\">Blue</text>\n      <text x=\"-45\" y=\"4\">Violet</text>\n      <text x=\"-24\" y=\"-36\">Red</text>\n    </g>\n    <g font-size=\"8.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-mono)\" text-anchor=\"middle\">\n      <text x=\"0\" y=\"-79\">647 nm</text>\n      <text x=\"86\" y=\"-35\">585 nm</text>\n      <text x=\"86\" y=\"40\">575 nm</text>\n      <text x=\"0\" y=\"86\">491 nm</text>\n      <text x=\"-86\" y=\"40\">424 nm</text>\n      <text x=\"-94\" y=\"-39\">700 nm</text>\n      <text x=\"-94\" y=\"-27\">400 nm</text>\n    </g>\n  </g>\n</svg>",
        "items": [
          {
            "id": "chem-15-1",
            "label": "Red ↔ Green",
            "formula": "Red $647\\text{–}700\\text{ nm}$ ↔ Green $491\\text{–}575\\text{ nm}$"
          },
          {
            "id": "chem-15-2",
            "label": "Orange ↔ Blue",
            "formula": "Orange $585\\text{–}647\\text{ nm}$ ↔ Blue $424\\text{–}491\\text{ nm}$"
          },
          {
            "id": "chem-15-3",
            "label": "Yellow ↔ Violet",
            "formula": "Yellow $575\\text{–}585\\text{ nm}$ ↔ Violet $400\\text{–}424\\text{ nm}$"
          }
        ]
      },
      {
        "id": "chem-s16",
        "title": "16. Lattice enthalpies at 298.15 K (experimental values)",
        "note": "Endothermic process $\\text{M}_a\\text{X}_b(\\text{s}) \\to a\\text{M}^{b+}(\\text{g}) + b\\text{X}^{a-}(\\text{g})$, in $\\text{kJ mol}^{-1}$.",
        "display": "table",
        "columns": [
          "Substance",
          "ΔH°lattice / kJ mol⁻¹"
        ],
        "items": [
          {
            "id": "chem-16-alk-li-f",
            "label": "Lattice enthalpy LiF",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(LiF) = 1049\\text{ kJ mol}^{-1}$",
            "cells": [
              "LiF",
              "1049"
            ]
          },
          {
            "id": "chem-16-alk-li-cl",
            "label": "Lattice enthalpy LiCl",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(LiCl) = 864\\text{ kJ mol}^{-1}$",
            "cells": [
              "LiCl",
              "864"
            ]
          },
          {
            "id": "chem-16-alk-li-br",
            "label": "Lattice enthalpy LiBr",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(LiBr) = 820\\text{ kJ mol}^{-1}$",
            "cells": [
              "LiBr",
              "820"
            ]
          },
          {
            "id": "chem-16-alk-li-i",
            "label": "Lattice enthalpy LiI",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(LiI) = 764\\text{ kJ mol}^{-1}$",
            "cells": [
              "LiI",
              "764"
            ]
          },
          {
            "id": "chem-16-alk-na-f",
            "label": "Lattice enthalpy NaF",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(NaF) = 930\\text{ kJ mol}^{-1}$",
            "cells": [
              "NaF",
              "930"
            ]
          },
          {
            "id": "chem-16-alk-na-cl",
            "label": "Lattice enthalpy NaCl",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(NaCl) = 790\\text{ kJ mol}^{-1}$",
            "cells": [
              "NaCl",
              "790"
            ]
          },
          {
            "id": "chem-16-alk-na-br",
            "label": "Lattice enthalpy NaBr",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(NaBr) = 754\\text{ kJ mol}^{-1}$",
            "cells": [
              "NaBr",
              "754"
            ]
          },
          {
            "id": "chem-16-alk-na-i",
            "label": "Lattice enthalpy NaI",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(NaI) = 705\\text{ kJ mol}^{-1}$",
            "cells": [
              "NaI",
              "705"
            ]
          },
          {
            "id": "chem-16-alk-k-f",
            "label": "Lattice enthalpy KF",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(KF) = 829\\text{ kJ mol}^{-1}$",
            "cells": [
              "KF",
              "829"
            ]
          },
          {
            "id": "chem-16-alk-k-cl",
            "label": "Lattice enthalpy KCl",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(KCl) = 720\\text{ kJ mol}^{-1}$",
            "cells": [
              "KCl",
              "720"
            ]
          },
          {
            "id": "chem-16-alk-k-br",
            "label": "Lattice enthalpy KBr",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(KBr) = 691\\text{ kJ mol}^{-1}$",
            "cells": [
              "KBr",
              "691"
            ]
          },
          {
            "id": "chem-16-alk-k-i",
            "label": "Lattice enthalpy KI",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(KI) = 650\\text{ kJ mol}^{-1}$",
            "cells": [
              "KI",
              "650"
            ]
          },
          {
            "id": "chem-16-alk-rb-f",
            "label": "Lattice enthalpy RbF",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(RbF) = 795\\text{ kJ mol}^{-1}$",
            "cells": [
              "RbF",
              "795"
            ]
          },
          {
            "id": "chem-16-alk-rb-cl",
            "label": "Lattice enthalpy RbCl",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(RbCl) = 695\\text{ kJ mol}^{-1}$",
            "cells": [
              "RbCl",
              "695"
            ]
          },
          {
            "id": "chem-16-alk-rb-br",
            "label": "Lattice enthalpy RbBr",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(RbBr) = 668\\text{ kJ mol}^{-1}$",
            "cells": [
              "RbBr",
              "668"
            ]
          },
          {
            "id": "chem-16-alk-rb-i",
            "label": "Lattice enthalpy RbI",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(RbI) = 632\\text{ kJ mol}^{-1}$",
            "cells": [
              "RbI",
              "632"
            ]
          },
          {
            "id": "chem-16-alk-cs-f",
            "label": "Lattice enthalpy CsF",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CsF) = 759\\text{ kJ mol}^{-1}$",
            "cells": [
              "CsF",
              "759"
            ]
          },
          {
            "id": "chem-16-alk-cs-cl",
            "label": "Lattice enthalpy CsCl",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CsCl) = 670\\text{ kJ mol}^{-1}$",
            "cells": [
              "CsCl",
              "670"
            ]
          },
          {
            "id": "chem-16-alk-cs-br",
            "label": "Lattice enthalpy CsBr",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CsBr) = 647\\text{ kJ mol}^{-1}$",
            "cells": [
              "CsBr",
              "647"
            ]
          },
          {
            "id": "chem-16-alk-cs-i",
            "label": "Lattice enthalpy CsI",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CsI) = 613\\text{ kJ mol}^{-1}$",
            "cells": [
              "CsI",
              "613"
            ]
          },
          {
            "id": "chem-16-oth-1",
            "label": "Lattice enthalpy CaF₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CaF₂) = 2651\\text{ kJ mol}^{-1}$",
            "cells": [
              "CaF₂",
              "2651"
            ]
          },
          {
            "id": "chem-16-oth-2",
            "label": "Lattice enthalpy BeCl₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(BeCl₂) = 3033\\text{ kJ mol}^{-1}$",
            "cells": [
              "BeCl₂",
              "3033"
            ]
          },
          {
            "id": "chem-16-oth-3",
            "label": "Lattice enthalpy MgCl₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(MgCl₂) = 2540\\text{ kJ mol}^{-1}$",
            "cells": [
              "MgCl₂",
              "2540"
            ]
          },
          {
            "id": "chem-16-oth-4",
            "label": "Lattice enthalpy CaCl₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CaCl₂) = 2271\\text{ kJ mol}^{-1}$",
            "cells": [
              "CaCl₂",
              "2271"
            ]
          },
          {
            "id": "chem-16-oth-5",
            "label": "Lattice enthalpy SrCl₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(SrCl₂) = 2170\\text{ kJ mol}^{-1}$",
            "cells": [
              "SrCl₂",
              "2170"
            ]
          },
          {
            "id": "chem-16-oth-6",
            "label": "Lattice enthalpy BaCl₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(BaCl₂) = 2069\\text{ kJ mol}^{-1}$",
            "cells": [
              "BaCl₂",
              "2069"
            ]
          },
          {
            "id": "chem-16-oth-7",
            "label": "Lattice enthalpy MgO",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(MgO) = 3791\\text{ kJ mol}^{-1}$",
            "cells": [
              "MgO",
              "3791"
            ]
          },
          {
            "id": "chem-16-oth-8",
            "label": "Lattice enthalpy CaO",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CaO) = 3401\\text{ kJ mol}^{-1}$",
            "cells": [
              "CaO",
              "3401"
            ]
          },
          {
            "id": "chem-16-oth-9",
            "label": "Lattice enthalpy SrO",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(SrO) = 3223\\text{ kJ mol}^{-1}$",
            "cells": [
              "SrO",
              "3223"
            ]
          },
          {
            "id": "chem-16-oth-10",
            "label": "Lattice enthalpy BaO",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(BaO) = 3054\\text{ kJ mol}^{-1}$",
            "cells": [
              "BaO",
              "3054"
            ]
          },
          {
            "id": "chem-16-oth-11",
            "label": "Lattice enthalpy CuCl₂",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(CuCl₂) = 2824\\text{ kJ mol}^{-1}$",
            "cells": [
              "CuCl₂",
              "2824"
            ]
          },
          {
            "id": "chem-16-oth-12",
            "label": "Lattice enthalpy AgF",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(AgF) = 974\\text{ kJ mol}^{-1}$",
            "cells": [
              "AgF",
              "974"
            ]
          },
          {
            "id": "chem-16-oth-13",
            "label": "Lattice enthalpy AgCl",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(AgCl) = 918\\text{ kJ mol}^{-1}$",
            "cells": [
              "AgCl",
              "918"
            ]
          },
          {
            "id": "chem-16-oth-14",
            "label": "Lattice enthalpy AgBr",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(AgBr) = 905\\text{ kJ mol}^{-1}$",
            "cells": [
              "AgBr",
              "905"
            ]
          },
          {
            "id": "chem-16-oth-15",
            "label": "Lattice enthalpy AgI",
            "formula": "$\\Delta H^\\ominus_{\\text{lattice}}(AgI) = 892\\text{ kJ mol}^{-1}$",
            "cells": [
              "AgI",
              "892"
            ]
          }
        ]
      },
      {
        "id": "chem-s17",
        "title": "17. Triangular bonding diagram (van Arkel–Ketelaar triangle)",
        "svg": "<svg class=\"booklet-svg\" viewBox=\"0 0 460 400\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Triangular bonding diagram (van Arkel–Ketelaar triangle)\">\n  <!-- Top-left y-axis title -->\n  <text x=\"16\" y=\"21\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"var(--font-sans)\">Electronegativity difference:</text>\n  <g fill=\"var(--text)\" font-family=\"var(--font-serif)\">\n    <text x=\"78\" y=\"40\" font-size=\"12\">Δ<tspan font-style=\"italic\">χ</tspan> = |<tspan font-style=\"italic\">χ</tspan></text>\n    <text x=\"116.5\" y=\"43\" font-size=\"8.5\" font-style=\"italic\">a</text>\n    <text x=\"123.5\" y=\"40\" font-size=\"12\">− <tspan font-style=\"italic\">χ</tspan></text>\n    <text x=\"142\" y=\"43\" font-size=\"8.5\" font-style=\"italic\">b</text>\n    <text x=\"147.5\" y=\"40\" font-size=\"12\">|</text>\n  </g>\n\n  <!-- Right-side percentage headers -->\n  <g text-anchor=\"middle\" font-size=\"9.5\" font-family=\"var(--font-sans)\">\n    <text x=\"378\" y=\"19\" font-weight=\"700\" fill=\"var(--text)\">%</text>\n    <text x=\"378\" y=\"31\" font-weight=\"700\" fill=\"var(--text)\">covalent</text>\n    <text x=\"428\" y=\"19\" fill=\"var(--text-muted)\">%</text>\n    <text x=\"428\" y=\"31\" fill=\"var(--text-muted)\">ionic</text>\n  </g>\n\n  <!-- Horizontal percentage reference lines (behind triangle) -->\n  <g stroke=\"var(--border-strong)\" stroke-width=\"0.75\">\n    <line x1=\"64.0\" y1=\"68.0\" x2=\"344.2\" y2=\"68.0\"/>\n    <line x1=\"64.0\" y1=\"134.0\" x2=\"344.2\" y2=\"134.0\"/>\n    <line x1=\"64.0\" y1=\"189.4\" x2=\"344.2\" y2=\"189.4\"/>\n    <line x1=\"64.0\" y1=\"231.6\" x2=\"344.2\" y2=\"231.6\"/>\n  </g>\n\n  <!-- Opaque surface mask so gridlines stop cleanly at triangle edges in all themes -->\n  <polygon points=\"70.1,309.5 341.4,309.5 205.8,70.6\" fill=\"var(--surface)\"/>\n\n  <!-- Three bonding regions (theme-aware shades matching official IB greyscale hierarchy) -->\n  <!-- Ionic (lightest) -->\n  <polygon points=\"205.8,70.6 241.8,134.0 157.5,282.5 121.5,219.0\" fill=\"var(--text)\" fill-opacity=\"0.16\"/>\n  <!-- Polar covalent & Covalent (medium) -->\n  <polygon points=\"241.8,134.0 341.4,309.5 172.8,309.5 157.5,282.5\" fill=\"var(--text)\" fill-opacity=\"0.30\"/>\n  <!-- Metallic (darkest) -->\n  <polygon points=\"70.1,309.5 172.8,309.5 121.5,219.0\" fill=\"var(--text)\" fill-opacity=\"0.45\"/>\n\n  <!-- Left & right vertical plot borders + y-ticks -->\n  <g stroke=\"var(--text-muted)\" stroke-width=\"0.9\">\n    <line x1=\"64.0\" y1=\"68.0\" x2=\"64.0\" y2=\"309.5\"/>\n    <line x1=\"344.2\" y1=\"68.0\" x2=\"344.2\" y2=\"309.5\"/>\n    <line x1=\"59.5\" y1=\"83.0\" x2=\"64.0\" y2=\"83.0\"/>\n    <line x1=\"59.5\" y1=\"121.2\" x2=\"64.0\" y2=\"121.2\"/>\n    <line x1=\"59.5\" y1=\"159.3\" x2=\"64.0\" y2=\"159.3\"/>\n    <line x1=\"59.5\" y1=\"196.8\" x2=\"64.0\" y2=\"196.8\"/>\n    <line x1=\"59.5\" y1=\"234.6\" x2=\"64.0\" y2=\"234.6\"/>\n    <line x1=\"59.5\" y1=\"272.4\" x2=\"64.0\" y2=\"272.4\"/>\n  </g>\n\n  <!-- Bottom x-axis bar + x-ticks -->\n  <g stroke=\"var(--text-muted)\" stroke-width=\"0.9\">\n    <line x1=\"72.9\" y1=\"318.2\" x2=\"344.3\" y2=\"318.2\"/>\n    <line x1=\"72.9\" y1=\"318.2\" x2=\"72.9\" y2=\"322.7\"/>\n    <line x1=\"97.6\" y1=\"318.2\" x2=\"97.6\" y2=\"322.7\"/>\n    <line x1=\"138.7\" y1=\"318.2\" x2=\"138.7\" y2=\"322.7\"/>\n    <line x1=\"180.0\" y1=\"318.2\" x2=\"180.0\" y2=\"322.7\"/>\n    <line x1=\"221.1\" y1=\"318.2\" x2=\"221.1\" y2=\"322.7\"/>\n    <line x1=\"262.4\" y1=\"318.2\" x2=\"262.4\" y2=\"322.7\"/>\n    <line x1=\"303.9\" y1=\"318.2\" x2=\"303.9\" y2=\"322.7\"/>\n    <line x1=\"344.3\" y1=\"318.2\" x2=\"344.3\" y2=\"322.7\"/>\n  </g>\n\n  <!-- Region labels inside triangle -->\n  <g text-anchor=\"middle\" font-size=\"11.5\" fill=\"var(--text)\" font-family=\"var(--font-sans)\">\n    <text x=\"205.8\" y=\"128.0\">Ionic</text>\n    <text x=\"242\" y=\"213\">Polar</text>\n    <text x=\"242\" y=\"227\">covalent</text>\n    <text x=\"262\" y=\"285\">Covalent</text>\n    <text x=\"121.5\" y=\"285\">Metallic</text>\n  </g>\n\n  <!-- Left y-axis tick values -->\n  <g font-size=\"9.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"var(--font-sans)\" text-anchor=\"end\">\n    <text x=\"55.0\" y=\"86.2\">3.0</text>\n    <text x=\"55.0\" y=\"124.4\">2.5</text>\n    <text x=\"55.0\" y=\"162.5\">2.0</text>\n    <text x=\"55.0\" y=\"200.0\">1.5</text>\n    <text x=\"55.0\" y=\"237.8\">1.0</text>\n    <text x=\"55.0\" y=\"275.6\">0.5</text>\n    <text x=\"55.0\" y=\"312.7\">0</text>\n  </g>\n\n  <!-- Bottom x-axis tick values -->\n  <g font-size=\"9.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"var(--font-sans)\" text-anchor=\"middle\">\n    <text x=\"72.9\" y=\"334.7\">0.79</text>\n    <text x=\"97.6\" y=\"334.7\">1.0</text>\n    <text x=\"138.7\" y=\"334.7\">1.5</text>\n    <text x=\"180.0\" y=\"334.7\">2.0</text>\n    <text x=\"221.1\" y=\"334.7\">2.5</text>\n    <text x=\"262.4\" y=\"334.7\">3.0</text>\n    <text x=\"303.9\" y=\"334.7\">3.5</text>\n    <text x=\"344.3\" y=\"334.7\">4.0</text>\n  </g>\n\n  <!-- Right percentage scale values -->\n  <g font-size=\"9.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"var(--font-sans)\" text-anchor=\"middle\">\n    <text x=\"378\" y=\"71.2\">8</text>\n    <text x=\"378\" y=\"137.2\">25</text>\n    <text x=\"378\" y=\"192.6\">50</text>\n    <text x=\"378\" y=\"234.8\">75</text>\n    <text x=\"378\" y=\"312.7\">100</text>\n  </g>\n  <g font-size=\"9.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-sans)\" text-anchor=\"middle\">\n    <text x=\"428\" y=\"71.2\">92</text>\n    <text x=\"428\" y=\"137.2\">75</text>\n    <text x=\"428\" y=\"192.6\">50</text>\n    <text x=\"428\" y=\"234.8\">25</text>\n    <text x=\"428\" y=\"312.7\">0</text>\n  </g>\n\n  <!-- Bottom-right x-axis title with stacked fraction -->\n  <text x=\"322\" y=\"356\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"var(--font-sans)\">Average electronegativity:</text>\n  <g fill=\"var(--text)\" font-family=\"var(--font-serif)\">\n    <text x=\"296\" y=\"381\" text-anchor=\"end\" font-size=\"12\">Σ<tspan font-style=\"italic\">χ</tspan> =</text>\n    <text x=\"304\" y=\"373\" font-size=\"11.5\">(<tspan font-style=\"italic\">χ</tspan></text>\n    <text x=\"315\" y=\"376\" font-size=\"8\" font-style=\"italic\">a</text>\n    <text x=\"322\" y=\"373\" font-size=\"11.5\">+ <tspan font-style=\"italic\">χ</tspan></text>\n    <text x=\"339.5\" y=\"376\" font-size=\"8\" font-style=\"italic\">b</text>\n    <text x=\"345\" y=\"373\" font-size=\"11.5\">)</text>\n  </g>\n  <line x1=\"302\" y1=\"378\" x2=\"351\" y2=\"378\" stroke=\"var(--text)\" stroke-width=\"0.9\"/>\n  <text x=\"326.5\" y=\"391\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"var(--font-sans)\">2</text>\n</svg>",
        "items": [
          {
            "id": "chem-17-1",
            "label": "Axes of bonding triangle",
            "formula": "Average $\\chi = \\frac{\\chi_a + \\chi_b}{2}$ (0.79–4.0); Difference $\\Delta\\chi = |\\chi_a - \\chi_b|$ (0–3.0)"
          }
        ]
      },
      {
        "id": "chem-s18",
        "title": "18. Acid–base indicators",
        "display": "table",
        "columns": [
          "Indicator",
          "pKa",
          "pH range",
          "Acid",
          "Alkali"
        ],
        "items": [
          {
            "id": "chem-18-1",
            "label": "methyl orange (pKa 3.7)",
            "formula": "pH 3.1–4.4 (red $\\to$ yellow)",
            "cells": [
              "methyl orange",
              "3.7",
              "3.1–4.4",
              "red",
              "yellow"
            ]
          },
          {
            "id": "chem-18-2",
            "label": "bromophenol blue (pKa 4.2)",
            "formula": "pH 3.0–4.6 (yellow $\\to$ blue)",
            "cells": [
              "bromophenol blue",
              "4.2",
              "3.0–4.6",
              "yellow",
              "blue"
            ]
          },
          {
            "id": "chem-18-3",
            "label": "bromocresol green (pKa 4.7)",
            "formula": "pH 4.0–5.6 (yellow $\\to$ blue)",
            "cells": [
              "bromocresol green",
              "4.7",
              "4.0–5.6",
              "yellow",
              "blue"
            ]
          },
          {
            "id": "chem-18-4",
            "label": "methyl red (pKa 5.1)",
            "formula": "pH 4.4–6.2 (red $\\to$ yellow)",
            "cells": [
              "methyl red",
              "5.1",
              "4.4–6.2",
              "red",
              "yellow"
            ]
          },
          {
            "id": "chem-18-5",
            "label": "bromothymol blue (pKa 7.0)",
            "formula": "pH 6.0–7.6 (yellow $\\to$ blue)",
            "cells": [
              "bromothymol blue",
              "7.0",
              "6.0–7.6",
              "yellow",
              "blue"
            ]
          },
          {
            "id": "chem-18-6",
            "label": "phenol red (pKa 7.9)",
            "formula": "pH 6.4–8.0 (yellow $\\to$ red)",
            "cells": [
              "phenol red",
              "7.9",
              "6.4–8.0",
              "yellow",
              "red"
            ]
          },
          {
            "id": "chem-18-7",
            "label": "phenolphthalein (pKa 9.6)",
            "formula": "pH 8.0–10.0 (colourless $\\to$ pink)",
            "cells": [
              "phenolphthalein",
              "9.6",
              "8.0–10.0",
              "colourless",
              "pink"
            ]
          }
        ]
      },
      {
        "id": "chem-s19",
        "title": "19. Standard reduction potentials at 298.15 K",
        "display": "table",
        "columns": [
          "Half-equation",
          "E° / V"
        ],
        "items": [
          {
            "id": "chem-19-1",
            "label": "E° (Li⁺ / Li)",
            "formula": "$\\text{Li}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Li}(\\text{s})$ · $E^\\ominus = −3.04\\text{ V}$",
            "cells": [
              "$\\text{Li}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Li}(\\text{s})$",
              "−3.04"
            ]
          },
          {
            "id": "chem-19-2",
            "label": "E° (K⁺ / K)",
            "formula": "$\\text{K}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{K}(\\text{s})$ · $E^\\ominus = −2.93\\text{ V}$",
            "cells": [
              "$\\text{K}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{K}(\\text{s})$",
              "−2.93"
            ]
          },
          {
            "id": "chem-19-3",
            "label": "E° (Ca²⁺ / Ca)",
            "formula": "$\\text{Ca}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Ca}(\\text{s})$ · $E^\\ominus = −2.87\\text{ V}$",
            "cells": [
              "$\\text{Ca}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Ca}(\\text{s})$",
              "−2.87"
            ]
          },
          {
            "id": "chem-19-4",
            "label": "E° (Na⁺ / Na)",
            "formula": "$\\text{Na}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Na}(\\text{s})$ · $E^\\ominus = −2.71\\text{ V}$",
            "cells": [
              "$\\text{Na}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Na}(\\text{s})$",
              "−2.71"
            ]
          },
          {
            "id": "chem-19-5",
            "label": "E° (Mg²⁺ / Mg)",
            "formula": "$\\text{Mg}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Mg}(\\text{s})$ · $E^\\ominus = −2.37\\text{ V}$",
            "cells": [
              "$\\text{Mg}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Mg}(\\text{s})$",
              "−2.37"
            ]
          },
          {
            "id": "chem-19-6",
            "label": "E° (Al³⁺ / Al)",
            "formula": "$\\text{Al}^{3+}(\\text{aq}) + 3\\text{e}^- \\rightleftharpoons \\text{Al}(\\text{s})$ · $E^\\ominus = −1.66\\text{ V}$",
            "cells": [
              "$\\text{Al}^{3+}(\\text{aq}) + 3\\text{e}^- \\rightleftharpoons \\text{Al}(\\text{s})$",
              "−1.66"
            ]
          },
          {
            "id": "chem-19-7",
            "label": "E° (Mn²⁺ / Mn)",
            "formula": "$\\text{Mn}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Mn}(\\text{s})$ · $E^\\ominus = −1.18\\text{ V}$",
            "cells": [
              "$\\text{Mn}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Mn}(\\text{s})$",
              "−1.18"
            ]
          },
          {
            "id": "chem-19-8",
            "label": "E° (H₂O / H₂, OH⁻)",
            "formula": "$\\text{H}_2\\text{O}(\\text{l}) + \\text{e}^- \\rightleftharpoons \\frac{1}{2}\\text{H}_2(\\text{g}) + \\text{OH}^-(\\text{aq})$ · $E^\\ominus = −0.83\\text{ V}$",
            "cells": [
              "$\\text{H}_2\\text{O}(\\text{l}) + \\text{e}^- \\rightleftharpoons \\frac{1}{2}\\text{H}_2(\\text{g}) + \\text{OH}^-(\\text{aq})$",
              "−0.83"
            ]
          },
          {
            "id": "chem-19-9",
            "label": "E° (Zn²⁺ / Zn)",
            "formula": "$\\text{Zn}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Zn}(\\text{s})$ · $E^\\ominus = −0.76\\text{ V}$",
            "cells": [
              "$\\text{Zn}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Zn}(\\text{s})$",
              "−0.76"
            ]
          },
          {
            "id": "chem-19-10",
            "label": "E° (Fe²⁺ / Fe)",
            "formula": "$\\text{Fe}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Fe}(\\text{s})$ · $E^\\ominus = −0.45\\text{ V}$",
            "cells": [
              "$\\text{Fe}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Fe}(\\text{s})$",
              "−0.45"
            ]
          },
          {
            "id": "chem-19-11",
            "label": "E° (Ni²⁺ / Ni)",
            "formula": "$\\text{Ni}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Ni}(\\text{s})$ · $E^\\ominus = −0.26\\text{ V}$",
            "cells": [
              "$\\text{Ni}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Ni}(\\text{s})$",
              "−0.26"
            ]
          },
          {
            "id": "chem-19-12",
            "label": "E° (Sn²⁺ / Sn)",
            "formula": "$\\text{Sn}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Sn}(\\text{s})$ · $E^\\ominus = −0.14\\text{ V}$",
            "cells": [
              "$\\text{Sn}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Sn}(\\text{s})$",
              "−0.14"
            ]
          },
          {
            "id": "chem-19-13",
            "label": "E° (Pb²⁺ / Pb)",
            "formula": "$\\text{Pb}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Pb}(\\text{s})$ · $E^\\ominus = −0.13\\text{ V}$",
            "cells": [
              "$\\text{Pb}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Pb}(\\text{s})$",
              "−0.13"
            ]
          },
          {
            "id": "chem-19-14",
            "label": "E° (H⁺ / H₂)",
            "formula": "$\\text{H}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\frac{1}{2}\\text{H}_2(\\text{g})$ · $E^\\ominus = 0.00\\text{ V}$",
            "cells": [
              "$\\text{H}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\frac{1}{2}\\text{H}_2(\\text{g})$",
              "0.00"
            ]
          },
          {
            "id": "chem-19-15",
            "label": "E° (Cu²⁺ / Cu⁺)",
            "formula": "$\\text{Cu}^{2+}(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Cu}^+(\\text{aq})$ · $E^\\ominus = +0.15\\text{ V}$",
            "cells": [
              "$\\text{Cu}^{2+}(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Cu}^+(\\text{aq})$",
              "+0.15"
            ]
          },
          {
            "id": "chem-19-16",
            "label": "E° (SO₄²⁻ / H₂SO₃)",
            "formula": "$\\text{SO}_4^{2-}(\\text{aq}) + 4\\text{H}^+(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{H}_2\\text{SO}_3(\\text{aq}) + \\text{H}_2\\text{O}(\\text{l})$ · $E^\\ominus = +0.17\\text{ V}$",
            "cells": [
              "$\\text{SO}_4^{2-}(\\text{aq}) + 4\\text{H}^+(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{H}_2\\text{SO}_3(\\text{aq}) + \\text{H}_2\\text{O}(\\text{l})$",
              "+0.17"
            ]
          },
          {
            "id": "chem-19-17",
            "label": "E° (Cu²⁺ / Cu)",
            "formula": "$\\text{Cu}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Cu}(\\text{s})$ · $E^\\ominus = +0.34\\text{ V}$",
            "cells": [
              "$\\text{Cu}^{2+}(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{Cu}(\\text{s})$",
              "+0.34"
            ]
          },
          {
            "id": "chem-19-18",
            "label": "E° (O₂ / OH⁻)",
            "formula": "$\\frac{1}{2}\\text{O}_2(\\text{g}) + \\text{H}_2\\text{O}(\\text{l}) + 2\\text{e}^- \\rightleftharpoons 2\\text{OH}^-(\\text{aq})$ · $E^\\ominus = +0.40\\text{ V}$",
            "cells": [
              "$\\frac{1}{2}\\text{O}_2(\\text{g}) + \\text{H}_2\\text{O}(\\text{l}) + 2\\text{e}^- \\rightleftharpoons 2\\text{OH}^-(\\text{aq})$",
              "+0.40"
            ]
          },
          {
            "id": "chem-19-19",
            "label": "E° (Cu⁺ / Cu)",
            "formula": "$\\text{Cu}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Cu}(\\text{s})$ · $E^\\ominus = +0.52\\text{ V}$",
            "cells": [
              "$\\text{Cu}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Cu}(\\text{s})$",
              "+0.52"
            ]
          },
          {
            "id": "chem-19-20",
            "label": "E° (I₂ / I⁻)",
            "formula": "$\\frac{1}{2}\\text{I}_2(\\text{s}) + \\text{e}^- \\rightleftharpoons \\text{I}^-(\\text{aq})$ · $E^\\ominus = +0.54\\text{ V}$",
            "cells": [
              "$\\frac{1}{2}\\text{I}_2(\\text{s}) + \\text{e}^- \\rightleftharpoons \\text{I}^-(\\text{aq})$",
              "+0.54"
            ]
          },
          {
            "id": "chem-19-21",
            "label": "E° (Fe³⁺ / Fe²⁺)",
            "formula": "$\\text{Fe}^{3+}(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Fe}^{2+}(\\text{aq})$ · $E^\\ominus = +0.77\\text{ V}$",
            "cells": [
              "$\\text{Fe}^{3+}(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Fe}^{2+}(\\text{aq})$",
              "+0.77"
            ]
          },
          {
            "id": "chem-19-22",
            "label": "E° (Ag⁺ / Ag)",
            "formula": "$\\text{Ag}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Ag}(\\text{s})$ · $E^\\ominus = +0.80\\text{ V}$",
            "cells": [
              "$\\text{Ag}^+(\\text{aq}) + \\text{e}^- \\rightleftharpoons \\text{Ag}(\\text{s})$",
              "+0.80"
            ]
          },
          {
            "id": "chem-19-23",
            "label": "E° (Br₂ / Br⁻)",
            "formula": "$\\frac{1}{2}\\text{Br}_2(\\text{l}) + \\text{e}^- \\rightleftharpoons \\text{Br}^-(\\text{aq})$ · $E^\\ominus = +1.09\\text{ V}$",
            "cells": [
              "$\\frac{1}{2}\\text{Br}_2(\\text{l}) + \\text{e}^- \\rightleftharpoons \\text{Br}^-(\\text{aq})$",
              "+1.09"
            ]
          },
          {
            "id": "chem-19-24",
            "label": "E° (O₂, H⁺ / H₂O)",
            "formula": "$\\frac{1}{2}\\text{O}_2(\\text{g}) + 2\\text{H}^+(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{H}_2\\text{O}(\\text{l})$ · $E^\\ominus = +1.23\\text{ V}$",
            "cells": [
              "$\\frac{1}{2}\\text{O}_2(\\text{g}) + 2\\text{H}^+(\\text{aq}) + 2\\text{e}^- \\rightleftharpoons \\text{H}_2\\text{O}(\\text{l})$",
              "+1.23"
            ]
          },
          {
            "id": "chem-19-25",
            "label": "E° (Cr₂O₇²⁻ / Cr³⁺)",
            "formula": "$\\text{Cr}_2\\text{O}_7^{2-}(\\text{aq}) + 14\\text{H}^+(\\text{aq}) + 6\\text{e}^- \\rightleftharpoons 2\\text{Cr}^{3+}(\\text{aq}) + 7\\text{H}_2\\text{O}(\\text{l})$ · $E^\\ominus = +1.36\\text{ V}$",
            "cells": [
              "$\\text{Cr}_2\\text{O}_7^{2-}(\\text{aq}) + 14\\text{H}^+(\\text{aq}) + 6\\text{e}^- \\rightleftharpoons 2\\text{Cr}^{3+}(\\text{aq}) + 7\\text{H}_2\\text{O}(\\text{l})$",
              "+1.36"
            ]
          },
          {
            "id": "chem-19-26",
            "label": "E° (Cl₂ / Cl⁻)",
            "formula": "$\\frac{1}{2}\\text{Cl}_2(\\text{g}) + \\text{e}^- \\rightleftharpoons \\text{Cl}^-(\\text{aq})$ · $E^\\ominus = +1.36\\text{ V}$",
            "cells": [
              "$\\frac{1}{2}\\text{Cl}_2(\\text{g}) + \\text{e}^- \\rightleftharpoons \\text{Cl}^-(\\text{aq})$",
              "+1.36"
            ]
          },
          {
            "id": "chem-19-27",
            "label": "E° (MnO₄⁻ / Mn²⁺)",
            "formula": "$\\text{MnO}_4^-(\\text{aq}) + 8\\text{H}^+(\\text{aq}) + 5\\text{e}^- \\rightleftharpoons \\text{Mn}^{2+}(\\text{aq}) + 4\\text{H}_2\\text{O}(\\text{l})$ · $E^\\ominus = +1.51\\text{ V}$",
            "cells": [
              "$\\text{MnO}_4^-(\\text{aq}) + 8\\text{H}^+(\\text{aq}) + 5\\text{e}^- \\rightleftharpoons \\text{Mn}^{2+}(\\text{aq}) + 4\\text{H}_2\\text{O}(\\text{l})$",
              "+1.51"
            ]
          },
          {
            "id": "chem-19-28",
            "label": "E° (F₂ / F⁻)",
            "formula": "$\\frac{1}{2}\\text{F}_2(\\text{g}) + \\text{e}^- \\rightleftharpoons \\text{F}^-(\\text{aq})$ · $E^\\ominus = +2.87\\text{ V}$",
            "cells": [
              "$\\frac{1}{2}\\text{F}_2(\\text{g}) + \\text{e}^- \\rightleftharpoons \\text{F}^-(\\text{aq})$",
              "+2.87"
            ]
          }
        ]
      },
      {
        "id": "chem-s20",
        "title": "20. Infrared data",
        "display": "table",
        "columns": [
          "Bond",
          "Organic molecules",
          "Wavenumber / cm⁻¹",
          "Intensity"
        ],
        "items": [
          {
            "id": "chem-20-1",
            "label": "IR C–I (iodoalkanes)",
            "formula": "$490–620\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C–I",
              "iodoalkanes",
              "490–620",
              "strong"
            ]
          },
          {
            "id": "chem-20-2",
            "label": "IR C–Br (bromoalkanes)",
            "formula": "$500–600\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C–Br",
              "bromoalkanes",
              "500–600",
              "strong"
            ]
          },
          {
            "id": "chem-20-3",
            "label": "IR C–Cl (chloroalkanes)",
            "formula": "$600–800\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C–Cl",
              "chloroalkanes",
              "600–800",
              "strong"
            ]
          },
          {
            "id": "chem-20-4",
            "label": "IR C–F (fluoroalkanes)",
            "formula": "$1000–1400\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C–F",
              "fluoroalkanes",
              "1000–1400",
              "strong"
            ]
          },
          {
            "id": "chem-20-5",
            "label": "IR C–O (alcohols, esters, ethers)",
            "formula": "$1050–1410\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C–O",
              "alcohols, esters, ethers",
              "1050–1410",
              "strong"
            ]
          },
          {
            "id": "chem-20-6",
            "label": "IR C=C (alkenes)",
            "formula": "$1620–1680\\text{ cm}^{-1}$ (medium-weak; multiple bands)",
            "cells": [
              "C=C",
              "alkenes",
              "1620–1680",
              "medium-weak; multiple bands"
            ]
          },
          {
            "id": "chem-20-7",
            "label": "IR C=O (aldehydes, ketones, carboxylic acids and esters)",
            "formula": "$1700–1750\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C=O",
              "aldehydes, ketones, carboxylic acids and esters",
              "1700–1750",
              "strong"
            ]
          },
          {
            "id": "chem-20-8",
            "label": "IR C≡C (alkynes)",
            "formula": "$2100–2260\\text{ cm}^{-1}$ (variable)",
            "cells": [
              "C≡C",
              "alkynes",
              "2100–2260",
              "variable"
            ]
          },
          {
            "id": "chem-20-9",
            "label": "IR O–H (carboxylic acids (with hydrogen bonding))",
            "formula": "$2500–3000\\text{ cm}^{-1}$ (strong, very broad)",
            "cells": [
              "O–H",
              "carboxylic acids (with hydrogen bonding)",
              "2500–3000",
              "strong, very broad"
            ]
          },
          {
            "id": "chem-20-10",
            "label": "IR C–H (alkanes, alkenes, arenes)",
            "formula": "$2850–3090\\text{ cm}^{-1}$ (strong)",
            "cells": [
              "C–H",
              "alkanes, alkenes, arenes",
              "2850–3090",
              "strong"
            ]
          },
          {
            "id": "chem-20-11",
            "label": "IR O–H (alcohols and phenols (with hydrogen bonding))",
            "formula": "$3200–3600\\text{ cm}^{-1}$ (strong, broad)",
            "cells": [
              "O–H",
              "alcohols and phenols (with hydrogen bonding)",
              "3200–3600",
              "strong, broad"
            ]
          },
          {
            "id": "chem-20-12",
            "label": "IR N–H (primary amines)",
            "formula": "$3300–3500\\text{ cm}^{-1}$ (medium; two bands)",
            "cells": [
              "N–H",
              "primary amines",
              "3300–3500",
              "medium; two bands"
            ]
          }
        ]
      },
      {
        "id": "chem-s21",
        "title": "21. ¹H NMR data",
        "note": "Typical proton chemical shift values ($\\delta$) relative to TMS. R = alkyl, Hal = F, Cl, Br or I.",
        "display": "table",
        "columns": [
          "Type of proton",
          "Chemical shift / ppm"
        ],
        "items": [
          {
            "id": "chem-21-1",
            "label": "¹H NMR –CH₃",
            "formula": "–CH₃: $0.9–1.0\\text{ ppm}$",
            "cells": [
              "–CH₃",
              "0.9–1.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Methyl proton -CH3\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"34\" y1=\"21\" x2=\"52\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"55\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₃</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-2",
            "label": "¹H NMR –CH₂–R",
            "formula": "–CH₂–R: $1.3–1.4\\text{ ppm}$",
            "cells": [
              "–CH₂–R",
              "1.3–1.4"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Methylene proton -CH2-R\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"22\" y1=\"21\" x2=\"38\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"41\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan></text><line x1=\"65\" y1=\"21\" x2=\"81\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"84\" y=\"25\">R</text></g></svg>"
          },
          {
            "id": "chem-21-3",
            "label": "¹H NMR –CHR₂",
            "formula": "–CHR₂: $1.5\\text{ ppm}$",
            "cells": [
              "–CHR₂",
              "1.5"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Methine proton -CHR2\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"28\" y1=\"21\" x2=\"44\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"47\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan>R₂</text></g></svg>"
          },
          {
            "id": "chem-21-4",
            "label": "¹H NMR RO–C(=O)–CH₂–",
            "formula": "RO–C(=O)–CH₂–: $2.0–2.5\\text{ ppm}$",
            "cells": [
              "RO–C(=O)–CH₂–",
              "2.0–2.5"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 144 52\" width=\"144\" height=\"52\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ester alpha-methylene RO-C(=O)-CH2-\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"46\" y1=\"25\" x2=\"46\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"42\" y1=\"36\" x2=\"29\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"54\" y1=\"36\" x2=\"67\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"48\" y=\"13\" text-anchor=\"middle\">O</text><text x=\"48\" y=\"36\" text-anchor=\"middle\">C</text><text x=\"27\" y=\"47\" text-anchor=\"end\">RO</text><text x=\"69\" y=\"47\" text-anchor=\"start\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan>—</text></g></svg>"
          },
          {
            "id": "chem-21-5",
            "label": "¹H NMR R–C(=O)–CH₂–",
            "formula": "R–C(=O)–CH₂–: $2.2–2.7\\text{ ppm}$",
            "cells": [
              "R–C(=O)–CH₂–",
              "2.2–2.7"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 144 52\" width=\"144\" height=\"52\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ketone alpha-methylene R-C(=O)-CH2-\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"46\" y1=\"25\" x2=\"46\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"42\" y1=\"36\" x2=\"29\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"54\" y1=\"36\" x2=\"67\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"48\" y=\"13\" text-anchor=\"middle\">O</text><text x=\"48\" y=\"36\" text-anchor=\"middle\">C</text><text x=\"27\" y=\"47\" text-anchor=\"end\">R</text><text x=\"69\" y=\"47\" text-anchor=\"start\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan>—</text></g></svg>"
          },
          {
            "id": "chem-21-6",
            "label": "¹H NMR C₆H₅–CH₃ (benzene–CH₃)",
            "formula": "C₆H₅–CH₃ (benzene–CH₃): $2.5–3.5\\text{ ppm}$",
            "cells": [
              "C₆H₅–CH₃ (benzene–CH₃)",
              "2.5–3.5"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 42\" width=\"132\" height=\"42\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Benzylic methyl C6H5-CH3\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"16\" y1=\"21\" x2=\"32\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><polygon points=\"56.0,21.0 50.0,31.4 38.0,31.4 32.0,21.0 38.0,10.6 50.0,10.6\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.35\" stroke-linejoin=\"round\"/><circle cx=\"44.0\" cy=\"21.0\" r=\"6.7\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"21\" x2=\"72\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"75\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₃</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-7",
            "label": "¹H NMR –C≡C–H",
            "formula": "–C≡C–H: $1.8–3.1\\text{ ppm}$",
            "cells": [
              "–C≡C–H",
              "1.8–3.1"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Alkyne proton -C≡C-H\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"18\" y1=\"21\" x2=\"32\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"35\" y=\"25\">C</text><line x1=\"46\" y1=\"17.5\" x2=\"62\" y2=\"17.5\" stroke=\"var(--text)\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"21\" x2=\"62\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"24.5\" x2=\"62\" y2=\"24.5\" stroke=\"var(--text)\" stroke-width=\"1.2\"/><text x=\"65\" y=\"25\">C</text><line x1=\"76\" y1=\"21\" x2=\"90\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"93\" y=\"25\"><tspan class=\"nmr-h\">H</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-8",
            "label": "¹H NMR –CH₂–Hal",
            "formula": "–CH₂–Hal: $3.5–4.4\\text{ ppm}$",
            "cells": [
              "–CH₂–Hal",
              "3.5–4.4"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Halogenoalkane proton -CH2-Hal\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"16\" y1=\"21\" x2=\"31\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"34\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan></text><line x1=\"58\" y1=\"21\" x2=\"73\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"76\" y=\"25\">Hal</text></g></svg>"
          },
          {
            "id": "chem-21-9",
            "label": "¹H NMR R–O–CH₂–",
            "formula": "R–O–CH₂–: $3.3–3.7\\text{ ppm}$",
            "cells": [
              "R–O–CH₂–",
              "3.3–3.7"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ether/alcohol alpha-methylene R-O-CH2-\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><text x=\"14\" y=\"25\">R</text><line x1=\"25\" y1=\"21\" x2=\"37\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"40\" y=\"25\">O</text><line x1=\"52\" y1=\"21\" x2=\"64\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"67\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan></text><line x1=\"91\" y1=\"21\" x2=\"105\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/></g></svg>"
          },
          {
            "id": "chem-21-10",
            "label": "¹H NMR R–C(=O)–O–CH₂–",
            "formula": "R–C(=O)–O–CH₂–: $3.7–4.8\\text{ ppm}$",
            "cells": [
              "R–C(=O)–O–CH₂–",
              "3.7–4.8"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 146 50\" width=\"146\" height=\"50\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ester alkoxy alpha-methylene R-C(=O)-O-CH2-\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"46\" y1=\"25\" x2=\"46\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"42\" y1=\"36\" x2=\"29\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"54\" y1=\"36\" x2=\"67\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"48\" y=\"13\" text-anchor=\"middle\">O</text><text x=\"48\" y=\"36\" text-anchor=\"middle\">C</text><text x=\"27\" y=\"47\" text-anchor=\"end\">R</text><text x=\"69\" y=\"47\" text-anchor=\"start\">O—C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan>—</text></g></svg>"
          },
          {
            "id": "chem-21-11",
            "label": "¹H NMR R–C(=O)–O–H (carboxylic acid)",
            "formula": "R–C(=O)–O–H (carboxylic acid): $9.0–13.0\\text{ ppm}$",
            "cells": [
              "R–C(=O)–O–H (carboxylic acid)",
              "9.0–13.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 144 52\" width=\"144\" height=\"52\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Carboxylic acid proton R-C(=O)-O-H\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"46\" y1=\"25\" x2=\"46\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"42\" y1=\"36\" x2=\"29\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"54\" y1=\"36\" x2=\"67\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"48\" y=\"13\" text-anchor=\"middle\">O</text><text x=\"48\" y=\"36\" text-anchor=\"middle\">C</text><text x=\"27\" y=\"47\" text-anchor=\"end\">R</text><text x=\"69\" y=\"47\" text-anchor=\"start\">O—<tspan class=\"nmr-h\">H</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-12",
            "label": "¹H NMR R–O–H (alcohol)",
            "formula": "R–O–H (alcohol): $1.0–6.0\\text{ ppm}$",
            "cells": [
              "R–O–H (alcohol)",
              "1.0–6.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Alcohol hydroxyl proton R-O-H\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><text x=\"26\" y=\"25\">R</text><line x1=\"37\" y1=\"21\" x2=\"51\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"54\" y=\"25\">O</text><line x1=\"66\" y1=\"21\" x2=\"80\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"83\" y=\"25\"><tspan class=\"nmr-h\">H</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-13",
            "label": "¹H NMR –CH=CH₂",
            "formula": "–CH=CH₂: $4.5–6.0\\text{ ppm}$",
            "cells": [
              "–CH=CH₂",
              "4.5–6.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 38\" width=\"132\" height=\"38\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Alkene vinyl protons -CH=CH2\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"16\" y1=\"21\" x2=\"30\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"33\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan></text><line x1=\"53\" y1=\"19\" x2=\"67\" y2=\"19\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"53\" y1=\"23\" x2=\"67\" y2=\"23\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"70\" y=\"25\">C<tspan class=\"nmr-h\">H</tspan><tspan class=\"nmr-h\">₂</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-14",
            "label": "¹H NMR C₆H₅–OH (phenol)",
            "formula": "C₆H₅–OH (phenol): $4.0–12.0\\text{ ppm}$",
            "cells": [
              "C₆H₅–OH (phenol)",
              "4.0–12.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 42\" width=\"132\" height=\"42\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Phenol hydroxyl proton C6H5-OH\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"16\" y1=\"21\" x2=\"32\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><polygon points=\"56.0,21.0 50.0,31.4 38.0,31.4 32.0,21.0 38.0,10.6 50.0,10.6\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.35\" stroke-linejoin=\"round\"/><circle cx=\"44.0\" cy=\"21.0\" r=\"6.7\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"21\" x2=\"72\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"75\" y=\"25\">O<tspan class=\"nmr-h\">H</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-15",
            "label": "¹H NMR C₆H₅–H (aromatic H)",
            "formula": "C₆H₅–H (aromatic H): $6.9–9.0\\text{ ppm}$",
            "cells": [
              "C₆H₅–H (aromatic H)",
              "6.9–9.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 132 42\" width=\"132\" height=\"42\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Aromatic ring proton C6H5-H\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"16\" y1=\"21\" x2=\"32\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><polygon points=\"56.0,21.0 50.0,31.4 38.0,31.4 32.0,21.0 38.0,10.6 50.0,10.6\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.35\" stroke-linejoin=\"round\"/><circle cx=\"44.0\" cy=\"21.0\" r=\"6.7\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"21\" x2=\"72\" y2=\"21\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"75\" y=\"25\"><tspan class=\"nmr-h\">H</tspan></text></g></svg>"
          },
          {
            "id": "chem-21-16",
            "label": "¹H NMR R–C(=O)–H (aldehyde)",
            "formula": "R–C(=O)–H (aldehyde): $9.4–10.0\\text{ ppm}$",
            "cells": [
              "R–C(=O)–H (aldehyde)",
              "9.4–10.0"
            ],
            "svg": "<svg class=\"booklet-nmr-svg\" viewBox=\"0 0 144 52\" width=\"144\" height=\"52\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Aldehyde proton R-C(=O)-H\"><g font-family=\"var(--font-sans, -apple-system, sans-serif)\" font-size=\"11.5\" fill=\"var(--text)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"46\" y1=\"25\" x2=\"46\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"16\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"42\" y1=\"36\" x2=\"29\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><line x1=\"54\" y1=\"36\" x2=\"67\" y2=\"43\" stroke=\"var(--text)\" stroke-width=\"1.35\"/><text x=\"48\" y=\"13\" text-anchor=\"middle\">O</text><text x=\"48\" y=\"36\" text-anchor=\"middle\">C</text><text x=\"27\" y=\"47\" text-anchor=\"end\">R</text><text x=\"69\" y=\"47\" text-anchor=\"start\"><tspan class=\"nmr-h\">H</tspan></text></g></svg>"
          }
        ]
      },
      {
        "id": "chem-s22",
        "title": "22. Mass spectral fragments lost",
        "display": "table",
        "columns": [
          "Mass lost (Mr)",
          "Possible neutral fragment lost"
        ],
        "items": [
          {
            "id": "chem-22-1",
            "label": "MS mass lost 15",
            "formula": "$M_r = 15$: •CH₃",
            "cells": [
              "15",
              "•CH₃"
            ]
          },
          {
            "id": "chem-22-2",
            "label": "MS mass lost 17",
            "formula": "$M_r = 17$: •OH",
            "cells": [
              "17",
              "•OH"
            ]
          },
          {
            "id": "chem-22-3",
            "label": "MS mass lost 18",
            "formula": "$M_r = 18$: H₂O",
            "cells": [
              "18",
              "H₂O"
            ]
          },
          {
            "id": "chem-22-4",
            "label": "MS mass lost 28",
            "formula": "$M_r = 28$: CH₂=CH₂, CO",
            "cells": [
              "28",
              "CH₂=CH₂, CO"
            ]
          },
          {
            "id": "chem-22-5",
            "label": "MS mass lost 29",
            "formula": "$M_r = 29$: •CH₂CH₃, •CHO",
            "cells": [
              "29",
              "•CH₂CH₃, •CHO"
            ]
          },
          {
            "id": "chem-22-6",
            "label": "MS mass lost 31",
            "formula": "$M_r = 31$: •OCH₃",
            "cells": [
              "31",
              "•OCH₃"
            ]
          },
          {
            "id": "chem-22-7",
            "label": "MS mass lost 45",
            "formula": "$M_r = 45$: •COOH",
            "cells": [
              "45",
              "•COOH"
            ]
          }
        ]
      },
      {
        "id": "chem-s23",
        "title": "23. Uncertainties",
        "items": [
          {
            "id": "chem-23-1",
            "label": "Addition / subtraction",
            "formula": "If $y = a \\pm b$ then $\\Delta y = \\Delta a + \\Delta b$"
          },
          {
            "id": "chem-23-2",
            "label": "Multiplication / division",
            "formula": "If $y = \\frac{ab}{c}$ then $\\frac{\\Delta y}{y} = \\frac{\\Delta a}{a} + \\frac{\\Delta b}{b} + \\frac{\\Delta c}{c}$"
          },
          {
            "id": "chem-23-3",
            "label": "Powers",
            "formula": "If $y = a^n$ then $\\frac{\\Delta y}{y} = \\left|n\\frac{\\Delta a}{a}\\right|$"
          }
        ]
      }
    ]
  },
  "physics": {
    "title": "IB Physics Data Booklet",
    "subtitle": "First assessment 2025 · Version 1.1",
    "sections": [
      {
        "id": "phys-math",
        "title": "Mathematical equations",
        "items": [
          {
            "id": "phys-m-1",
            "label": "Area of a triangle",
            "formula": "$A = \\frac{1}{2}(bh)$ where $b$ is base, $h$ is height"
          },
          {
            "id": "phys-m-2",
            "label": "Area of a circle",
            "formula": "$A = \\pi r^2$ where $r$ is radius"
          },
          {
            "id": "phys-m-3",
            "label": "Circumference of a circle",
            "formula": "$C = 2\\pi r$"
          },
          {
            "id": "phys-m-4",
            "label": "Volume of a cuboid",
            "formula": "$V = lwh$ where $l$ is length, $w$ is width, $h$ is height"
          },
          {
            "id": "phys-m-5",
            "label": "Volume of a cylinder",
            "formula": "$V = \\pi r^2 h$"
          },
          {
            "id": "phys-m-6",
            "label": "Volume of a prism",
            "formula": "$V = Ah$ where $A$ is area of cross-section"
          },
          {
            "id": "phys-m-7",
            "label": "Volume of a sphere",
            "formula": "$V = \\frac{4}{3}\\pi r^3$"
          },
          {
            "id": "phys-m-8",
            "label": "Curved surface area of a cylinder",
            "formula": "$A = 2\\pi rh$"
          },
          {
            "id": "phys-m-9",
            "label": "Vector components",
            "formula": "$A_H = A\\cos\\theta,\\quad A_V = A\\sin\\theta$"
          },
          {
            "id": "phys-m-10",
            "label": "Trigonometric relationships",
            "formula": "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta},\\quad \\sin^2\\theta + \\cos^2\\theta = 1$"
          }
        ]
      },
      {
        "id": "phys-unc",
        "title": "Uncertainties",
        "items": [
          {
            "id": "phys-unc-1",
            "label": "Addition / subtraction",
            "formula": "If $y = a \\pm b$ then $\\Delta y = \\Delta a + \\Delta b$"
          },
          {
            "id": "phys-unc-2",
            "label": "Multiplication / division",
            "formula": "If $y = \\frac{ab}{c}$ then $\\frac{\\Delta y}{y} = \\frac{\\Delta a}{a} + \\frac{\\Delta b}{b} + \\frac{\\Delta c}{c}$"
          },
          {
            "id": "phys-unc-3",
            "label": "Powers",
            "formula": "If $y = a^n$ then $\\frac{\\Delta y}{y} = \\left|n\\frac{\\Delta a}{a}\\right|$"
          }
        ]
      },
      {
        "id": "phys-const",
        "title": "Fundamental constants",
        "defaultOpen": true,
        "items": [
          {
            "id": "phys-c-1",
            "label": "Acceleration of free fall (Earth's surface)",
            "formula": "$g = 9.8\\text{ m s}^{-2}$"
          },
          {
            "id": "phys-c-2",
            "label": "Gravitational constant",
            "formula": "$G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$"
          },
          {
            "id": "phys-c-3",
            "label": "Avogadro constant",
            "formula": "$N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$"
          },
          {
            "id": "phys-c-4",
            "label": "Gas constant",
            "formula": "$R = 8.31\\text{ J K}^{-1}\\text{ mol}^{-1}$"
          },
          {
            "id": "phys-c-5",
            "label": "Boltzmann constant",
            "formula": "$k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$"
          },
          {
            "id": "phys-c-6",
            "label": "Stefan–Boltzmann constant",
            "formula": "$\\sigma = 5.67 \\times 10^{-8}\\text{ W m}^{-2}\\text{ K}^{-4}$"
          },
          {
            "id": "phys-c-7",
            "label": "Coulomb constant",
            "formula": "$k = 8.99 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$"
          },
          {
            "id": "phys-c-8",
            "label": "Permittivity of free space",
            "formula": "$\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}$"
          },
          {
            "id": "phys-c-9",
            "label": "Permeability of free space",
            "formula": "$\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$"
          },
          {
            "id": "phys-c-10",
            "label": "Speed of light in vacuum",
            "formula": "$c = 3.00 \\times 10^8\\text{ m s}^{-1}$"
          },
          {
            "id": "phys-c-11",
            "label": "Planck constant",
            "formula": "$h = 6.63 \\times 10^{-34}\\text{ J s}$"
          },
          {
            "id": "phys-c-12",
            "label": "Elementary charge",
            "formula": "$e = 1.60 \\times 10^{-19}\\text{ C}$"
          },
          {
            "id": "phys-c-13",
            "label": "Electron rest mass",
            "formula": "$m_e = 9.110 \\times 10^{-31}\\text{ kg} = 0.000549\\text{ u} = 0.511\\text{ MeV }c^{-2}$"
          },
          {
            "id": "phys-c-14",
            "label": "Proton rest mass",
            "formula": "$m_p = 1.673 \\times 10^{-27}\\text{ kg} = 1.007276\\text{ u} = 938\\text{ MeV }c^{-2}$"
          },
          {
            "id": "phys-c-15",
            "label": "Neutron rest mass",
            "formula": "$m_n = 1.675 \\times 10^{-27}\\text{ kg} = 1.008665\\text{ u} = 940\\text{ MeV }c^{-2}$"
          },
          {
            "id": "phys-c-16",
            "label": "(Unified) atomic mass unit",
            "formula": "$u = 1.661 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV }c^{-2}$"
          },
          {
            "id": "phys-c-17",
            "label": "Solar constant",
            "formula": "$S = 1.36 \\times 10^3\\text{ W m}^{-2}$"
          },
          {
            "id": "phys-c-18",
            "label": "Fermi radius",
            "formula": "$R_0 = 1.20 \\times 10^{-15}\\text{ m}$"
          }
        ]
      },
      {
        "id": "phys-si",
        "title": "Metric (SI) multipliers",
        "display": "table",
        "columns": [
          "Prefix",
          "Abbr.",
          "Value"
        ],
        "items": [
          {
            "id": "phys-si-1",
            "label": "SI prefix peta (P)",
            "formula": "peta (P) = $10^{15}$",
            "cells": [
              "peta",
              "P",
              "$10^{15}$"
            ]
          },
          {
            "id": "phys-si-2",
            "label": "SI prefix tera (T)",
            "formula": "tera (T) = $10^{12}$",
            "cells": [
              "tera",
              "T",
              "$10^{12}$"
            ]
          },
          {
            "id": "phys-si-3",
            "label": "SI prefix giga (G)",
            "formula": "giga (G) = $10^9$",
            "cells": [
              "giga",
              "G",
              "$10^9$"
            ]
          },
          {
            "id": "phys-si-4",
            "label": "SI prefix mega (M)",
            "formula": "mega (M) = $10^6$",
            "cells": [
              "mega",
              "M",
              "$10^6$"
            ]
          },
          {
            "id": "phys-si-5",
            "label": "SI prefix kilo (k)",
            "formula": "kilo (k) = $10^3$",
            "cells": [
              "kilo",
              "k",
              "$10^3$"
            ]
          },
          {
            "id": "phys-si-6",
            "label": "SI prefix hecto (h)",
            "formula": "hecto (h) = $10^2$",
            "cells": [
              "hecto",
              "h",
              "$10^2$"
            ]
          },
          {
            "id": "phys-si-7",
            "label": "SI prefix deca (da)",
            "formula": "deca (da) = $10^1$",
            "cells": [
              "deca",
              "da",
              "$10^1$"
            ]
          },
          {
            "id": "phys-si-8",
            "label": "SI prefix deci (d)",
            "formula": "deci (d) = $10^{-1}$",
            "cells": [
              "deci",
              "d",
              "$10^{-1}$"
            ]
          },
          {
            "id": "phys-si-9",
            "label": "SI prefix centi (c)",
            "formula": "centi (c) = $10^{-2}$",
            "cells": [
              "centi",
              "c",
              "$10^{-2}$"
            ]
          },
          {
            "id": "phys-si-10",
            "label": "SI prefix milli (m)",
            "formula": "milli (m) = $10^{-3}$",
            "cells": [
              "milli",
              "m",
              "$10^{-3}$"
            ]
          },
          {
            "id": "phys-si-11",
            "label": "SI prefix micro (μ)",
            "formula": "micro (μ) = $10^{-6}$",
            "cells": [
              "micro",
              "μ",
              "$10^{-6}$"
            ]
          },
          {
            "id": "phys-si-12",
            "label": "SI prefix nano (n)",
            "formula": "nano (n) = $10^{-9}$",
            "cells": [
              "nano",
              "n",
              "$10^{-9}$"
            ]
          },
          {
            "id": "phys-si-13",
            "label": "SI prefix pico (p)",
            "formula": "pico (p) = $10^{-12}$",
            "cells": [
              "pico",
              "p",
              "$10^{-12}$"
            ]
          },
          {
            "id": "phys-si-14",
            "label": "SI prefix femto (f)",
            "formula": "femto (f) = $10^{-15}$",
            "cells": [
              "femto",
              "f",
              "$10^{-15}$"
            ]
          }
        ]
      },
      {
        "id": "phys-conv",
        "title": "Unit conversions",
        "items": [
          {
            "id": "phys-u-1",
            "label": "Radian–degree",
            "formula": "$1\\text{ radian (rad)} \\equiv \\frac{180^\\circ}{\\pi}$"
          },
          {
            "id": "phys-u-2",
            "label": "Temperature (Kelvin)",
            "formula": "$\\text{Temperature (K)} = \\text{temperature }(^\\circ\\text{C}) + 273$"
          },
          {
            "id": "phys-u-3",
            "label": "Light year",
            "formula": "$1\\text{ light year (ly)} = 9.46 \\times 10^{15}\\text{ m}$"
          },
          {
            "id": "phys-u-4",
            "label": "Parsec",
            "formula": "$1\\text{ parsec (pc)} = 3.26\\text{ ly}$"
          },
          {
            "id": "phys-u-5",
            "label": "Astronomical unit",
            "formula": "$1\\text{ astronomical unit (AU)} = 1.50 \\times 10^{11}\\text{ m}$"
          },
          {
            "id": "phys-u-6",
            "label": "Kilowatt-hour",
            "formula": "$1\\text{ kilowatt-hour (kWh)} = 3.60 \\times 10^6\\text{ J}$"
          },
          {
            "id": "phys-u-7",
            "label": "hc product",
            "formula": "$hc = 1.99 \\times 10^{-25}\\text{ J m} = 1.24 \\times 10^{-6}\\text{ eV m}$"
          }
        ]
      },
      {
        "id": "phys-circ",
        "title": "Electrical circuit symbols",
        "svg": "<svg class=\"booklet-svg\" viewBox=\"0 0 390 285\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electrical circuit symbols\">\n  <g stroke=\"var(--text)\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" font-family=\"var(--font-sans)\" font-size=\"8.5\">\n    <!-- Row 1: Cell, Battery, Switch -->\n    <g transform=\"translate(65,24)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-4\" y2=\"0\"/><line x1=\"-4\" y1=\"-12\" x2=\"-4\" y2=\"12\"/>\n      <line x1=\"4\" y1=\"-6\" x2=\"4\" y2=\"6\" stroke-width=\"2.6\"/><line x1=\"4\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Cell</text>\n    </g>\n    <g transform=\"translate(195,24)\">\n      <line x1=\"-36\" y1=\"0\" x2=\"-16\" y2=\"0\"/><line x1=\"-16\" y1=\"-12\" x2=\"-16\" y2=\"12\"/>\n      <line x1=\"-10\" y1=\"-6\" x2=\"-10\" y2=\"6\" stroke-width=\"2.6\"/>\n      <line x1=\"-6\" y1=\"0\" x2=\"6\" y2=\"0\" stroke-dasharray=\"2,2\"/>\n      <line x1=\"10\" y1=\"-12\" x2=\"10\" y2=\"12\"/><line x1=\"16\" y1=\"-6\" x2=\"16\" y2=\"6\" stroke-width=\"2.6\"/>\n      <line x1=\"16\" y1=\"0\" x2=\"36\" y2=\"0\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Battery</text>\n    </g>\n    <g transform=\"translate(325,24)\">\n      <line x1=\"-30\" y1=\"0\" x2=\"-10\" y2=\"0\"/><line x1=\"-10\" y1=\"0\" x2=\"10\" y2=\"-10\"/>\n      <line x1=\"10\" y1=\"0\" x2=\"30\" y2=\"0\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Switch</text>\n    </g>\n    <!-- Row 2: Voltmeter, Ammeter, Resistor -->\n    <g transform=\"translate(65,80)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-11\" y2=\"0\"/><circle cx=\"0\" cy=\"0\" r=\"11\"/><line x1=\"11\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <text x=\"0\" y=\"3.5\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text)\" font-weight=\"700\" font-size=\"10\">V</text>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Voltmeter</text>\n    </g>\n    <g transform=\"translate(195,80)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-11\" y2=\"0\"/><circle cx=\"0\" cy=\"0\" r=\"11\"/><line x1=\"11\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <text x=\"0\" y=\"3.5\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text)\" font-weight=\"700\" font-size=\"10\">A</text>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Ammeter</text>\n    </g>\n    <g transform=\"translate(325,80)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-16\" y2=\"0\"/><rect x=\"-16\" y=\"-6\" width=\"32\" height=\"12\"/><line x1=\"16\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Resistor</text>\n    </g>\n    <!-- Row 3: Variable resistor, LDR, Thermistor -->\n    <g transform=\"translate(65,136)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-16\" y2=\"0\"/><rect x=\"-16\" y=\"-6\" width=\"32\" height=\"12\"/><line x1=\"16\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <line x1=\"-14\" y1=\"12\" x2=\"14\" y2=\"-12\"/><polyline points=\"8,-12 14,-12 13,-6\"/>\n      <text x=\"0\" y=\"26\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Variable resistor</text>\n    </g>\n    <g transform=\"translate(195,136)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-16\" y2=\"0\"/><rect x=\"-16\" y=\"-6\" width=\"32\" height=\"12\"/><line x1=\"16\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <line x1=\"-18\" y1=\"-16\" x2=\"-8\" y2=\"-8\"/><polyline points=\"-13,-8 -8,-8 -9,-13\"/>\n      <line x1=\"-10\" y1=\"-18\" x2=\"0\" y2=\"-10\"/><polyline points=\"-5,-10 0,-10 -1,-15\"/>\n      <text x=\"0\" y=\"26\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">LDR</text>\n    </g>\n    <g transform=\"translate(325,136)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-16\" y2=\"0\"/><rect x=\"-16\" y=\"-6\" width=\"32\" height=\"12\"/><line x1=\"16\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <polyline points=\"-18,10 -10,10 14,-10 20,-10\"/>\n      <text x=\"0\" y=\"26\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Thermistor</text>\n    </g>\n    <!-- Row 4: Potentiometer, Lamp, LED -->\n    <g transform=\"translate(65,194)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-16\" y2=\"0\"/><rect x=\"-16\" y=\"-6\" width=\"32\" height=\"12\"/><line x1=\"16\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <line x1=\"0\" y1=\"-18\" x2=\"0\" y2=\"-7\"/><polyline points=\"-3,-10 0,-7 3,-10\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Potentiometer</text>\n    </g>\n    <g transform=\"translate(195,194)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-11\" y2=\"0\"/><circle cx=\"0\" cy=\"0\" r=\"11\"/><line x1=\"11\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <line x1=\"-7.5\" y1=\"-7.5\" x2=\"7.5\" y2=\"7.5\"/><line x1=\"-7.5\" y1=\"7.5\" x2=\"7.5\" y2=\"-7.5\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Lamp</text>\n    </g>\n    <g transform=\"translate(325,194)\">\n      <line x1=\"-30\" y1=\"0\" x2=\"-8\" y2=\"0\"/><polygon points=\"-8,-8 -8,8 8,0\"/><line x1=\"8\" y1=\"-8\" x2=\"8\" y2=\"8\"/><line x1=\"8\" y1=\"0\" x2=\"30\" y2=\"0\"/>\n      <line x1=\"0\" y1=\"-10\" x2=\"9\" y2=\"-18\"/><polyline points=\"4,-18 9,-18 8,-13\"/>\n      <line x1=\"8\" y1=\"-8\" x2=\"17\" y2=\"-16\"/><polyline points=\"12,-16 17,-16 16,-11\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">LED</text>\n    </g>\n    <!-- Row 5: Heating element, Motor, Earth -->\n    <g transform=\"translate(65,250)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-20\" y2=\"0\"/><rect x=\"-20\" y=\"-6\" width=\"40\" height=\"12\"/>\n      <line x1=\"-10\" y1=\"-6\" x2=\"-10\" y2=\"6\"/><line x1=\"0\" y1=\"-6\" x2=\"0\" y2=\"6\"/><line x1=\"10\" y1=\"-6\" x2=\"10\" y2=\"6\"/>\n      <line x1=\"20\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Heating element</text>\n    </g>\n    <g transform=\"translate(195,250)\">\n      <line x1=\"-32\" y1=\"0\" x2=\"-11\" y2=\"0\"/><circle cx=\"0\" cy=\"0\" r=\"11\"/><line x1=\"11\" y1=\"0\" x2=\"32\" y2=\"0\"/>\n      <text x=\"0\" y=\"3.5\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text)\" font-weight=\"700\" font-size=\"10\">M</text>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Motor</text>\n    </g>\n    <g transform=\"translate(325,250)\">\n      <line x1=\"0\" y1=\"-14\" x2=\"0\" y2=\"0\"/><line x1=\"-12\" y1=\"0\" x2=\"12\" y2=\"0\"/>\n      <line x1=\"-8\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"-4\" y1=\"8\" x2=\"4\" y2=\"8\"/>\n      <text x=\"0\" y=\"24\" text-anchor=\"middle\" stroke=\"none\" fill=\"var(--text-muted)\">Earth (ground)</text>\n    </g>\n  </g>\n</svg>",
        "items": []
      },
      {
        "id": "phys-em",
        "title": "Electromagnetic spectrum",
        "svg": "<svg class=\"booklet-svg\" viewBox=\"0 0 420 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electromagnetic spectrum\">\n  <defs>\n    <marker id=\"em-arrow\" viewBox=\"0 0 10 10\" refX=\"2\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\">\n      <path d=\"M 10 1 L 0 5 L 10 9 z\" fill=\"var(--text-muted)\"/>\n    </marker>\n    <linearGradient id=\"vis-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#7c3aed\"/>\n      <stop offset=\"20%\" stop-color=\"#3b82f6\"/>\n      <stop offset=\"45%\" stop-color=\"#10b981\"/>\n      <stop offset=\"68%\" stop-color=\"#eab308\"/>\n      <stop offset=\"84%\" stop-color=\"#f97316\"/>\n      <stop offset=\"100%\" stop-color=\"#ef4444\"/>\n    </linearGradient>\n  </defs>\n  <line x1=\"88\" y1=\"16\" x2=\"292\" y2=\"16\" stroke=\"var(--text-muted)\" stroke-width=\"1.3\" marker-start=\"url(#em-arrow)\"/>\n  <text x=\"190\" y=\"11\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-sans)\">increasing energy</text>\n  <g font-size=\"7.5\" fill=\"var(--text-subtle)\" font-family=\"var(--font-mono)\" text-anchor=\"middle\">\n    <text x=\"18\" y=\"34\">10⁻¹⁶</text><text x=\"48\" y=\"34\">10⁻¹⁴</text><text x=\"78\" y=\"34\">10⁻¹²</text>\n    <text x=\"108\" y=\"34\">10⁻¹⁰</text><text x=\"138\" y=\"34\">10⁻⁸</text><text x=\"168\" y=\"34\">10⁻⁶</text>\n    <text x=\"198\" y=\"34\">10⁻⁴</text><text x=\"228\" y=\"34\">10⁻²</text><text x=\"258\" y=\"34\">10⁰</text>\n    <text x=\"288\" y=\"34\">10²</text><text x=\"318\" y=\"34\">10⁴</text><text x=\"348\" y=\"34\">10⁶</text>\n    <text x=\"378\" y=\"34\">10⁸</text>\n  </g>\n  <text x=\"398\" y=\"34\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-sans)\">λ / m</text>\n  <rect x=\"18\" y=\"40\" width=\"360\" height=\"28\" fill=\"var(--surface)\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n  <g stroke=\"var(--border-strong)\" stroke-width=\"1\">\n    <line x1=\"93\" y1=\"40\" x2=\"93\" y2=\"68\"/>\n    <line x1=\"138\" y1=\"40\" x2=\"138\" y2=\"68\"/>\n    <line x1=\"158\" y1=\"40\" x2=\"158\" y2=\"68\"/>\n    <line x1=\"163\" y1=\"40\" x2=\"163\" y2=\"68\"/>\n    <line x1=\"213\" y1=\"40\" x2=\"213\" y2=\"68\"/>\n    <line x1=\"258\" y1=\"40\" x2=\"258\" y2=\"68\"/>\n  </g>\n  <rect x=\"158\" y=\"40.5\" width=\"5\" height=\"27\" fill=\"url(#vis-grad)\" opacity=\"0.85\"/>\n  <g font-size=\"8.5\" fill=\"var(--text)\" font-family=\"var(--font-sans)\" text-anchor=\"middle\">\n    <text x=\"55\" y=\"57\">γ-rays</text>\n    <text x=\"115\" y=\"57\">X-rays</text>\n    <text x=\"148\" y=\"57\">UV</text>\n    <text x=\"188\" y=\"57\">IR</text>\n    <text x=\"235\" y=\"57\">microwaves</text>\n    <text x=\"318\" y=\"57\">radio waves</text>\n  </g>\n  <line x1=\"158\" y1=\"68\" x2=\"112\" y2=\"94\" stroke=\"var(--border-strong)\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"163\" y1=\"68\" x2=\"226\" y2=\"94\" stroke=\"var(--border-strong)\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n  <rect x=\"112\" y=\"94\" width=\"114\" height=\"14\" rx=\"2\" fill=\"url(#vis-grad)\" opacity=\"0.22\" stroke=\"var(--border-strong)\" stroke-width=\"1\"/>\n  <text x=\"169\" y=\"104.5\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"4\" fill=\"var(--text)\" font-family=\"var(--font-sans)\">V I B G Y O R</text>\n  <text x=\"112\" y=\"121\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-mono)\">400</text>\n  <text x=\"169\" y=\"125\" text-anchor=\"middle\" font-size=\"8\" fill=\"var(--text-subtle)\" font-family=\"var(--font-sans)\">wavelength / nm</text>\n  <text x=\"226\" y=\"121\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"var(--text-muted)\" font-family=\"var(--font-mono)\">700</text>\n</svg>",
        "items": []
      },
      {
        "id": "phys-a",
        "title": "A. Space, time and motion",
        "defaultOpen": true,
        "items": [
          {
            "id": "phys-a1-1",
            "label": "A.1 Kinematics",
            "formula": "$s = \\frac{u + v}{2}t$"
          },
          {
            "id": "phys-a1-2",
            "label": "A.1 Kinematics",
            "formula": "$v = u + at$"
          },
          {
            "id": "phys-a1-3",
            "label": "A.1 Kinematics",
            "formula": "$s = ut + \\frac{1}{2}at^2$"
          },
          {
            "id": "phys-a1-4",
            "label": "A.1 Kinematics",
            "formula": "$v^2 = u^2 + 2as$"
          },
          {
            "id": "phys-a2-1",
            "label": "A.2 Friction (static & dynamic)",
            "formula": "$F_f \\le \\mu_s F_N,\\quad F_f = \\mu_d F_N$"
          },
          {
            "id": "phys-a2-2",
            "label": "A.2 Hooke's law",
            "formula": "$F_H = -kx$"
          },
          {
            "id": "phys-a2-3",
            "label": "A.2 Stokes' law",
            "formula": "$F_d = 6\\pi\\eta rv$"
          },
          {
            "id": "phys-a2-4",
            "label": "A.2 Buoyancy",
            "formula": "$F_b = \\rho V g$"
          },
          {
            "id": "phys-a2-5",
            "label": "A.2 Weight",
            "formula": "$F_g = mg$"
          },
          {
            "id": "phys-a2-6",
            "label": "A.2 Momentum",
            "formula": "$p = mv$"
          },
          {
            "id": "phys-a2-7",
            "label": "A.2 Impulse",
            "formula": "$J = F\\Delta t$"
          },
          {
            "id": "phys-a2-8",
            "label": "A.2 Newton's second law",
            "formula": "$F = ma = \\frac{\\Delta p}{\\Delta t}$"
          },
          {
            "id": "phys-a2-9",
            "label": "A.2 Centripetal acceleration",
            "formula": "$a = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}$"
          },
          {
            "id": "phys-a2-10",
            "label": "A.2 Circular speed",
            "formula": "$v = \\frac{2\\pi r}{T} = \\omega r$"
          },
          {
            "id": "phys-a3-1",
            "label": "A.3 Work",
            "formula": "$W = Fs\\cos\\theta$"
          },
          {
            "id": "phys-a3-2",
            "label": "A.3 Kinetic energy",
            "formula": "$E_k = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}$"
          },
          {
            "id": "phys-a3-3",
            "label": "A.3 Gravitational potential energy",
            "formula": "$\\Delta E_p = mg\\Delta h$"
          },
          {
            "id": "phys-a3-4",
            "label": "A.3 Elastic potential energy",
            "formula": "$E_H = \\frac{1}{2}k\\Delta x^2$"
          },
          {
            "id": "phys-a3-5",
            "label": "A.3 Power",
            "formula": "$P = \\frac{\\Delta W}{\\Delta t} = Fv$"
          },
          {
            "id": "phys-a3-6",
            "label": "A.3 Efficiency",
            "formula": "$\\eta = \\frac{\\text{useful work out}}{\\text{total work in}} = \\frac{\\text{useful power out}}{\\text{total power in}}$"
          },
          {
            "id": "phys-a4-1",
            "label": "A.4 Torque",
            "note": "HL",
            "formula": "$\\tau = Fr\\sin\\theta$"
          },
          {
            "id": "phys-a4-2",
            "label": "A.4 Rotational kinematics",
            "note": "HL",
            "formula": "$\\Delta\\theta = \\frac{\\omega_f + \\omega_i}{2}t,\\quad \\omega_f = \\omega_i + \\alpha t$"
          },
          {
            "id": "phys-a4-3",
            "label": "A.4 Rotational kinematics",
            "note": "HL",
            "formula": "$\\Delta\\theta = \\omega_i t + \\frac{1}{2}\\alpha t^2,\\quad \\omega_f^2 = \\omega_i^2 + 2\\alpha\\Delta\\theta$"
          },
          {
            "id": "phys-a4-4",
            "label": "A.4 Moment of inertia & torque",
            "note": "HL",
            "formula": "$I = \\sum mr^2,\\quad \\tau = I\\alpha$"
          },
          {
            "id": "phys-a4-5",
            "label": "A.4 Angular momentum & impulse",
            "note": "HL",
            "formula": "$L = I\\omega,\\quad \\Delta L = \\tau\\Delta t,\\quad \\Delta L = \\Delta(I\\omega)$"
          },
          {
            "id": "phys-a4-6",
            "label": "A.4 Rotational kinetic energy",
            "note": "HL",
            "formula": "$E_k = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$"
          },
          {
            "id": "phys-a5-1",
            "label": "A.5 Galilean transformations",
            "note": "HL",
            "formula": "$x' = x - vt,\\quad t' = t,\\quad u' = u - v$"
          },
          {
            "id": "phys-a5-2",
            "label": "A.5 Lorentz transformation (x)",
            "note": "HL",
            "formula": "$x' = \\gamma(x - vt)$ where $\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}$"
          },
          {
            "id": "phys-a5-3",
            "label": "A.5 Lorentz transformation (t)",
            "note": "HL",
            "formula": "$t' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)$"
          },
          {
            "id": "phys-a5-4",
            "label": "A.5 Relativistic velocity addition",
            "note": "HL",
            "formula": "$u' = \\frac{u - v}{1 - \\frac{uv}{c^2}}$"
          },
          {
            "id": "phys-a5-5",
            "label": "A.5 Spacetime interval",
            "note": "HL",
            "formula": "$(\\Delta s)^2 = (c\\Delta t)^2 - \\Delta x^2$"
          },
          {
            "id": "phys-a5-6",
            "label": "A.5 Time dilation & length contraction",
            "note": "HL",
            "formula": "$\\Delta t = \\gamma\\Delta t_0,\\quad L = \\frac{L_0}{\\gamma},\\quad \\tan\\theta = \\frac{v}{c}$"
          }
        ]
      },
      {
        "id": "phys-b",
        "title": "B. The particulate nature of matter",
        "items": [
          {
            "id": "phys-b1-1",
            "label": "B.1 Density",
            "formula": "$\\rho = \\frac{m}{V}$"
          },
          {
            "id": "phys-b1-2",
            "label": "B.1 Average kinetic energy",
            "formula": "$\\bar{E}_k = \\frac{3}{2}k_B T$"
          },
          {
            "id": "phys-b1-3",
            "label": "B.1 Specific heat capacity",
            "formula": "$Q = mc\\Delta T$"
          },
          {
            "id": "phys-b1-4",
            "label": "B.1 Specific latent heat",
            "formula": "$Q = mL$"
          },
          {
            "id": "phys-b1-5",
            "label": "B.1 Thermal conduction",
            "formula": "$\\frac{\\Delta Q}{\\Delta t} = -kA\\frac{\\Delta T}{\\Delta x}$"
          },
          {
            "id": "phys-b1-6",
            "label": "B.1 Stefan–Boltzmann law",
            "formula": "$L = \\sigma A T^4$"
          },
          {
            "id": "phys-b1-7",
            "label": "B.1 Apparent brightness",
            "formula": "$b = \\frac{L}{4\\pi d^2}$"
          },
          {
            "id": "phys-b1-8",
            "label": "B.1 Wien's displacement law",
            "formula": "$\\lambda_{\\text{max}} T = 2.9 \\times 10^{-3}\\text{ m K}$"
          },
          {
            "id": "phys-b2-1",
            "label": "B.2 Emissivity",
            "formula": "$\\text{emissivity} = \\frac{\\text{power radiated per unit area}}{\\sigma T^4}$"
          },
          {
            "id": "phys-b2-2",
            "label": "B.2 Albedo",
            "formula": "$\\text{albedo} = \\frac{\\text{total scattered power}}{\\text{total incident power}}$"
          },
          {
            "id": "phys-b3-1",
            "label": "B.3 Pressure & amount of substance",
            "formula": "$P = \\frac{F}{A},\\quad n = \\frac{N}{N_A}$"
          },
          {
            "id": "phys-b3-2",
            "label": "B.3 Gas laws",
            "formula": "$\\frac{PV}{T} = \\text{constant},\\quad PV = nRT = Nk_B T$"
          },
          {
            "id": "phys-b3-3",
            "label": "B.3 Kinetic theory pressure",
            "formula": "$P = \\frac{1}{3}\\rho v^2$"
          },
          {
            "id": "phys-b3-4",
            "label": "B.3 Internal energy of ideal gas",
            "formula": "$U = \\frac{3}{2}nRT = \\frac{3}{2}Nk_B T$"
          },
          {
            "id": "phys-b5-1",
            "label": "B.5 Current, pd & resistance",
            "formula": "$I = \\frac{\\Delta q}{\\Delta t},\\quad V = \\frac{W}{q},\\quad R = \\frac{V}{I}$"
          },
          {
            "id": "phys-b5-2",
            "label": "B.5 Resistivity",
            "formula": "$\\rho = \\frac{RA}{L}$"
          },
          {
            "id": "phys-b5-3",
            "label": "B.5 Electrical power",
            "formula": "$P = IV = I^2 R = \\frac{V^2}{R}$"
          },
          {
            "id": "phys-b5-4",
            "label": "B.5 Series circuits",
            "formula": "$I = I_1 = I_2 = \\dots,\\quad V = V_1 + V_2 + \\dots,\\quad R_s = R_1 + R_2 + \\dots$"
          },
          {
            "id": "phys-b5-5",
            "label": "B.5 Parallel circuits",
            "formula": "$I = I_1 + I_2 + \\dots,\\quad V = V_1 = V_2 = \\dots,\\quad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$"
          },
          {
            "id": "phys-b5-6",
            "label": "B.5 EMF & internal resistance",
            "formula": "$\\varepsilon = I(R + r)$"
          },
          {
            "id": "phys-b4-1",
            "label": "B.4 First law & work done",
            "note": "HL",
            "formula": "$Q = \\Delta U + W,\\quad W = P\\Delta V$"
          },
          {
            "id": "phys-b4-2",
            "label": "B.4 Change in internal energy",
            "note": "HL",
            "formula": "$\\Delta U = \\frac{3}{2}nR\\Delta T = \\frac{3}{2}Nk_B\\Delta T$"
          },
          {
            "id": "phys-b4-3",
            "label": "B.4 Entropy",
            "note": "HL",
            "formula": "$\\Delta S = \\frac{\\Delta Q}{T},\\quad S = k_B\\ln\\Omega$"
          },
          {
            "id": "phys-b4-4",
            "label": "B.4 Adiabatic process",
            "note": "HL",
            "formula": "$PV^{\\frac{5}{3}} = \\text{constant}$"
          },
          {
            "id": "phys-b4-5",
            "label": "B.4 Thermodynamic & Carnot efficiency",
            "note": "HL",
            "formula": "$\\eta = \\frac{\\text{useful work}}{\\text{input energy}},\\quad \\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h}$"
          }
        ]
      },
      {
        "id": "phys-c",
        "title": "C. Wave behaviour",
        "items": [
          {
            "id": "phys-c1-1",
            "label": "C.1 Simple harmonic motion",
            "formula": "$a = -\\omega^2 x,\\quad T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}$"
          },
          {
            "id": "phys-c1-2",
            "label": "C.1 Mass–spring & simple pendulum",
            "formula": "$T = 2\\pi\\sqrt{\\frac{m}{k}},\\quad T = 2\\pi\\sqrt{\\frac{l}{g}}$"
          },
          {
            "id": "phys-c2-1",
            "label": "C.2 Wave model",
            "formula": "$v = f\\lambda = \\frac{\\lambda}{T}$"
          },
          {
            "id": "phys-c3-1",
            "label": "C.3 Refraction (Snell's law)",
            "formula": "$\\frac{n_1}{n_2} = \\frac{\\sin\\theta_2}{\\sin\\theta_1} = \\frac{v_2}{v_1}$"
          },
          {
            "id": "phys-c3-2",
            "label": "C.3 Interference path difference",
            "formula": "Constructive: $n\\lambda$; Destructive: $(n + \\frac{1}{2})\\lambda$"
          },
          {
            "id": "phys-c3-3",
            "label": "C.3 Double-slit fringe spacing",
            "formula": "$s = \\frac{\\lambda D}{d}$"
          },
          {
            "id": "phys-c5-1",
            "label": "C.5 Doppler effect (EM waves)",
            "formula": "$\\frac{\\Delta f}{f} = \\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}$"
          },
          {
            "id": "phys-c1-3",
            "label": "C.1 SHM displacement & velocity",
            "note": "HL",
            "formula": "$x = x_0\\sin(\\omega t + \\phi),\\quad v = \\omega x_0\\cos(\\omega t + \\phi),\\quad v = \\pm\\omega\\sqrt{x_0^2 - x^2}$"
          },
          {
            "id": "phys-c1-4",
            "label": "C.1 SHM energy",
            "note": "HL",
            "formula": "$E_T = \\frac{1}{2}m\\omega^2 x_0^2,\\quad E_p = \\frac{1}{2}m\\omega^2 x^2$"
          },
          {
            "id": "phys-c3-4",
            "label": "C.3 Single-slit & diffraction grating",
            "note": "HL",
            "formula": "$\\theta = \\frac{\\lambda}{b},\\quad n\\lambda = d\\sin\\theta$"
          },
          {
            "id": "phys-c5-2",
            "label": "C.5 Doppler effect (moving source / observer)",
            "note": "HL",
            "formula": "Moving source: $f' = f\\left(\\frac{v}{v \\pm u_s}\\right)$; Moving observer: $f' = f\\left(\\frac{v \\pm u_o}{v}\\right)$"
          }
        ]
      },
      {
        "id": "phys-d",
        "title": "D. Fields",
        "items": [
          {
            "id": "phys-d1-1",
            "label": "D.1 Gravitational force & field strength",
            "formula": "$F = G\\frac{m_1 m_2}{r^2},\\quad g = \\frac{F}{m} = G\\frac{M}{r^2}$"
          },
          {
            "id": "phys-d2-1",
            "label": "D.2 Coulomb's law",
            "formula": "$F = k\\frac{q_1 q_2}{r^2}$ where $k = \\frac{1}{4\\pi\\varepsilon_0}$"
          },
          {
            "id": "phys-d2-2",
            "label": "D.2 Electric field strength",
            "formula": "$E = \\frac{F}{q},\\quad E = \\frac{V}{d}$"
          },
          {
            "id": "phys-d3-1",
            "label": "D.3 Magnetic force (charge & wire)",
            "formula": "$F = qvB\\sin\\theta,\\quad F = BIL\\sin\\theta$"
          },
          {
            "id": "phys-d3-2",
            "label": "D.3 Force between parallel wires",
            "formula": "$\\frac{F}{L} = \\mu_0\\frac{I_1 I_2}{2\\pi r}$"
          },
          {
            "id": "phys-d1-2",
            "label": "D.1 Gravitational potential energy & potential",
            "note": "HL",
            "formula": "$E_p = -G\\frac{m_1 m_2}{r},\\quad V_g = -G\\frac{M}{r}$"
          },
          {
            "id": "phys-d1-3",
            "label": "D.1 Gravitational field gradient & work",
            "note": "HL",
            "formula": "$g = -\\frac{\\Delta V_g}{\\Delta r},\\quad W = m\\Delta V_g$"
          },
          {
            "id": "phys-d1-4",
            "label": "D.1 Escape & orbital speed",
            "note": "HL",
            "formula": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}},\\quad v_{\\text{orbital}} = \\sqrt{\\frac{GM}{r}}$"
          },
          {
            "id": "phys-d2-3",
            "label": "D.2 Electric potential energy & potential",
            "note": "HL",
            "formula": "$E_p = k\\frac{q_1 q_2}{r},\\quad V_e = \\frac{kQ}{r}$"
          },
          {
            "id": "phys-d2-4",
            "label": "D.2 Electric field gradient & work",
            "note": "HL",
            "formula": "$E = -\\frac{\\Delta V_e}{\\Delta r},\\quad W = q\\Delta V_e$"
          },
          {
            "id": "phys-d4-1",
            "label": "D.4 Magnetic flux & Faraday's law",
            "note": "HL",
            "formula": "$\\Phi = BA\\cos\\theta,\\quad \\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$"
          },
          {
            "id": "phys-d4-2",
            "label": "D.4 Motional EMF",
            "note": "HL",
            "formula": "$\\varepsilon = BvL$"
          }
        ]
      },
      {
        "id": "phys-e",
        "title": "E. Nuclear and quantum physics",
        "items": [
          {
            "id": "phys-e1-1",
            "label": "E.1 Photon energy",
            "formula": "$E = hf$"
          },
          {
            "id": "phys-e3-1",
            "label": "E.3 Mass–energy equivalence",
            "formula": "$E = mc^2$"
          },
          {
            "id": "phys-e5-1",
            "label": "E.5 Stellar parallax",
            "formula": "$d(\\text{parsec}) = \\frac{1}{p(\\text{arc-second})}$"
          },
          {
            "id": "phys-e1-2",
            "label": "E.1 Nuclear radius",
            "note": "HL",
            "formula": "$R = R_0 A^{\\frac{1}{3}}$"
          },
          {
            "id": "phys-e1-3",
            "label": "E.1 Hydrogen energy levels & Bohr quantization",
            "note": "HL",
            "formula": "$E = -\\frac{13.6}{n^2}\\text{ eV},\\quad mvr = \\frac{nh}{2\\pi}$"
          },
          {
            "id": "phys-e2-1",
            "label": "E.2 Photoelectric effect & de Broglie",
            "note": "HL",
            "formula": "$E_{\\text{max}} = hf - \\Phi,\\quad \\lambda = \\frac{h}{p}$"
          },
          {
            "id": "phys-e2-2",
            "label": "E.2 Compton scattering",
            "note": "HL",
            "formula": "$\\lambda_f - \\lambda_i = \\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$"
          },
          {
            "id": "phys-e3-2",
            "label": "E.3 Radioactive decay law & activity",
            "note": "HL",
            "formula": "$N = N_0 e^{-\\lambda t},\\quad A = \\lambda N = \\lambda N_0 e^{-\\lambda t}$"
          },
          {
            "id": "phys-e3-3",
            "label": "E.3 Half-life",
            "note": "HL",
            "formula": "$T_{\\frac{1}{2}} = \\frac{\\ln 2}{\\lambda}$"
          }
        ]
      }
    ]
  },
  "math-aa-hl": {
    "title": "IB Mathematics: Analysis and Approaches Formula Booklet",
    "subtitle": "First examinations 2021 · SL and HL Official Formulae",
    "sections": [
      {
        "id": "aa-prior",
        "title": "Prior learning – SL and HL",
        "items": [
          {
            "id": "aa-p-1",
            "label": "Area of a parallelogram",
            "formula": "$A = bh$, where $b$ is base, $h$ is height"
          },
          {
            "id": "aa-p-2",
            "label": "Area of a triangle",
            "formula": "$A = \\frac{1}{2}(bh)$, where $b$ is base, $h$ is height"
          },
          {
            "id": "aa-p-3",
            "label": "Area of a trapezoid",
            "formula": "$A = \\frac{1}{2}(a + b)h$, where $a, b$ are parallel sides, $h$ is height"
          },
          {
            "id": "aa-p-4",
            "label": "Area & circumference of a circle",
            "formula": "$A = \\pi r^2,\\quad C = 2\\pi r$"
          },
          {
            "id": "aa-p-5",
            "label": "Volume of a cuboid",
            "formula": "$V = lwh$"
          },
          {
            "id": "aa-p-6",
            "label": "Volume of a cylinder & prism",
            "formula": "$V = \\pi r^2 h,\\quad V = Ah$"
          },
          {
            "id": "aa-p-7",
            "label": "Curved surface area of a cylinder",
            "formula": "$A = 2\\pi rh$"
          },
          {
            "id": "aa-p-8",
            "label": "Distance between two points (2D)",
            "formula": "$d = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$"
          },
          {
            "id": "aa-p-9",
            "label": "Midpoint of a line segment (2D)",
            "formula": "$\\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)$"
          }
        ]
      },
      {
        "id": "aa-t1",
        "title": "Topic 1: Number and algebra",
        "defaultOpen": true,
        "items": [
          {
            "id": "aa-1-1",
            "label": "SL 1.2 Arithmetic sequence (nth term)",
            "formula": "$u_n = u_1 + (n - 1)d$"
          },
          {
            "id": "aa-1-2",
            "label": "SL 1.2 Sum of n terms of arithmetic sequence",
            "formula": "$S_n = \\frac{n}{2}(2u_1 + (n - 1)d) = \\frac{n}{2}(u_1 + u_n)$"
          },
          {
            "id": "aa-1-3",
            "label": "SL 1.3 Geometric sequence (nth term)",
            "formula": "$u_n = u_1 r^{n-1}$"
          },
          {
            "id": "aa-1-4",
            "label": "SL 1.3 Sum of n terms of finite geometric sequence",
            "formula": "$S_n = \\frac{u_1(r^n - 1)}{r - 1} = \\frac{u_1(1 - r^n)}{1 - r},\\quad r \\neq 1$"
          },
          {
            "id": "aa-1-5",
            "label": "SL 1.4 Compound interest",
            "formula": "$FV = PV \\times \\left(1 + \\frac{r}{100k}\\right)^{kn}$"
          },
          {
            "id": "aa-1-6",
            "label": "SL 1.5 Exponents and logarithms",
            "formula": "$a^x = b \\iff x = \\log_a b$, where $a > 0,\\; b > 0,\\; a \\neq 1$"
          },
          {
            "id": "aa-1-7",
            "label": "SL 1.7 Laws of logarithms",
            "formula": "$\\log_a xy = \\log_a x + \\log_a y,\\quad \\log_a\\frac{x}{y} = \\log_a x - \\log_a y,\\quad \\log_a x^m = m\\log_a x,\\quad \\log_a x = \\frac{\\log_b x}{\\log_b a}$"
          },
          {
            "id": "aa-1-8",
            "label": "SL 1.8 Sum of infinite geometric sequence",
            "formula": "$S_\\infty = \\frac{u_1}{1 - r},\\quad |r| < 1$"
          },
          {
            "id": "aa-1-9",
            "label": "SL 1.9 Binomial theorem",
            "formula": "$(a + b)^n = a^n + {}^n\\text{C}_1 a^{n-1}b + \\dots + {}^n\\text{C}_r a^{n-r}b^r + \\dots + b^n,\\quad {}^n\\text{C}_r = \\frac{n!}{r!(n-r)!}$"
          },
          {
            "id": "aa-1-10",
            "label": "AHL 1.10 Combinations & permutations",
            "note": "HL",
            "formula": "${}^n\\text{C}_r = \\frac{n!}{r!(n-r)!},\\quad {}^n\\text{P}_r = \\frac{n!}{(n-r)!}$"
          },
          {
            "id": "aa-1-11",
            "label": "AHL 1.12 Complex numbers",
            "note": "HL",
            "formula": "$z = a + b\\text{i}$"
          },
          {
            "id": "aa-1-12",
            "label": "AHL 1.13 Polar & Euler form",
            "note": "HL",
            "formula": "$z = r(\\cos\\theta + \\text{i}\\sin\\theta) = r\\text{e}^{\\text{i}\\theta} = r\\operatorname{cis}\\theta$"
          },
          {
            "id": "aa-1-13",
            "label": "AHL 1.14 De Moivre's theorem",
            "note": "HL",
            "formula": "$[r(\\cos\\theta + \\text{i}\\sin\\theta)]^n = r^n(\\cos n\\theta + \\text{i}\\sin n\\theta) = r^n \\text{e}^{\\text{i}n\\theta} = r^n\\operatorname{cis} n\\theta$"
          }
        ]
      },
      {
        "id": "aa-t2",
        "title": "Topic 2: Functions",
        "items": [
          {
            "id": "aa-2-1",
            "label": "SL 2.1 Equations of a straight line",
            "formula": "$y = mx + c;\\quad ax + by + d = 0;\\quad y - y_1 = m(x - x_1)$"
          },
          {
            "id": "aa-2-2",
            "label": "SL 2.1 Gradient formula",
            "formula": "$m = \\frac{y_2 - y_1}{x_2 - x_1}$"
          },
          {
            "id": "aa-2-3",
            "label": "SL 2.6 Axis of symmetry of quadratic",
            "formula": "$f(x) = ax^2 + bx + c \\implies x = -\\frac{b}{2a}$"
          },
          {
            "id": "aa-2-4",
            "label": "SL 2.7 Quadratic formula & discriminant",
            "formula": "$ax^2 + bx + c = 0 \\implies x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\;(a \\neq 0),\\quad \\Delta = b^2 - 4ac$"
          },
          {
            "id": "aa-2-5",
            "label": "SL 2.9 Exponential & logarithmic functions",
            "formula": "$a^x = \\text{e}^{x\\ln a};\\quad \\log_a a^x = x = a^{\\log_a x}$ where $a, x > 0,\\; a \\neq 1$"
          },
          {
            "id": "aa-2-6",
            "label": "AHL 2.12 Sum & product of polynomial roots",
            "note": "HL",
            "formula": "For $\\sum_{r=0}^n a_r x^r = 0$: Sum $= \\frac{-a_{n-1}}{a_n}$; Product $= \\frac{(-1)^n a_0}{a_n}$"
          }
        ]
      },
      {
        "id": "aa-t3",
        "title": "Topic 3: Geometry and trigonometry",
        "items": [
          {
            "id": "aa-3-1",
            "label": "SL 3.1 Distance & midpoint (3D)",
            "formula": "$d = \\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2 + (z_1-z_2)^2},\\quad \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$"
          },
          {
            "id": "aa-3-2",
            "label": "SL 3.1 Right-pyramid & right cone",
            "formula": "$V_{\\text{pyr}} = \\frac{1}{3}Ah,\\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h,\\quad A_{\\text{curved, cone}} = \\pi rl$"
          },
          {
            "id": "aa-3-3",
            "label": "SL 3.1 Sphere volume & surface area",
            "formula": "$V = \\frac{4}{3}\\pi r^3,\\quad A = 4\\pi r^2$"
          },
          {
            "id": "aa-3-4",
            "label": "SL 3.2 Sine rule",
            "formula": "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$"
          },
          {
            "id": "aa-3-5",
            "label": "SL 3.2 Cosine rule",
            "formula": "$c^2 = a^2 + b^2 - 2ab\\cos C;\\quad \\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$"
          },
          {
            "id": "aa-3-6",
            "label": "SL 3.2 Area of a triangle",
            "formula": "$A = \\frac{1}{2}ab\\sin C$"
          },
          {
            "id": "aa-3-7",
            "label": "SL 3.4 Arc length & sector area (radians)",
            "formula": "$l = r\\theta,\\quad A = \\frac{1}{2}r^2\\theta$"
          },
          {
            "id": "aa-3-8",
            "label": "SL 3.5 & 3.6 Basic trig identities",
            "formula": "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta},\\quad \\cos^2\\theta + \\sin^2\\theta = 1$"
          },
          {
            "id": "aa-3-9",
            "label": "SL 3.6 Double angle identities",
            "formula": "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta,\\quad \\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$"
          },
          {
            "id": "aa-3-10",
            "label": "AHL 3.9 Reciprocal & Pythagorean identities",
            "note": "HL",
            "formula": "$\\sec\\theta = \\frac{1}{\\cos\\theta},\\; \\csc\\theta = \\frac{1}{\\sin\\theta},\\; 1 + \\tan^2\\theta = \\sec^2\\theta,\\; 1 + \\cot^2\\theta = \\csc^2\\theta$"
          },
          {
            "id": "aa-3-11",
            "label": "AHL 3.10 Compound angle identities",
            "note": "HL",
            "formula": "$\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B,\\quad \\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$"
          },
          {
            "id": "aa-3-12",
            "label": "AHL 3.10 Compound & double angle tan",
            "note": "HL",
            "formula": "$\\tan(A\\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B},\\quad \\tan 2\\theta = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta}$"
          },
          {
            "id": "aa-3-13",
            "label": "AHL 3.12 Magnitude of a vector",
            "note": "HL",
            "formula": "$|\\mathbf{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$"
          },
          {
            "id": "aa-3-14",
            "label": "AHL 3.13 Scalar product & angle",
            "note": "HL",
            "formula": "$\\mathbf{v}\\cdot\\mathbf{w} = v_1w_1 + v_2w_2 + v_3w_3 = |\\mathbf{v}||\\mathbf{w}|\\cos\\theta,\\quad \\cos\\theta = \\frac{v_1w_1 + v_2w_2 + v_3w_3}{|\\mathbf{v}||\\mathbf{w}|}$"
          },
          {
            "id": "aa-3-15",
            "label": "AHL 3.14 Equations of a line (3D)",
            "note": "HL",
            "formula": "$\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b};\\quad x = x_0 + \\lambda l,\\; y = y_0 + \\lambda m,\\; z = z_0 + \\lambda n;\\quad \\frac{x-x_0}{l} = \\frac{y-y_0}{m} = \\frac{z-z_0}{n}$"
          },
          {
            "id": "aa-3-16",
            "label": "AHL 3.16 Vector product & parallelogram area",
            "note": "HL",
            "formula": "$\\mathbf{v}\\times\\mathbf{w} = \\begin{pmatrix} v_2w_3 - v_3w_2 \\\\ v_3w_1 - v_1w_3 \\\\ v_1w_2 - v_2w_1 \\end{pmatrix},\\quad |\\mathbf{v}\\times\\mathbf{w}| = |\\mathbf{v}||\\mathbf{w}|\\sin\\theta,\\quad A = |\\mathbf{v}\\times\\mathbf{w}|$"
          },
          {
            "id": "aa-3-17",
            "label": "AHL 3.17 Equations of a plane",
            "note": "HL",
            "formula": "$\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b} + \\mu\\mathbf{c};\\quad \\mathbf{r}\\cdot\\mathbf{n} = \\mathbf{a}\\cdot\\mathbf{n};\\quad ax + by + cz = d$"
          }
        ]
      },
      {
        "id": "aa-t4",
        "title": "Topic 4: Statistics and probability",
        "items": [
          {
            "id": "aa-4-1",
            "label": "SL 4.2 & 4.3 IQR & mean",
            "formula": "$\\text{IQR} = Q_3 - Q_1,\\quad \\bar{x} = \\frac{\\sum_{i=1}^k f_i x_i}{n}$ where $n = \\sum_{i=1}^k f_i$"
          },
          {
            "id": "aa-4-2",
            "label": "SL 4.5 Probability & complementary events",
            "formula": "$\\text{P}(A) = \\frac{n(A)}{n(U)},\\quad \\text{P}(A) + \\text{P}(A') = 1$"
          },
          {
            "id": "aa-4-3",
            "label": "SL 4.6 Combined & mutually exclusive events",
            "formula": "$\\text{P}(A\\cup B) = \\text{P}(A) + \\text{P}(B) - \\text{P}(A\\cap B);\\quad \\text{Mutually exclusive: } \\text{P}(A\\cup B) = \\text{P}(A) + \\text{P}(B)$"
          },
          {
            "id": "aa-4-4",
            "label": "SL 4.6 Conditional probability & independence",
            "formula": "$\\text{P}(A|B) = \\frac{\\text{P}(A\\cap B)}{\\text{P}(B)};\\quad \\text{Independent: } \\text{P}(A\\cap B) = \\text{P}(A)\\text{P}(B)$"
          },
          {
            "id": "aa-4-5",
            "label": "SL 4.7 Expected value (discrete RV)",
            "formula": "$\\text{E}(X) = \\sum x\\,\\text{P}(X = x)$"
          },
          {
            "id": "aa-4-6",
            "label": "SL 4.8 Binomial distribution X ~ B(n, p)",
            "formula": "$\\text{E}(X) = np,\\quad \\operatorname{Var}(X) = np(1 - p)$"
          },
          {
            "id": "aa-4-7",
            "label": "SL 4.12 Standardized normal variable",
            "formula": "$z = \\frac{x - \\mu}{\\sigma}$"
          },
          {
            "id": "aa-4-8",
            "label": "AHL 4.13 Bayes' theorem",
            "note": "HL",
            "formula": "$\\text{P}(B|A) = \\frac{\\text{P}(B)\\text{P}(A|B)}{\\text{P}(B)\\text{P}(A|B) + \\text{P}(B')\\text{P}(A|B')},\\quad \\text{P}(B_i|A) = \\frac{\\text{P}(B_i)\\text{P}(A|B_i)}{\\sum \\text{P}(B_j)\\text{P}(A|B_j)}$"
          },
          {
            "id": "aa-4-9",
            "label": "AHL 4.14 Variance & standard deviation",
            "note": "HL",
            "formula": "$\\sigma^2 = \\frac{\\sum f_i(x_i - \\mu)^2}{n} = \\frac{\\sum f_i x_i^2}{n} - \\mu^2,\\quad \\sigma = \\sqrt{\\frac{\\sum f_i(x_i - \\mu)^2}{n}}$"
          },
          {
            "id": "aa-4-10",
            "label": "AHL 4.14 Linear transformation of RV",
            "note": "HL",
            "formula": "$\\text{E}(aX + b) = a\\text{E}(X) + b,\\quad \\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$"
          },
          {
            "id": "aa-4-11",
            "label": "AHL 4.14 Continuous RV expectation & variance",
            "note": "HL",
            "formula": "$\\text{E}(X) = \\mu = \\int_{-\\infty}^\\infty x f(x)\\,\\text{d}x,\\quad \\operatorname{Var}(X) = \\text{E}(X^2) - [\\text{E}(X)]^2$"
          },
          {
            "id": "aa-4-12",
            "label": "AHL 4.14 Variance (discrete & continuous)",
            "note": "HL",
            "formula": "Discrete: $\\sum (x-\\mu)^2\\text{P}(X=x) = \\sum x^2\\text{P}(X=x) - \\mu^2$; Continuous: $\\int_{-\\infty}^\\infty x^2 f(x)\\,\\text{d}x - \\mu^2$"
          }
        ]
      },
      {
        "id": "aa-t5",
        "title": "Topic 5: Calculus",
        "items": [
          {
            "id": "aa-5-1",
            "label": "SL 5.3 & 5.5 Power rule derivative & integral",
            "formula": "$f(x) = x^n \\implies f'(x) = nx^{n-1};\\quad \\int x^n\\,\\text{d}x = \\frac{x^{n+1}}{n+1} + C\\;(n \\neq -1)$"
          },
          {
            "id": "aa-5-2",
            "label": "SL 5.5 & 5.11 Area between curve and x-axis",
            "formula": "$A = \\int_a^b y\\,\\text{d}x\\;(f(x) > 0),\\quad A = \\int_a^b |y|\\,\\text{d}x$"
          },
          {
            "id": "aa-5-3",
            "label": "SL 5.6 Standard derivatives",
            "formula": "$(\\sin x)' = \\cos x,\\quad (\\cos x)' = -\\sin x,\\quad (\\text{e}^x)' = \\text{e}^x,\\quad (\\ln x)' = \\frac{1}{x}$"
          },
          {
            "id": "aa-5-4",
            "label": "SL 5.6 Chain, product & quotient rules",
            "formula": "$\\frac{\\text{d}y}{\\text{d}x} = \\frac{\\text{d}y}{\\text{d}u}\\times\\frac{\\text{d}u}{\\text{d}x};\\quad (uv)' = u\\frac{\\text{d}v}{\\text{d}x} + v\\frac{\\text{d}u}{\\text{d}x};\\quad \\left(\\frac{u}{v}\\right)' = \\frac{v\\frac{\\text{d}u}{\\text{d}x} - u\\frac{\\text{d}v}{\\text{d}x}}{v^2}$"
          },
          {
            "id": "aa-5-5",
            "label": "SL 5.9 Kinematics",
            "formula": "$a = \\frac{\\text{d}v}{\\text{d}t} = \\frac{\\text{d}^2 s}{\\text{d}t^2},\\quad \\text{distance} = \\int_{t_1}^{t_2} |v(t)|\\,\\text{d}t,\\quad \\text{displacement} = \\int_{t_1}^{t_2} v(t)\\,\\text{d}t$"
          },
          {
            "id": "aa-5-6",
            "label": "SL 5.10 Standard integrals",
            "formula": "$\\int \\frac{1}{x}\\,\\text{d}x = \\ln|x| + C,\\; \\int \\sin x\\,\\text{d}x = -\\cos x + C,\\; \\int \\cos x\\,\\text{d}x = \\sin x + C,\\; \\int \\text{e}^x\\,\\text{d}x = \\text{e}^x + C$"
          },
          {
            "id": "aa-5-7",
            "label": "AHL 5.12 Derivative from first principles",
            "note": "HL",
            "formula": "$\\frac{\\text{d}y}{\\text{d}x} = f'(x) = \\lim_{h\\to 0}\\left(\\frac{f(x+h) - f(x)}{h}\\right)$"
          },
          {
            "id": "aa-5-8",
            "label": "AHL 5.15 Trig & exp/log derivatives",
            "note": "HL",
            "formula": "$(\\tan x)' = \\sec^2 x,\\; (\\sec x)' = \\sec x\\tan x,\\; (\\csc x)' = -\\csc x\\cot x,\\; (\\cot x)' = -\\csc^2 x,\\; (a^x)' = a^x(\\ln a),\\; (\\log_a x)' = \\frac{1}{x\\ln a}$"
          },
          {
            "id": "aa-5-9",
            "label": "AHL 5.15 Inverse trig derivatives",
            "note": "HL",
            "formula": "$(\\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}},\\quad (\\arccos x)' = -\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)' = \\frac{1}{1+x^2}$"
          },
          {
            "id": "aa-5-10",
            "label": "AHL 5.15 Further standard integrals",
            "note": "HL",
            "formula": "$\\int a^x\\,\\text{d}x = \\frac{1}{\\ln a}a^x + C,\\quad \\int \\frac{1}{a^2+x^2}\\,\\text{d}x = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right) + C,\\quad \\int \\frac{1}{\\sqrt{a^2-x^2}}\\,\\text{d}x = \\arcsin\\left(\\frac{x}{a}\\right) + C\\;(|x| < a)$"
          },
          {
            "id": "aa-5-11",
            "label": "AHL 5.16 Integration by parts",
            "note": "HL",
            "formula": "$\\int u\\frac{\\text{d}v}{\\text{d}x}\\,\\text{d}x = uv - \\int v\\frac{\\text{d}u}{\\text{d}x}\\,\\text{d}x$ or $\\int u\\,\\text{d}v = uv - \\int v\\,\\text{d}u$"
          },
          {
            "id": "aa-5-12",
            "label": "AHL 5.17 Area (y-axis) & volume of revolution",
            "note": "HL",
            "formula": "$A = \\int_a^b |x|\\,\\text{d}y;\\quad V = \\int_a^b \\pi y^2\\,\\text{d}x$ or $V = \\int_a^b \\pi x^2\\,\\text{d}y$"
          },
          {
            "id": "aa-5-13",
            "label": "AHL 5.18 Euler's method & integrating factor",
            "note": "HL",
            "formula": "$y_{n+1} = y_n + h\\times f(x_n, y_n),\\; x_{n+1} = x_n + h;\\quad \\text{IF for } y' + P(x)y = Q(x): \\text{e}^{\\int P(x)\\,\\text{d}x}$"
          },
          {
            "id": "aa-5-14",
            "label": "AHL 5.19 Maclaurin series (general)",
            "note": "HL",
            "formula": "$f(x) = f(0) + x f'(0) + \\frac{x^2}{2!}f''(0) + \\dots$"
          },
          {
            "id": "aa-5-15",
            "label": "AHL 5.19 Maclaurin series (special functions)",
            "note": "HL",
            "formula": "$\\text{e}^x = 1 + x + \\frac{x^2}{2!} + \\dots;\\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$"
          },
          {
            "id": "aa-5-16",
            "label": "AHL 5.19 Maclaurin series (trig)",
            "note": "HL",
            "formula": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots;\\quad \\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots;\\quad \\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots$"
          }
        ]
      }
    ]
  },
  "math-ai": {
    "title": "IB Mathematics: Applications and Interpretation Formula Booklet",
    "subtitle": "First assessment 2021 · SL and HL Official Formulae",
    "sections": [
      {
        "id": "ai-prior",
        "title": "Prior Learning · SL and HL",
        "defaultOpen": true,
        "items": [
          {
            "id": "ai-p-1",
            "label": "Area of parallelogram, triangle & trapezoid",
            "formula": "$A = bh,\\quad A = \\frac{1}{2}bh,\\quad A = \\frac{1}{2}(a+b)h$"
          },
          {
            "id": "ai-p-2",
            "label": "Circle & cylinder",
            "formula": "$A = \\pi r^2,\\quad C = 2\\pi r,\\quad V_{\\text{cyl}} = \\pi r^2 h,\\quad A_{\\text{curved}} = 2\\pi rh$"
          },
          {
            "id": "ai-p-3",
            "label": "Distance & midpoint (2D)",
            "formula": "$d = \\sqrt{(x_1-x_2)^2+(y_1-y_2)^2},\\quad M = \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$"
          }
        ]
      },
      {
        "id": "ai-t1",
        "title": "Topic 1 · Number and Algebra",
        "items": [
          {
            "id": "ai-1-1",
            "label": "1.2 Arithmetic sequence & series",
            "formula": "$u_n = u_1 + (n-1)d,\\quad S_n = \\frac{n}{2}(2u_1 + (n-1)d) = \\frac{n}{2}(u_1 + u_n)$"
          },
          {
            "id": "ai-1-2",
            "label": "1.3 Geometric sequence & series",
            "formula": "$u_n = u_1 r^{n-1},\\quad S_n = \\frac{u_1(r^n-1)}{r-1}\\;(r\\neq 1)$"
          },
          {
            "id": "ai-1-3",
            "label": "1.4 Compound interest",
            "formula": "$FV = PV\\left(1 + \\frac{r}{100k}\\right)^{kn}$"
          },
          {
            "id": "ai-1-4",
            "label": "1.6 Percentage error",
            "formula": "$\\varepsilon = \\left|\\frac{v_A - v_E}{v_E}\\right| \\times 100\\%$"
          },
          {
            "id": "ai-1-5",
            "label": "1.9 Sum of infinite geometric series",
            "note": "HL",
            "formula": "$S_\\infty = \\frac{u_1}{1 - r},\\quad |r| < 1$"
          },
          {
            "id": "ai-1-6",
            "label": "1.12 Complex numbers (polar & Euler)",
            "note": "HL",
            "formula": "$z = a + bi = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$"
          },
          {
            "id": "ai-1-7",
            "label": "1.14 Matrix determinant & inverse (2×2)",
            "note": "HL",
            "formula": "$\\det A = ad - bc,\\quad A^{-1} = \\frac{1}{ad-bc}\\,[d,\\; -b;\\; -c,\\; a]$ for $A = [a,\\; b;\\; c,\\; d]$"
          },
          {
            "id": "ai-1-8",
            "label": "1.15 Eigenvalues & diagonalization",
            "note": "HL",
            "formula": "$M = PDP^{-1},\\quad M^n = PD^nP^{-1}$"
          }
        ]
      },
      {
        "id": "ai-t2",
        "title": "Topic 2 · Functions",
        "items": [
          {
            "id": "ai-2-1",
            "label": "2.1 Straight line & gradient",
            "formula": "$y = mx + c,\\quad ax + by + d = 0,\\quad y - y_1 = m(x - x_1)$"
          },
          {
            "id": "ai-2-2",
            "label": "2.5 Axis of symmetry of quadratic",
            "formula": "$x = -\\frac{b}{2a}$"
          },
          {
            "id": "ai-2-3",
            "label": "2.9 Logistic & sinusoidal models",
            "note": "HL",
            "formula": "$f(x) = \\frac{L}{1 + C e^{-kx}},\\quad f(x) = a\\sin(b(x-c)) + d$"
          }
        ]
      },
      {
        "id": "ai-t3",
        "title": "Topic 3 · Geometry and Trigonometry",
        "items": [
          {
            "id": "ai-3-1",
            "label": "3.1 3D distance, midpoint & solids",
            "formula": "$V_{\\text{pyr}} = \\frac{1}{3}Ah,\\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h,\\quad V_{\\text{sph}} = \\frac{4}{3}\\pi r^3,\\quad A_{\\text{sph}} = 4\\pi r^2$"
          },
          {
            "id": "ai-3-2",
            "label": "3.2 Sine rule, Cosine rule & triangle area",
            "formula": "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C},\\quad c^2 = a^2+b^2-2ab\\cos C,\\quad A = \\frac{1}{2}ab\\sin C$"
          },
          {
            "id": "ai-3-3",
            "label": "3.4 Arc & sector (degrees / radians)",
            "formula": "$l = \\frac{\\theta}{360^\\circ}\\times 2\\pi r = r\\theta_{\\text{rad}},\\quad A = \\frac{\\theta}{360^\\circ}\\times \\pi r^2 = \\frac{1}{2}r^2\\theta_{\\text{rad}}$"
          },
          {
            "id": "ai-3-4",
            "label": "3.11 Scalar product & vector line",
            "note": "HL",
            "formula": "$\\mathbf{v}\\cdot\\mathbf{w} = v_1w_1+v_2w_2+v_3w_3 = |\\mathbf{v}||\\mathbf{w}|\\cos\\theta,\\quad \\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b}$"
          },
          {
            "id": "ai-3-5",
            "label": "3.12 Vector cross product",
            "note": "HL",
            "formula": "$|\\mathbf{v}\\times\\mathbf{w}| = |\\mathbf{v}||\\mathbf{w}|\\sin\\theta$"
          }
        ]
      },
      {
        "id": "ai-t4",
        "title": "Topic 4 · Statistics and Probability",
        "items": [
          {
            "id": "ai-4-1",
            "label": "4.3 IQR & mean",
            "formula": "$\\text{IQR} = Q_3 - Q_1,\\quad \\bar{x} = \\frac{\\sum f_i x_i}{n}$"
          },
          {
            "id": "ai-4-2",
            "label": "4.5 Combined & conditional probability",
            "formula": "$P(A\\cup B) = P(A)+P(B)-P(A\\cap B),\\quad P(A|B) = \\frac{P(A\\cap B)}{P(B)}$"
          },
          {
            "id": "ai-4-3",
            "label": "4.7 Expected value",
            "formula": "$E(X) = \\sum x\\, P(X=x)$"
          },
          {
            "id": "ai-4-4",
            "label": "4.8 Binomial distribution X ~ B(n, p)",
            "formula": "$E(X) = np,\\quad \\operatorname{Var}(X) = np(1-p)$"
          },
          {
            "id": "ai-4-5",
            "label": "4.14 Poisson distribution X ~ Po(m)",
            "note": "HL",
            "formula": "$E(X) = m,\\quad \\operatorname{Var}(X) = m$"
          },
          {
            "id": "ai-4-6",
            "label": "4.15 Linear combination of RVs",
            "note": "HL",
            "formula": "$E(aX \\pm bY) = aE(X) \\pm bE(Y),\\quad \\operatorname{Var}(aX \\pm bY) = a^2\\operatorname{Var}(X) + b^2\\operatorname{Var}(Y)$"
          },
          {
            "id": "ai-4-7",
            "label": "4.16 Unbiased estimate of population variance",
            "note": "HL",
            "formula": "$s_{n-1}^2 = \\frac{n}{n-1}s_n^2$"
          }
        ]
      },
      {
        "id": "ai-t5",
        "title": "Topic 5 · Calculus",
        "items": [
          {
            "id": "ai-5-1",
            "label": "5.3 & 5.5 Power rule derivative & integral",
            "formula": "$\\frac{d}{dx}(x^n) = nx^{n-1},\\quad \\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C\\;(n\\neq -1)$"
          },
          {
            "id": "ai-5-2",
            "label": "5.8 Trapezoidal rule",
            "formula": "$\\int_a^b y\\,dx \\approx \\frac{1}{2}h\\left((y_0+y_n) + 2(y_1+\\dots+y_{n-1})\\right),\\quad h = \\frac{b-a}{n}$"
          },
          {
            "id": "ai-5-3",
            "label": "5.11 Kinematics",
            "note": "HL",
            "formula": "$v = \\frac{ds}{dt},\\quad a = \\frac{dv}{dt} = \\frac{d^2s}{dt^2} = v\\frac{dv}{ds}$"
          },
          {
            "id": "ai-5-4",
            "label": "5.16 Euler's method (coupled ODEs)",
            "note": "HL",
            "formula": "$x_{n+1} = x_n + h f(x_n, y_n, t_n),\\quad y_{n+1} = y_n + h g(x_n, y_n, t_n)$"
          }
        ]
      }
    ]
  },
  "computer-science": {
    "title": "IB Computer Science Exam Reference",
    "subtitle": "Approved Pseudocode Notation, Data Structures, Complexity & Logic",
    "sections": [
      {
        "id": "cs-pseudo",
        "title": "Approved Pseudocode Notation",
        "defaultOpen": true,
        "items": [
          {
            "id": "cs-p-1",
            "label": "Assignment & arithmetic",
            "formula": "`X = 5`, `div` (integer division), `mod` (remainder)"
          },
          {
            "id": "cs-p-2",
            "label": "Relational & Boolean operators",
            "formula": "`=`, `!=`, `<`, `<=`, `>`, `>=`, `AND`, `OR`, `NOT`"
          },
          {
            "id": "cs-p-3",
            "label": "Selection (if / else)",
            "formula": "`if CONDITION then ... else if ... else ... end if`"
          },
          {
            "id": "cs-p-4",
            "label": "While loop",
            "formula": "`loop while CONDITION ... end loop`"
          },
          {
            "id": "cs-p-5",
            "label": "Counted for loop",
            "formula": "`loop C from A to B ... end loop`"
          },
          {
            "id": "cs-p-6",
            "label": "Arrays (0-indexed)",
            "formula": "`ARR[I]`, `ARR.length` (or given size `N`)"
          }
        ]
      },
      {
        "id": "cs-adt",
        "title": "Collections, Stacks & Queues (ADT Methods)",
        "items": [
          {
            "id": "cs-a-1",
            "label": "Collection methods",
            "formula": "`.addItem(X)`, `.getNext()`, `.resetNext()`, `.hasNext()`, `.isEmpty()`"
          },
          {
            "id": "cs-a-2",
            "label": "Stack methods (LIFO)",
            "formula": "`.push(X)`, `.pop()`, `.isEmpty()`"
          },
          {
            "id": "cs-a-3",
            "label": "Queue methods (FIFO)",
            "formula": "`.enqueue(X)`, `.dequeue()`, `.isEmpty()`"
          }
        ]
      },
      {
        "id": "cs-algo",
        "title": "Standard Algorithms & Time Complexity",
        "items": [
          {
            "id": "cs-al-1",
            "label": "Linear search",
            "formula": "Unsorted array · Worst/Avg $O(n)$, Best $O(1)$"
          },
          {
            "id": "cs-al-2",
            "label": "Binary search",
            "formula": "Sorted array · Worst/Avg $O(\\log n)$, Best $O(1)$"
          },
          {
            "id": "cs-al-3",
            "label": "Bubble sort & Selection sort",
            "formula": "In-place comparison · Worst/Avg $O(n^2)$"
          },
          {
            "id": "cs-al-4",
            "label": "Merge sort",
            "note": "HL",
            "formula": "Divide & conquer · All cases $O(n \\log n)$, Space $O(n)$"
          }
        ]
      },
      {
        "id": "cs-logic",
        "title": "Logic Gates, Boolean Algebra & Number Systems",
        "items": [
          {
            "id": "cs-l-1",
            "label": "De Morgan's laws",
            "formula": "$\\overline{A \\cdot B} = \\bar{A} + \\bar{B},\\quad \\overline{A + B} = \\bar{A} \\cdot \\bar{B}$"
          },
          {
            "id": "cs-l-2",
            "label": "Boolean identities",
            "formula": "$A + \\bar{A} = 1,\\quad A \\cdot \\bar{A} = 0,\\quad A + AB = A,\\quad A(B+C) = AB + AC$"
          },
          {
            "id": "cs-l-3",
            "label": "XOR gate expression",
            "formula": "$A \\oplus B = A\\bar{B} + \\bar{A}B$"
          },
          {
            "id": "cs-l-4",
            "label": "Two's complement range (n bits)",
            "formula": "$-2^{n-1}$ to $2^{n-1} - 1$"
          }
        ]
      },
      {
        "id": "cs-sql",
        "title": "SQL Quick Reference",
        "items": [
          {
            "id": "cs-q-1",
            "label": "Query structure",
            "formula": "`SELECT col FROM table WHERE cond ORDER BY col ASC|DESC`"
          },
          {
            "id": "cs-q-2",
            "label": "Joins & aggregation",
            "formula": "`INNER JOIN t2 ON t1.id = t2.id`, `GROUP BY`, `COUNT()`, `SUM()`, `AVG()`"
          }
        ]
      }
    ]
  }
};
})(window);
