// data/devices.js
// Device kits by domain. Each device lists its parts (technology ids) and what each part does.
// Parts live in technologies.js; joints in joints.js.
// Optional "rules" are checked by the Build check.
// Optional "connections" are real links between parts: [partA, partB, kind], kind = data | power | mount | command.

export const DOMAINS = [
  {
    "id": "medicine",
    "name": "Medicine & Health",
    "icon": "🩺"
  },
  {
    "id": "space",
    "name": "Space & Astronomy",
    "icon": "🚀"
  },
  {
    "id": "energy",
    "name": "Energy",
    "icon": "⚡"
  },
  {
    "id": "transport",
    "name": "Transport",
    "icon": "🚲"
  },
  {
    "id": "communication",
    "name": "Communication",
    "icon": "📡"
  },
  {
    "id": "home",
    "name": "Home Devices",
    "icon": "🏠"
  },
  {
    "id": "computing",
    "name": "Computing & Mobile",
    "icon": "💻"
  },
  {
    "id": "flight",
    "name": "Flight & Aviation",
    "icon": "✈️"
  },
  {
    "id": "agriculture",
    "name": "Agriculture",
    "icon": "🌾"
  },
  {
    "id": "water",
    "name": "Water & Environment",
    "icon": "💧"
  },
  {
    "id": "construction",
    "name": "Construction",
    "icon": "🏗️"
  },
  {
    "id": "manufacturing",
    "name": "Manufacturing",
    "icon": "🏭"
  },
  {
    "id": "safety",
    "name": "Safety",
    "icon": "🧯"
  },
  {
    "id": "science",
    "name": "Science Tools",
    "icon": "🔬"
  },
  {
    "id": "entertainment",
    "name": "Entertainment & Media",
    "icon": "🎵"
  }
];

export const DEVICES = [
  {
    "domain": "medicine",
    "id": "mri_scanner",
    "name": "MRI Scanner",
    "icon": "🧲",
    "story": "Shows soft tissue inside the body without X-rays.",
    "parts": [
      {
        "id": "mri_magnet",
        "role": "Makes the strong, steady field"
      },
      {
        "id": "cryostat",
        "role": "Keeps the magnet coils extremely cold"
      },
      {
        "id": "cryocooler",
        "role": "Re-cools the helium"
      },
      {
        "id": "quench_vent",
        "role": "Lets helium escape safely"
      },
      {
        "id": "shim_coils",
        "role": "Make the field perfectly even"
      },
      {
        "id": "gradient_coil",
        "role": "Locates each spot in the body"
      },
      {
        "id": "gradient_amplifier",
        "role": "Drives the gradient coils"
      },
      {
        "id": "mri_rf_coil",
        "role": "Sends the radio pulses"
      },
      {
        "id": "rf_power_amplifier",
        "role": "Boosts the radio pulses"
      },
      {
        "id": "receive_coil",
        "role": "Picks up the faint signal close to the body"
      },
      {
        "id": "data_acquisition_system",
        "role": "Turns signals into numbers"
      },
      {
        "id": "microcontroller",
        "role": "Runs the scan sequence"
      },
      {
        "id": "cpu",
        "role": "Builds the picture"
      },
      {
        "id": "gpu",
        "role": "Speeds up picture building"
      },
      {
        "id": "ssd",
        "role": "Stores the scans"
      },
      {
        "id": "oled",
        "role": "Shows the images"
      },
      {
        "id": "keyboard",
        "role": "Lets the operator set up the scan"
      },
      {
        "id": "ethernet_port",
        "role": "Sends images to the hospital network"
      },
      {
        "id": "patient_table",
        "role": "Moves the patient into the magnet"
      },
      {
        "id": "rf_shielded_room",
        "role": "Blocks outside radio signals"
      },
      {
        "id": "microphone",
        "role": "Lets staff talk to the patient"
      },
      {
        "id": "speaker",
        "role": "Lets the patient hear staff"
      },
      {
        "id": "push_button",
        "role": "The patient's call button"
      },
      {
        "id": "cooling_systems",
        "role": "Water chiller for the coils"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the electronics"
      }
    ],
    "connections": [
      [
        "cryostat",
        "mri_magnet",
        "mount"
      ],
      [
        "cryocooler",
        "cryostat",
        "flow"
      ],
      [
        "quench_vent",
        "cryostat",
        "flow"
      ],
      [
        "mri_magnet",
        "shim_coils",
        "mount"
      ],
      [
        "mri_magnet",
        "gradient_coil",
        "mount"
      ],
      [
        "gradient_coil",
        "mri_rf_coil",
        "mount"
      ],
      [
        "gradient_amplifier",
        "gradient_coil",
        "power"
      ],
      [
        "rf_power_amplifier",
        "mri_rf_coil",
        "power"
      ],
      [
        "receive_coil",
        "data_acquisition_system",
        "data"
      ],
      [
        "mri_rf_coil",
        "data_acquisition_system",
        "data"
      ],
      [
        "microcontroller",
        "gradient_amplifier",
        "data"
      ],
      [
        "microcontroller",
        "rf_power_amplifier",
        "data"
      ],
      [
        "data_acquisition_system",
        "cpu",
        "data"
      ],
      [
        "microcontroller",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "gpu",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "oled",
        "data"
      ],
      [
        "keyboard",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "ethernet_port",
        "data"
      ],
      [
        "patient_table",
        "mri_magnet",
        "mount"
      ],
      [
        "receive_coil",
        "patient_table",
        "mount"
      ],
      [
        "rf_shielded_room",
        "mri_magnet",
        "mount"
      ],
      [
        "cpu",
        "microphone",
        "data"
      ],
      [
        "cpu",
        "speaker",
        "data"
      ],
      [
        "push_button",
        "cpu",
        "data"
      ],
      [
        "cooling_systems",
        "gradient_coil",
        "flow"
      ],
      [
        "cooling_systems",
        "cryocooler",
        "flow"
      ],
      [
        "power_supply_unit",
        "gradient_amplifier",
        "power"
      ],
      [
        "power_supply_unit",
        "rf_power_amplifier",
        "power"
      ],
      [
        "power_supply_unit",
        "cpu",
        "power"
      ],
      [
        "power_supply_unit",
        "cooling_systems",
        "power"
      ]
    ],
    "references": [
      {
        "title": "MRI instrumentation (King's College London)",
        "url": "https://ehealth.kcl.ac.uk/tel/Nuclear-Medicine/magnetic-resonance-imaging_v1/06_mri-instrumentation.html"
      },
      {
        "title": "System and method for energizing a superconducting magnet (US patent 9,810,755)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9810755"
      },
      {
        "title": "Magnetic resonance imaging systems and methods (US patent 11,402,449)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11402449"
      }
    ]
  },
  {
    "domain": "medicine",
    "id": "xray_machine",
    "name": "X-ray Machine",
    "icon": "☢️",
    "story": "Shows bones and broken parts quickly.",
    "parts": [
      {
        "id": "copper_wire",
        "role": "Mains power cable"
      },
      {
        "id": "high_voltage_generator",
        "role": "Makes the high voltage"
      },
      {
        "id": "xray_tube",
        "role": "Produces the X-rays"
      },
      {
        "id": "rotating_anode",
        "role": "The spinning target"
      },
      {
        "id": "tube_housing",
        "role": "Cools and shields the tube"
      },
      {
        "id": "fan_blades",
        "role": "Cool the tube housing"
      },
      {
        "id": "tube_column",
        "role": "Holds and aims the tube"
      },
      {
        "id": "beam_filter",
        "role": "Removes weak X-rays"
      },
      {
        "id": "collimator",
        "role": "Shapes the beam"
      },
      {
        "id": "led",
        "role": "Shows the beam area with light"
      },
      {
        "id": "dose_meter",
        "role": "Measures the dose given"
      },
      {
        "id": "patient_table",
        "role": "Supports the patient"
      },
      {
        "id": "detector_panel",
        "role": "Captures the image"
      },
      {
        "id": "anti_scatter_grid",
        "role": "Keeps the image sharp"
      },
      {
        "id": "push_button",
        "role": "The exposure button"
      },
      {
        "id": "microcontroller",
        "role": "Controls each exposure"
      },
      {
        "id": "cpu",
        "role": "Processes the image"
      },
      {
        "id": "oled",
        "role": "Shows the image"
      },
      {
        "id": "keyboard",
        "role": "Enters patient details"
      },
      {
        "id": "ssd",
        "role": "Stores the images"
      },
      {
        "id": "ethernet_port",
        "role": "Sends images to doctors"
      },
      {
        "id": "lead_shielding",
        "role": "Protects people outside the room"
      }
    ],
    "connections": [
      [
        "copper_wire",
        "high_voltage_generator",
        "power"
      ],
      [
        "high_voltage_generator",
        "xray_tube",
        "power"
      ],
      [
        "xray_tube",
        "rotating_anode",
        "mount"
      ],
      [
        "tube_housing",
        "xray_tube",
        "mount"
      ],
      [
        "tube_housing",
        "fan_blades",
        "mount"
      ],
      [
        "tube_column",
        "tube_housing",
        "mount"
      ],
      [
        "tube_housing",
        "beam_filter",
        "mount"
      ],
      [
        "beam_filter",
        "collimator",
        "mount"
      ],
      [
        "collimator",
        "led",
        "mount"
      ],
      [
        "collimator",
        "dose_meter",
        "mount"
      ],
      [
        "patient_table",
        "detector_panel",
        "mount"
      ],
      [
        "detector_panel",
        "anti_scatter_grid",
        "mount"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "high_voltage_generator",
        "data"
      ],
      [
        "microcontroller",
        "collimator",
        "data"
      ],
      [
        "detector_panel",
        "cpu",
        "data"
      ],
      [
        "microcontroller",
        "cpu",
        "data"
      ],
      [
        "dose_meter",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "oled",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "ethernet_port",
        "data"
      ],
      [
        "keyboard",
        "cpu",
        "data"
      ],
      [
        "lead_shielding",
        "tube_column",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Radiographic equipment overview (NCBI Bookshelf, StatPearls)",
        "url": "https://ncbi.nlm.nih.gov/books/NBK564423"
      },
      {
        "title": "Digital detector for X-ray imaging (US patent 6,864,484)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6864484"
      },
      {
        "title": "X-ray diagnostic apparatus (US patent 11,596,374)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11596374"
      }
    ]
  },
  {
    "domain": "medicine",
    "id": "ecg_machine",
    "name": "ECG Machine",
    "icon": "❤️",
    "story": "Records the heart's electrical signal.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "ecg_electrodes",
        "role": "Pick up heart signals from the skin"
      },
      {
        "id": "lead_wires",
        "role": "Carry the signals to the machine"
      },
      {
        "id": "defib_protection",
        "role": "Protects against big voltage shocks"
      },
      {
        "id": "lead_selector",
        "role": "Combines electrodes into views"
      },
      {
        "id": "biopotential_amplifier",
        "role": "Makes the tiny signal bigger"
      },
      {
        "id": "right_leg_drive",
        "role": "Cancels electrical hum"
      },
      {
        "id": "signal_filter",
        "role": "Removes noise"
      },
      {
        "id": "isolation_barrier",
        "role": "Keeps the patient safe from mains power"
      },
      {
        "id": "adc",
        "role": "Turns the signal into numbers"
      },
      {
        "id": "microcontroller",
        "role": "Runs the machine"
      },
      {
        "id": "ssd",
        "role": "Stores recordings"
      },
      {
        "id": "oled",
        "role": "Shows the heart trace"
      },
      {
        "id": "touchscreen",
        "role": "Lets staff choose settings"
      },
      {
        "id": "thermal_printer",
        "role": "Prints the trace"
      },
      {
        "id": "battery",
        "role": "Portable power"
      },
      {
        "id": "power_management",
        "role": "Controls power and charging"
      },
      {
        "id": "power_jack",
        "role": "Mains charging socket"
      },
      {
        "id": "wifi",
        "role": "Sends results to records"
      },
      {
        "id": "speaker",
        "role": "Beeps and alerts"
      },
      {
        "id": "push_button",
        "role": "Start button"
      }
    ],
    "connections": [
      [
        "ecg_electrodes",
        "lead_wires",
        "data"
      ],
      [
        "lead_wires",
        "defib_protection",
        "data"
      ],
      [
        "defib_protection",
        "lead_selector",
        "data"
      ],
      [
        "lead_selector",
        "biopotential_amplifier",
        "data"
      ],
      [
        "right_leg_drive",
        "lead_wires",
        "data"
      ],
      [
        "biopotential_amplifier",
        "right_leg_drive",
        "data"
      ],
      [
        "biopotential_amplifier",
        "signal_filter",
        "data"
      ],
      [
        "signal_filter",
        "isolation_barrier",
        "data"
      ],
      [
        "isolation_barrier",
        "adc",
        "data"
      ],
      [
        "adc",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "ssd",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "touchscreen",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "thermal_printer",
        "data"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ],
      [
        "microcontroller",
        "speaker",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "oled",
        "touchscreen",
        "mount"
      ],
      [
        "power_jack",
        "power_management",
        "power"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "microcontroller",
        "power"
      ],
      [
        "power_management",
        "isolation_barrier",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Introduction to electrocardiographs (Analog Devices)",
        "url": "https://www.analog.com/en/resources/technical-articles/introduction-to-electrocardiographs.html"
      },
      {
        "title": "ECG front-end design simplified (Analog Dialogue)",
        "url": "https://www.analog.com/en/resources/analog-dialogue/articles/ecg-front-end-design-simplified.html"
      },
      {
        "title": "Acquiring an ECG signal (JoVE)",
        "url": "https://www.jove.com/science-education/10473"
      }
    ]
  },
  {
    "domain": "medicine",
    "id": "ultrasound_scanner",
    "name": "Ultrasound Scanner",
    "icon": "🔊",
    "story": "Creates images from sound echoes.",
    "parts": [
      {
        "id": "ultrasound_gel",
        "role": "Removes air between probe and skin"
      },
      {
        "id": "acoustic_lens",
        "role": "Focuses the sound beam"
      },
      {
        "id": "matching_layer",
        "role": "Helps sound enter the body"
      },
      {
        "id": "ultrasound_transducer",
        "role": "Crystals that send and receive sound"
      },
      {
        "id": "wiringharness",
        "role": "Fine cables to the probe"
      },
      {
        "id": "transmit_pulser",
        "role": "Makes the crystals ring"
      },
      {
        "id": "tx_rx_switch",
        "role": "Protects the receiver"
      },
      {
        "id": "lna",
        "role": "Boosts faint echoes"
      },
      {
        "id": "adc",
        "role": "Turns echoes into numbers"
      },
      {
        "id": "beamformer",
        "role": "Focuses and steers the beam"
      },
      {
        "id": "cpu",
        "role": "Runs the scanner"
      },
      {
        "id": "gpu",
        "role": "Builds the live image"
      },
      {
        "id": "oled",
        "role": "Shows the image"
      },
      {
        "id": "touchscreen",
        "role": "Scan controls"
      },
      {
        "id": "keyboard",
        "role": "Enters patient details"
      },
      {
        "id": "trackpad",
        "role": "Places measurements"
      },
      {
        "id": "ssd",
        "role": "Stores images"
      },
      {
        "id": "thermal_printer",
        "role": "Prints images"
      },
      {
        "id": "ethernet_port",
        "role": "Sends images to doctors"
      },
      {
        "id": "battery",
        "role": "Portable power"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      },
      {
        "id": "power_supply_unit",
        "role": "Mains power"
      }
    ],
    "connections": [
      [
        "ultrasound_gel",
        "acoustic_lens",
        "mount"
      ],
      [
        "acoustic_lens",
        "matching_layer",
        "mount"
      ],
      [
        "matching_layer",
        "ultrasound_transducer",
        "mount"
      ],
      [
        "ultrasound_transducer",
        "wiringharness",
        "data"
      ],
      [
        "wiringharness",
        "tx_rx_switch",
        "data"
      ],
      [
        "transmit_pulser",
        "tx_rx_switch",
        "power"
      ],
      [
        "tx_rx_switch",
        "lna",
        "data"
      ],
      [
        "lna",
        "adc",
        "data"
      ],
      [
        "adc",
        "beamformer",
        "data"
      ],
      [
        "beamformer",
        "transmit_pulser",
        "data"
      ],
      [
        "beamformer",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "gpu",
        "data"
      ],
      [
        "gpu",
        "oled",
        "data"
      ],
      [
        "touchscreen",
        "cpu",
        "data"
      ],
      [
        "keyboard",
        "cpu",
        "data"
      ],
      [
        "trackpad",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "thermal_printer",
        "data"
      ],
      [
        "cpu",
        "ethernet_port",
        "data"
      ],
      [
        "power_supply_unit",
        "power_management",
        "power"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "cpu",
        "power"
      ],
      [
        "power_management",
        "transmit_pulser",
        "power"
      ]
    ],
    "references": [
      {
        "title": "How ultrasound works: the ultrasound machine (HowStuffWorks)",
        "url": "https://science.howstuffworks.com/ultrasound2.htm"
      },
      {
        "title": "Overview of ultrasound imaging systems (Analog Devices)",
        "url": "https://www.analog.com/en/resources/technical-articles/overview-of-ultrasound-imaging-systems-and-the-electrical-components-required-for-main-subfunctions.html"
      },
      {
        "title": "Probe and ultrasound imaging apparatus (US patent 10,258,311)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10258311"
      }
    ],
    "rules": [
      "power",
      "control"
    ]
  },
  {
    "domain": "medicine",
    "id": "insulin_pump",
    "name": "Insulin Pump",
    "icon": "💉",
    "story": "Delivers medicine in small, exact doses.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "insulin_reservoir",
        "role": "Holds the insulin"
      },
      {
        "id": "lead_screw",
        "role": "Pushes the plunger in tiny steps"
      },
      {
        "id": "electric_motor",
        "role": "Turns the drive"
      },
      {
        "id": "gearbox",
        "role": "Slows the motor for precise steps"
      },
      {
        "id": "infusion_tubing",
        "role": "Carries insulin to the body"
      },
      {
        "id": "infusion_cannula",
        "role": "Soft tube under the skin"
      },
      {
        "id": "adhesives",
        "role": "Holds the infusion set on the skin"
      },
      {
        "id": "pressure_sensor",
        "role": "Warns if the tube is blocked"
      },
      {
        "id": "glucose_sensor",
        "role": "Sends sugar readings"
      },
      {
        "id": "bluetooth",
        "role": "Links the sensor and phone"
      },
      {
        "id": "antenna",
        "role": "Sends and receives radio signals"
      },
      {
        "id": "microcontroller",
        "role": "Runs the dosing program"
      },
      {
        "id": "firmware_basic",
        "role": "The pump's software"
      },
      {
        "id": "oled",
        "role": "Shows doses and alerts"
      },
      {
        "id": "push_button",
        "role": "Buttons to set and confirm"
      },
      {
        "id": "vibration_motor",
        "role": "Silent alerts"
      },
      {
        "id": "speaker",
        "role": "Alarms"
      },
      {
        "id": "battery",
        "role": "Powers the pump"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      },
      {
        "id": "waterproofing",
        "role": "The sealed case"
      }
    ],
    "connections": [
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "microcontroller",
        "power"
      ],
      [
        "power_management",
        "electric_motor",
        "power"
      ],
      [
        "microcontroller",
        "firmware_basic",
        "command"
      ],
      [
        "microcontroller",
        "electric_motor",
        "data"
      ],
      [
        "electric_motor",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "lead_screw",
        "motion"
      ],
      [
        "lead_screw",
        "insulin_reservoir",
        "motion"
      ],
      [
        "insulin_reservoir",
        "infusion_tubing",
        "flow"
      ],
      [
        "infusion_tubing",
        "infusion_cannula",
        "flow"
      ],
      [
        "infusion_cannula",
        "adhesives",
        "mount"
      ],
      [
        "pressure_sensor",
        "insulin_reservoir",
        "mount"
      ],
      [
        "pressure_sensor",
        "microcontroller",
        "data"
      ],
      [
        "glucose_sensor",
        "bluetooth",
        "data"
      ],
      [
        "bluetooth",
        "antenna",
        "data"
      ],
      [
        "bluetooth",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "vibration_motor",
        "data"
      ],
      [
        "microcontroller",
        "speaker",
        "data"
      ],
      [
        "waterproofing",
        "insulin_reservoir",
        "mount"
      ],
      [
        "waterproofing",
        "battery",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Insulin pumps (UCSF Diabetes Teaching Center)",
        "url": "https://dtc.ucsf.edu/?p=1371"
      },
      {
        "title": "Insulin pumps (Cleveland Clinic)",
        "url": "https://my.clevelandclinic.org/health/treatments/9811-insulin-pumps"
      },
      {
        "title": "What is insulin pump technology? (Medtronic)",
        "url": "https://www.medtronic.com/en-ca/diabetes/what-is-diabetes/insulin-therapy/insulin-pump.html"
      }
    ]
  },
  {
    "domain": "medicine",
    "id": "hearing_aid",
    "name": "Hearing Aid",
    "icon": "👂",
    "story": "Makes sounds louder and clearer for the wearer.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "microphone",
        "role": "Front microphone picks up sound"
      },
      {
        "id": "directional_microphone",
        "role": "Rear microphone helps focus on speech"
      },
      {
        "id": "telecoil",
        "role": "Picks up hearing-loop sound"
      },
      {
        "id": "adc",
        "role": "Turns sound into numbers"
      },
      {
        "id": "digital_signal_processor",
        "role": "Shapes the sound for the wearer"
      },
      {
        "id": "firmware_basic",
        "role": "The wearer's programmed settings"
      },
      {
        "id": "dac",
        "role": "Turns numbers back into sound"
      },
      {
        "id": "amplifier",
        "role": "Drives the receiver"
      },
      {
        "id": "speaker",
        "role": "The receiver that plays into the ear"
      },
      {
        "id": "wax_guard",
        "role": "Keeps ear wax out"
      },
      {
        "id": "ear_dome",
        "role": "Soft tip in the ear canal"
      },
      {
        "id": "bluetooth",
        "role": "Streams sound from a phone"
      },
      {
        "id": "antenna",
        "role": "Sends and receives radio signals"
      },
      {
        "id": "push_button",
        "role": "Changes programme and volume"
      },
      {
        "id": "accelerometer",
        "role": "Senses taps and falls"
      },
      {
        "id": "battery",
        "role": "Rechargeable power"
      },
      {
        "id": "wireless_charging_coil",
        "role": "Charges in its case"
      },
      {
        "id": "power_management",
        "role": "Controls charging and power"
      },
      {
        "id": "hearing_aid_shell",
        "role": "The case that holds everything"
      },
      {
        "id": "waterproofing",
        "role": "Keeps sweat and moisture out"
      }
    ],
    "connections": [
      [
        "microphone",
        "adc",
        "data"
      ],
      [
        "directional_microphone",
        "adc",
        "data"
      ],
      [
        "telecoil",
        "adc",
        "data"
      ],
      [
        "adc",
        "digital_signal_processor",
        "data"
      ],
      [
        "digital_signal_processor",
        "firmware_basic",
        "command"
      ],
      [
        "digital_signal_processor",
        "dac",
        "data"
      ],
      [
        "dac",
        "amplifier",
        "data"
      ],
      [
        "amplifier",
        "speaker",
        "data"
      ],
      [
        "speaker",
        "wax_guard",
        "mount"
      ],
      [
        "wax_guard",
        "ear_dome",
        "mount"
      ],
      [
        "bluetooth",
        "digital_signal_processor",
        "data"
      ],
      [
        "bluetooth",
        "antenna",
        "data"
      ],
      [
        "push_button",
        "digital_signal_processor",
        "data"
      ],
      [
        "accelerometer",
        "digital_signal_processor",
        "data"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "wireless_charging_coil",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "digital_signal_processor",
        "power"
      ],
      [
        "power_management",
        "amplifier",
        "power"
      ],
      [
        "hearing_aid_shell",
        "battery",
        "mount"
      ],
      [
        "hearing_aid_shell",
        "microphone",
        "mount"
      ],
      [
        "hearing_aid_shell",
        "directional_microphone",
        "mount"
      ],
      [
        "hearing_aid_shell",
        "waterproofing",
        "mount"
      ],
      [
        "hearing_aid_shell",
        "push_button",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Hearing aids: how they work (US Food and Drug Administration)",
        "url": "https://www.fda.gov/medicaldevices/productsandmedicalprocedures/homehealthandconsumer/consumerproducts/hearingaids/ucm181470.htm"
      },
      {
        "title": "Hearing aid (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Hearing_aid"
      },
      {
        "title": "Integrated telecoil amplifier with signal processing (US patent 7,043,041)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7043041"
      }
    ]
  },
  {
    "domain": "space",
    "id": "satellite",
    "name": "Satellite",
    "icon": "🛰️",
    "story": "Orbits Earth and sends data down.",
    "parts": [
      {
        "id": "satellite_bus",
        "role": "The main body"
      },
      {
        "id": "solar_panels",
        "role": "Make electricity from sunlight"
      },
      {
        "id": "solar_array_drive",
        "role": "Turns the panels to the Sun"
      },
      {
        "id": "battery",
        "role": "Powers it in Earth's shadow"
      },
      {
        "id": "power_management",
        "role": "Controls and shares the power"
      },
      {
        "id": "cpu",
        "role": "The flight computer"
      },
      {
        "id": "star_tracker",
        "role": "Finds direction from the stars"
      },
      {
        "id": "sun_sensor",
        "role": "Finds the Sun"
      },
      {
        "id": "gyroscope",
        "role": "Senses turning"
      },
      {
        "id": "reaction_wheel",
        "role": "Turns the satellite without fuel"
      },
      {
        "id": "magnetorquer",
        "role": "Turns it using Earth's magnetic field"
      },
      {
        "id": "attitude_thrusters",
        "role": "Small jets for big turns and orbit changes"
      },
      {
        "id": "propellant_tank",
        "role": "Stores thruster fuel"
      },
      {
        "id": "telemetry_radio",
        "role": "Sends status and receives commands"
      },
      {
        "id": "antenna",
        "role": "Radio antenna"
      },
      {
        "id": "transponder",
        "role": "Relays signals (the payload)"
      },
      {
        "id": "parabolic_dish",
        "role": "High-gain antenna for the payload"
      },
      {
        "id": "ssd",
        "role": "Stores data"
      },
      {
        "id": "heat_pipe",
        "role": "Carries heat to the radiators"
      },
      {
        "id": "space_radiator",
        "role": "Sends heat into space"
      },
      {
        "id": "mli_blanket",
        "role": "Insulation blanket"
      },
      {
        "id": "wiringharness",
        "role": "Carries power and signals"
      }
    ],
    "connections": [
      [
        "satellite_bus",
        "solar_array_drive",
        "mount"
      ],
      [
        "solar_array_drive",
        "solar_panels",
        "motion"
      ],
      [
        "solar_panels",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "battery",
        "power"
      ],
      [
        "power_management",
        "wiringharness",
        "power"
      ],
      [
        "wiringharness",
        "cpu",
        "power"
      ],
      [
        "wiringharness",
        "transponder",
        "power"
      ],
      [
        "wiringharness",
        "reaction_wheel",
        "power"
      ],
      [
        "star_tracker",
        "cpu",
        "data"
      ],
      [
        "sun_sensor",
        "cpu",
        "data"
      ],
      [
        "gyroscope",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "reaction_wheel",
        "data"
      ],
      [
        "cpu",
        "magnetorquer",
        "data"
      ],
      [
        "cpu",
        "attitude_thrusters",
        "data"
      ],
      [
        "propellant_tank",
        "attitude_thrusters",
        "flow"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "cpu",
        "transponder",
        "data"
      ],
      [
        "transponder",
        "parabolic_dish",
        "data"
      ],
      [
        "cpu",
        "solar_array_drive",
        "data"
      ],
      [
        "transponder",
        "heat_pipe",
        "mount"
      ],
      [
        "heat_pipe",
        "space_radiator",
        "flow"
      ],
      [
        "satellite_bus",
        "space_radiator",
        "mount"
      ],
      [
        "satellite_bus",
        "mli_blanket",
        "mount"
      ],
      [
        "satellite_bus",
        "propellant_tank",
        "mount"
      ],
      [
        "satellite_bus",
        "parabolic_dish",
        "mount"
      ],
      [
        "satellite_bus",
        "star_tracker",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Basics of space flight: spacecraft subsystems (NASA)",
        "url": "https://science.nasa.gov/learn/basics-of-space-flight/chapter11-1/"
      },
      {
        "title": "Space systems engineering (Embry-Riddle open textbook)",
        "url": "https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/space-systems-engineering/"
      },
      {
        "title": "SPACE HAUC satellite subsystems (UMass Lowell)",
        "url": "https://www.uml.edu/research/locsst/research/spacehauc/subsystems.aspx"
      }
    ]
  },
  {
    "domain": "space",
    "id": "rocket",
    "name": "Rocket",
    "icon": "🚀",
    "story": "Carries cargo from Earth into space.",
    "parts": [
      {
        "id": "nose_cone",
        "role": "The payload fairing at the top"
      },
      {
        "id": "payload_bay",
        "role": "Carries the satellite"
      },
      {
        "id": "payload_adapter",
        "role": "Holds the satellite to the rocket"
      },
      {
        "id": "separation_system",
        "role": "Drops stages and releases the satellite"
      },
      {
        "id": "airframe_tube",
        "role": "The rocket body"
      },
      {
        "id": "interstage",
        "role": "Joins the stages"
      },
      {
        "id": "fuel_tank",
        "role": "Holds the fuel"
      },
      {
        "id": "oxidizer_tank",
        "role": "Holds the liquid oxygen"
      },
      {
        "id": "pressurant_tank",
        "role": "Helium that pressurises the tanks"
      },
      {
        "id": "turbopump",
        "role": "Forces propellants into the engine"
      },
      {
        "id": "rocket_engines",
        "role": "Burn the propellants"
      },
      {
        "id": "igniter",
        "role": "Starts the engine"
      },
      {
        "id": "rocket_nozzle",
        "role": "Speeds up the exhaust"
      },
      {
        "id": "gimbal",
        "role": "Lets the engine tilt"
      },
      {
        "id": "thrust_vector_actuator",
        "role": "Tilts the engine to steer"
      },
      {
        "id": "fins",
        "role": "Steer and steady the rocket in air"
      },
      {
        "id": "cpu",
        "role": "The flight computer"
      },
      {
        "id": "gyroscope",
        "role": "Senses rotation"
      },
      {
        "id": "accelerometer",
        "role": "Senses speed changes"
      },
      {
        "id": "gps",
        "role": "Finds the position"
      },
      {
        "id": "telemetry_radio",
        "role": "Talks to mission control"
      },
      {
        "id": "antenna",
        "role": "Radio antenna"
      },
      {
        "id": "battery",
        "role": "Powers the electronics"
      },
      {
        "id": "wiringharness",
        "role": "Carries power and signals"
      }
    ],
    "connections": [
      [
        "nose_cone",
        "payload_bay",
        "mount"
      ],
      [
        "payload_bay",
        "payload_adapter",
        "mount"
      ],
      [
        "payload_adapter",
        "separation_system",
        "mount"
      ],
      [
        "airframe_tube",
        "payload_adapter",
        "mount"
      ],
      [
        "airframe_tube",
        "interstage",
        "mount"
      ],
      [
        "airframe_tube",
        "fuel_tank",
        "mount"
      ],
      [
        "airframe_tube",
        "oxidizer_tank",
        "mount"
      ],
      [
        "airframe_tube",
        "fins",
        "mount"
      ],
      [
        "pressurant_tank",
        "fuel_tank",
        "flow"
      ],
      [
        "pressurant_tank",
        "oxidizer_tank",
        "flow"
      ],
      [
        "fuel_tank",
        "turbopump",
        "flow"
      ],
      [
        "oxidizer_tank",
        "turbopump",
        "flow"
      ],
      [
        "turbopump",
        "rocket_engines",
        "flow"
      ],
      [
        "igniter",
        "rocket_engines",
        "mount"
      ],
      [
        "rocket_engines",
        "rocket_nozzle",
        "flow"
      ],
      [
        "gimbal",
        "rocket_engines",
        "mount"
      ],
      [
        "thrust_vector_actuator",
        "gimbal",
        "motion"
      ],
      [
        "airframe_tube",
        "gimbal",
        "mount"
      ],
      [
        "cpu",
        "thrust_vector_actuator",
        "data"
      ],
      [
        "cpu",
        "fins",
        "data"
      ],
      [
        "gyroscope",
        "cpu",
        "data"
      ],
      [
        "accelerometer",
        "cpu",
        "data"
      ],
      [
        "gps",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "cpu",
        "separation_system",
        "data"
      ],
      [
        "cpu",
        "igniter",
        "data"
      ],
      [
        "battery",
        "wiringharness",
        "power"
      ],
      [
        "wiringharness",
        "cpu",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Rocket parts (NASA Glenn Research Center)",
        "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-parts"
      },
      {
        "title": "Rocket propulsion system (NASA Glenn Research Center)",
        "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/propulsion-system"
      },
      {
        "title": "What are the components of a rocket? (Smithsonian)",
        "url": "https://howthingsfly.si.edu/ask-an-explainer/what-are-components-rocket-and-what-are-their-jobs"
      }
    ]
  },
  {
    "domain": "space",
    "id": "space_rover",
    "name": "Space Rover",
    "icon": "🛞",
    "story": "Explores planets with wheels, cameras and a robotic arm.",
    "parts": [
      {
        "id": "rover_body",
        "role": "The warm box that protects the electronics"
      },
      {
        "id": "nuclear_battery",
        "role": "The nuclear power source (MMRTG)"
      },
      {
        "id": "battery",
        "role": "Rechargeable batteries for busy times"
      },
      {
        "id": "power_management",
        "role": "Shares out the power"
      },
      {
        "id": "cpu",
        "role": "The rover's computer brain"
      },
      {
        "id": "cooling_systems",
        "role": "Fluid loop that moves heat around"
      },
      {
        "id": "rocker_bogie",
        "role": "Suspension that climbs rocks"
      },
      {
        "id": "wheels",
        "role": "Six aluminium wheels"
      },
      {
        "id": "electric_motor",
        "role": "Drives each wheel"
      },
      {
        "id": "steering",
        "role": "Steering motors on the corner wheels"
      },
      {
        "id": "robotic_arm",
        "role": "Reaches out to rocks"
      },
      {
        "id": "rock_drill",
        "role": "Drills rock cores"
      },
      {
        "id": "sample_cache",
        "role": "Stores the samples"
      },
      {
        "id": "remote_sensing_mast",
        "role": "The rover's head"
      },
      {
        "id": "camera",
        "role": "Cameras for driving and science"
      },
      {
        "id": "laser_spectrometer",
        "role": "Studies rocks with a laser"
      },
      {
        "id": "microphone",
        "role": "Records the sounds of Mars"
      },
      {
        "id": "temperature_sensor",
        "role": "Weather sensors"
      },
      {
        "id": "accelerometer",
        "role": "Senses tilt and movement"
      },
      {
        "id": "autonomous_navigation",
        "role": "Self-driving software"
      },
      {
        "id": "telemetry_radio",
        "role": "Radio to orbiters"
      },
      {
        "id": "antenna",
        "role": "UHF antenna"
      },
      {
        "id": "parabolic_dish",
        "role": "High-gain antenna to Earth"
      }
    ],
    "connections": [
      [
        "rover_body",
        "cpu",
        "mount"
      ],
      [
        "rover_body",
        "battery",
        "mount"
      ],
      [
        "rover_body",
        "nuclear_battery",
        "mount"
      ],
      [
        "nuclear_battery",
        "power_management",
        "power"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "cpu",
        "power"
      ],
      [
        "power_management",
        "electric_motor",
        "power"
      ],
      [
        "nuclear_battery",
        "cooling_systems",
        "flow"
      ],
      [
        "cooling_systems",
        "rover_body",
        "flow"
      ],
      [
        "rover_body",
        "rocker_bogie",
        "mount"
      ],
      [
        "rocker_bogie",
        "wheels",
        "mount"
      ],
      [
        "electric_motor",
        "wheels",
        "motion"
      ],
      [
        "steering",
        "wheels",
        "motion"
      ],
      [
        "cpu",
        "electric_motor",
        "data"
      ],
      [
        "cpu",
        "steering",
        "data"
      ],
      [
        "rover_body",
        "robotic_arm",
        "mount"
      ],
      [
        "robotic_arm",
        "rock_drill",
        "mount"
      ],
      [
        "rock_drill",
        "sample_cache",
        "motion"
      ],
      [
        "cpu",
        "robotic_arm",
        "data"
      ],
      [
        "rover_body",
        "remote_sensing_mast",
        "mount"
      ],
      [
        "remote_sensing_mast",
        "camera",
        "mount"
      ],
      [
        "remote_sensing_mast",
        "laser_spectrometer",
        "mount"
      ],
      [
        "remote_sensing_mast",
        "microphone",
        "mount"
      ],
      [
        "camera",
        "cpu",
        "data"
      ],
      [
        "laser_spectrometer",
        "cpu",
        "data"
      ],
      [
        "microphone",
        "cpu",
        "data"
      ],
      [
        "temperature_sensor",
        "cpu",
        "data"
      ],
      [
        "accelerometer",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "autonomous_navigation",
        "command"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "cpu",
        "parabolic_dish",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Perseverance rover components (NASA Science)",
        "url": "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/"
      },
      {
        "title": "Perseverance rover press kit (NASA JPL)",
        "url": "https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/spacecraft/perseverance_rover"
      },
      {
        "title": "Perseverance power system (NASA JPL)",
        "url": "https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/spacecraft/power"
      }
    ]
  },
  {
    "domain": "space",
    "id": "space_telescope",
    "name": "Space Telescope",
    "icon": "🔭",
    "story": "Sees distant galaxies above the blur of the atmosphere.",
    "parts": [
      {
        "id": "aluminum",
        "role": "The outer shell"
      },
      {
        "id": "aperture_door",
        "role": "Closes to protect the optics"
      },
      {
        "id": "light_baffle",
        "role": "Blocks stray light"
      },
      {
        "id": "metering_truss",
        "role": "Keeps the mirrors aligned"
      },
      {
        "id": "optical_mirror",
        "role": "The large primary mirror"
      },
      {
        "id": "secondary_mirror",
        "role": "Sends light to the instruments"
      },
      {
        "id": "camera",
        "role": "Wide-field camera"
      },
      {
        "id": "spectrograph",
        "role": "Splits light into colours"
      },
      {
        "id": "fine_guidance_sensor",
        "role": "Locks onto the target"
      },
      {
        "id": "gyroscope",
        "role": "Senses turning"
      },
      {
        "id": "star_tracker",
        "role": "Finds direction from the stars"
      },
      {
        "id": "reaction_wheel",
        "role": "Turns the telescope"
      },
      {
        "id": "magnetorquer",
        "role": "Unloads the reaction wheels"
      },
      {
        "id": "cpu",
        "role": "The main computer"
      },
      {
        "id": "ssd",
        "role": "Stores images until downlink"
      },
      {
        "id": "telemetry_radio",
        "role": "Sends data to Earth"
      },
      {
        "id": "antenna",
        "role": "High-gain antenna"
      },
      {
        "id": "solar_panels",
        "role": "Make electricity"
      },
      {
        "id": "battery",
        "role": "Powers it in Earth's shadow"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      },
      {
        "id": "mli_blanket",
        "role": "Insulation blanket"
      }
    ],
    "connections": [
      [
        "aluminum",
        "aperture_door",
        "mount"
      ],
      [
        "aluminum",
        "light_baffle",
        "mount"
      ],
      [
        "aluminum",
        "metering_truss",
        "mount"
      ],
      [
        "metering_truss",
        "optical_mirror",
        "mount"
      ],
      [
        "metering_truss",
        "secondary_mirror",
        "mount"
      ],
      [
        "metering_truss",
        "camera",
        "mount"
      ],
      [
        "metering_truss",
        "spectrograph",
        "mount"
      ],
      [
        "metering_truss",
        "fine_guidance_sensor",
        "mount"
      ],
      [
        "camera",
        "cpu",
        "data"
      ],
      [
        "spectrograph",
        "cpu",
        "data"
      ],
      [
        "fine_guidance_sensor",
        "cpu",
        "data"
      ],
      [
        "gyroscope",
        "cpu",
        "data"
      ],
      [
        "star_tracker",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "reaction_wheel",
        "data"
      ],
      [
        "cpu",
        "magnetorquer",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "cpu",
        "aperture_door",
        "data"
      ],
      [
        "solar_panels",
        "power_management",
        "power"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "cpu",
        "power"
      ],
      [
        "power_management",
        "reaction_wheel",
        "power"
      ],
      [
        "aluminum",
        "solar_panels",
        "mount"
      ],
      [
        "aluminum",
        "mli_blanket",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Hubble observatory design (NASA Science)",
        "url": "https://science.nasa.gov/mission/hubble/observatory/design"
      },
      {
        "title": "Hubble Space Telescope overview fact sheet (NASA)",
        "url": "https://science.nasa.gov/wp-content/uploads/2023/04/hst_overview_fact_sheet.pdf"
      },
      {
        "title": "Hubble Space Telescope parts and instruments (NASA Goddard)",
        "url": "https://lhea.gsfc.nasa.gov/archive/sm3a/classrm-parts.html"
      }
    ]
  },
  {
    "domain": "space",
    "id": "space_station",
    "name": "Space Station",
    "icon": "🛸",
    "story": "A home where people live and work in orbit.",
    "parts": [
      {
        "id": "pressurized_module",
        "role": "Airtight rooms to live and work in"
      },
      {
        "id": "docking_port",
        "role": "Where visiting ships join"
      },
      {
        "id": "airlock",
        "role": "The door for spacewalks"
      },
      {
        "id": "integrated_truss",
        "role": "The backbone"
      },
      {
        "id": "solar_panels",
        "role": "Huge solar arrays"
      },
      {
        "id": "solar_array_drive",
        "role": "Rotating joints that follow the Sun"
      },
      {
        "id": "battery",
        "role": "Power in Earth's shadow"
      },
      {
        "id": "power_management",
        "role": "Shares the power"
      },
      {
        "id": "space_radiator",
        "role": "Sends heat into space"
      },
      {
        "id": "cooling_systems",
        "role": "Coolant loops"
      },
      {
        "id": "life_support",
        "role": "Makes and cleans the air"
      },
      {
        "id": "water_recovery_system",
        "role": "Recycles water"
      },
      {
        "id": "co2_scrubber",
        "role": "Removes carbon dioxide"
      },
      {
        "id": "crew_quarters",
        "role": "Where astronauts sleep"
      },
      {
        "id": "robotic_arm",
        "role": "The station's big robot arm"
      },
      {
        "id": "cpu",
        "role": "Station computers"
      },
      {
        "id": "control_moment_gyroscope",
        "role": "Turns the station without fuel"
      },
      {
        "id": "attitude_thrusters",
        "role": "Raise the orbit"
      },
      {
        "id": "propellant_tank",
        "role": "Thruster fuel"
      },
      {
        "id": "telemetry_radio",
        "role": "Links to mission control"
      },
      {
        "id": "parabolic_dish",
        "role": "High-speed antenna"
      },
      {
        "id": "camera",
        "role": "Outside and inside cameras"
      },
      {
        "id": "mli_blanket",
        "role": "Insulation"
      },
      {
        "id": "debris_shield",
        "role": "Protects against space debris"
      }
    ],
    "connections": [
      [
        "pressurized_module",
        "docking_port",
        "mount"
      ],
      [
        "pressurized_module",
        "airlock",
        "mount"
      ],
      [
        "pressurized_module",
        "integrated_truss",
        "mount"
      ],
      [
        "integrated_truss",
        "solar_array_drive",
        "mount"
      ],
      [
        "solar_array_drive",
        "solar_panels",
        "motion"
      ],
      [
        "solar_panels",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "battery",
        "power"
      ],
      [
        "power_management",
        "life_support",
        "power"
      ],
      [
        "power_management",
        "cpu",
        "power"
      ],
      [
        "power_management",
        "robotic_arm",
        "power"
      ],
      [
        "cooling_systems",
        "space_radiator",
        "flow"
      ],
      [
        "integrated_truss",
        "space_radiator",
        "mount"
      ],
      [
        "pressurized_module",
        "cooling_systems",
        "mount"
      ],
      [
        "life_support",
        "water_recovery_system",
        "flow"
      ],
      [
        "life_support",
        "co2_scrubber",
        "flow"
      ],
      [
        "pressurized_module",
        "life_support",
        "mount"
      ],
      [
        "pressurized_module",
        "crew_quarters",
        "mount"
      ],
      [
        "pressurized_module",
        "cpu",
        "mount"
      ],
      [
        "integrated_truss",
        "robotic_arm",
        "mount"
      ],
      [
        "cpu",
        "robotic_arm",
        "data"
      ],
      [
        "cpu",
        "life_support",
        "data"
      ],
      [
        "integrated_truss",
        "control_moment_gyroscope",
        "mount"
      ],
      [
        "cpu",
        "control_moment_gyroscope",
        "data"
      ],
      [
        "cpu",
        "attitude_thrusters",
        "data"
      ],
      [
        "propellant_tank",
        "attitude_thrusters",
        "flow"
      ],
      [
        "pressurized_module",
        "propellant_tank",
        "mount"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "parabolic_dish",
        "data"
      ],
      [
        "cpu",
        "camera",
        "data"
      ],
      [
        "pressurized_module",
        "mli_blanket",
        "mount"
      ],
      [
        "pressurized_module",
        "debris_shield",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "International Space Station (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/International_Space_Station"
      },
      {
        "title": "Integrated Truss Structure (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Integrated_Truss_Structure"
      },
      {
        "title": "International Space Station guide: systems (NASA, archived)",
        "url": "https://webarchive.library.unt.edu/eot2008/20080917150037/http://www.nasa.gov/pdf/167129main_Systems.pdf"
      }
    ]
  },
  {
    "domain": "space",
    "id": "weather_satellite",
    "name": "Weather Satellite",
    "icon": "🌦️",
    "story": "Watches clouds and storms from space.",
    "parts": [
      {
        "id": "satellite_bus",
        "role": "The main body"
      },
      {
        "id": "solar_panels",
        "role": "Make electricity"
      },
      {
        "id": "solar_array_drive",
        "role": "Turns the panels to the Sun"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      },
      {
        "id": "cpu",
        "role": "Command and data computer"
      },
      {
        "id": "stable_pointing_platform",
        "role": "Holds the Earth instruments steady"
      },
      {
        "id": "weather_imager",
        "role": "Photographs clouds and storms"
      },
      {
        "id": "cryocooler",
        "role": "Keeps the imager's detectors cold"
      },
      {
        "id": "lightning_mapper",
        "role": "Detects lightning"
      },
      {
        "id": "solar_imager",
        "role": "Watches the Sun"
      },
      {
        "id": "magnetometer_boom",
        "role": "Holds the magnetometer away"
      },
      {
        "id": "magnetometer",
        "role": "Measures magnetic fields"
      },
      {
        "id": "particle_sensor",
        "role": "Counts space particles"
      },
      {
        "id": "star_tracker",
        "role": "Finds direction from the stars"
      },
      {
        "id": "gyroscope",
        "role": "Senses turning"
      },
      {
        "id": "reaction_wheel",
        "role": "Points the satellite"
      },
      {
        "id": "attitude_thrusters",
        "role": "Keep it in position"
      },
      {
        "id": "propellant_tank",
        "role": "Thruster fuel"
      },
      {
        "id": "telemetry_radio",
        "role": "Talks to ground control"
      },
      {
        "id": "antenna",
        "role": "Radio antennas"
      },
      {
        "id": "parabolic_dish",
        "role": "Sends weather data down"
      },
      {
        "id": "mli_blanket",
        "role": "Insulation"
      }
    ],
    "connections": [
      [
        "satellite_bus",
        "solar_array_drive",
        "mount"
      ],
      [
        "solar_array_drive",
        "solar_panels",
        "motion"
      ],
      [
        "solar_panels",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "battery",
        "power"
      ],
      [
        "power_management",
        "cpu",
        "power"
      ],
      [
        "satellite_bus",
        "stable_pointing_platform",
        "mount"
      ],
      [
        "stable_pointing_platform",
        "weather_imager",
        "mount"
      ],
      [
        "stable_pointing_platform",
        "lightning_mapper",
        "mount"
      ],
      [
        "cryocooler",
        "weather_imager",
        "flow"
      ],
      [
        "solar_array_drive",
        "solar_imager",
        "mount"
      ],
      [
        "satellite_bus",
        "magnetometer_boom",
        "mount"
      ],
      [
        "magnetometer_boom",
        "magnetometer",
        "mount"
      ],
      [
        "satellite_bus",
        "particle_sensor",
        "mount"
      ],
      [
        "weather_imager",
        "cpu",
        "data"
      ],
      [
        "lightning_mapper",
        "cpu",
        "data"
      ],
      [
        "solar_imager",
        "cpu",
        "data"
      ],
      [
        "magnetometer",
        "cpu",
        "data"
      ],
      [
        "particle_sensor",
        "cpu",
        "data"
      ],
      [
        "star_tracker",
        "cpu",
        "data"
      ],
      [
        "gyroscope",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "reaction_wheel",
        "data"
      ],
      [
        "cpu",
        "attitude_thrusters",
        "data"
      ],
      [
        "propellant_tank",
        "attitude_thrusters",
        "flow"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "cpu",
        "parabolic_dish",
        "data"
      ],
      [
        "satellite_bus",
        "mli_blanket",
        "mount"
      ],
      [
        "satellite_bus",
        "propellant_tank",
        "mount"
      ],
      [
        "satellite_bus",
        "star_tracker",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "GOES-R series spacecraft and instruments (NOAA)",
        "url": "https://www.nesdis.noaa.gov/our-satellites/currently-flying/goes-east-west/goes-r-series-spacecraft-instruments"
      },
      {
        "title": "GOES-U spacecraft infographic (NOAA)",
        "url": "https://goes-r.noaa.gov/downloads/mission/spacecraft/GOES-U_Spacecraft_Infographic.pdf"
      },
      {
        "title": "GOES-R mission overview (NOAA)",
        "url": "https://goes-r.gov/mission/mission.html"
      }
    ]
  },
  {
    "domain": "energy",
    "id": "solar_home",
    "name": "Rooftop Solar System",
    "icon": "☀️",
    "story": "Turns sunlight into electricity for a home.",
    "parts": [
      {
        "id": "solar_panels",
        "role": "Turn sunlight into electricity"
      },
      {
        "id": "glass_panel",
        "role": "Toughened glass on each panel"
      },
      {
        "id": "solar_racking",
        "role": "Holds panels on the roof"
      },
      {
        "id": "power_optimizer",
        "role": "Gets the most from each panel"
      },
      {
        "id": "copper_wire",
        "role": "Carries the current"
      },
      {
        "id": "combiner_box",
        "role": "Joins panel strings"
      },
      {
        "id": "surge_protector",
        "role": "Protects against lightning"
      },
      {
        "id": "rapid_shutdown_switch",
        "role": "Makes the roof wiring safe fast"
      },
      {
        "id": "dc_disconnect",
        "role": "Switches off the panels"
      },
      {
        "id": "charge_controller",
        "role": "Charges the battery safely"
      },
      {
        "id": "battery",
        "role": "Stores spare energy"
      },
      {
        "id": "bms",
        "role": "Protects the battery"
      },
      {
        "id": "inverter",
        "role": "Turns DC into AC"
      },
      {
        "id": "ac_disconnect",
        "role": "Switches off the solar system"
      },
      {
        "id": "circuit_breaker",
        "role": "Protects the solar circuit"
      },
      {
        "id": "breaker_panel",
        "role": "Shares power around the home"
      },
      {
        "id": "smart_meter",
        "role": "The net meter"
      },
      {
        "id": "microcontroller",
        "role": "The system monitor"
      },
      {
        "id": "wifi",
        "role": "Sends data to an app"
      },
      {
        "id": "ground_rod",
        "role": "Safe path to the earth"
      }
    ],
    "connections": [
      [
        "solar_racking",
        "solar_panels",
        "mount"
      ],
      [
        "glass_panel",
        "solar_panels",
        "mount"
      ],
      [
        "solar_panels",
        "power_optimizer",
        "power"
      ],
      [
        "power_optimizer",
        "copper_wire",
        "power"
      ],
      [
        "copper_wire",
        "combiner_box",
        "power"
      ],
      [
        "combiner_box",
        "surge_protector",
        "power"
      ],
      [
        "combiner_box",
        "rapid_shutdown_switch",
        "power"
      ],
      [
        "rapid_shutdown_switch",
        "dc_disconnect",
        "power"
      ],
      [
        "dc_disconnect",
        "inverter",
        "power"
      ],
      [
        "dc_disconnect",
        "charge_controller",
        "power"
      ],
      [
        "charge_controller",
        "battery",
        "power"
      ],
      [
        "battery",
        "bms",
        "data"
      ],
      [
        "battery",
        "inverter",
        "power"
      ],
      [
        "inverter",
        "ac_disconnect",
        "power"
      ],
      [
        "ac_disconnect",
        "circuit_breaker",
        "power"
      ],
      [
        "circuit_breaker",
        "breaker_panel",
        "mount"
      ],
      [
        "breaker_panel",
        "smart_meter",
        "power"
      ],
      [
        "inverter",
        "microcontroller",
        "data"
      ],
      [
        "smart_meter",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ],
      [
        "ground_rod",
        "solar_racking",
        "mount"
      ],
      [
        "ground_rod",
        "breaker_panel",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Solar photovoltaic system components (University of Arizona Extension)",
        "url": "https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1742-2018.pdf"
      },
      {
        "title": "Installing rooftop PV (Fine Homebuilding)",
        "url": "https://www.finehomebuilding.com/project-guides/energy-retrofit/installing-rooftop-pv"
      },
      {
        "title": "Photovoltaic energy systems for homes (Extension)",
        "url": "https://home-energy.extension.org/photovoltaic-energy-systems-for-homes"
      }
    ]
  },
  {
    "domain": "energy",
    "id": "wind_turbine_plant",
    "name": "Wind Turbine",
    "icon": "🌬️",
    "story": "Turns wind into electricity.",
    "parts": [
      {
        "id": "concrete",
        "role": "The foundation"
      },
      {
        "id": "steel",
        "role": "The tubular steel tower"
      },
      {
        "id": "yaw_drive",
        "role": "Turns the nacelle into the wind"
      },
      {
        "id": "nacelle",
        "role": "Houses the machinery"
      },
      {
        "id": "turbine_blades",
        "role": "Catch the wind"
      },
      {
        "id": "rotor_hub",
        "role": "Holds the blades"
      },
      {
        "id": "pitch_system",
        "role": "Twists the blades"
      },
      {
        "id": "main_shaft",
        "role": "Carries the rotor's force"
      },
      {
        "id": "gearbox",
        "role": "Speeds up the rotation"
      },
      {
        "id": "brakes",
        "role": "Stop the rotor safely"
      },
      {
        "id": "electric_generator",
        "role": "Makes electricity"
      },
      {
        "id": "anemometer",
        "role": "Measures wind speed"
      },
      {
        "id": "wind_vane",
        "role": "Measures wind direction"
      },
      {
        "id": "microcontroller",
        "role": "The turbine controller"
      },
      {
        "id": "power_converter",
        "role": "Matches power to the grid"
      },
      {
        "id": "copper_wire",
        "role": "Power cables down the tower"
      },
      {
        "id": "transformer",
        "role": "Raises the voltage"
      },
      {
        "id": "circuit_breaker",
        "role": "Protects against faults"
      },
      {
        "id": "cooling_systems",
        "role": "Cools the generator and gearbox"
      },
      {
        "id": "lightning_protection",
        "role": "Carries lightning to the ground"
      },
      {
        "id": "optical_fiber",
        "role": "Links to the control centre"
      }
    ],
    "connections": [
      [
        "concrete",
        "steel",
        "mount"
      ],
      [
        "steel",
        "yaw_drive",
        "mount"
      ],
      [
        "yaw_drive",
        "nacelle",
        "motion"
      ],
      [
        "nacelle",
        "main_shaft",
        "mount"
      ],
      [
        "nacelle",
        "microcontroller",
        "mount"
      ],
      [
        "nacelle",
        "anemometer",
        "mount"
      ],
      [
        "nacelle",
        "wind_vane",
        "mount"
      ],
      [
        "nacelle",
        "cooling_systems",
        "mount"
      ],
      [
        "rotor_hub",
        "turbine_blades",
        "mount"
      ],
      [
        "rotor_hub",
        "pitch_system",
        "mount"
      ],
      [
        "pitch_system",
        "turbine_blades",
        "motion"
      ],
      [
        "rotor_hub",
        "main_shaft",
        "motion"
      ],
      [
        "main_shaft",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "electric_generator",
        "motion"
      ],
      [
        "brakes",
        "gearbox",
        "motion"
      ],
      [
        "anemometer",
        "microcontroller",
        "data"
      ],
      [
        "wind_vane",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "pitch_system",
        "data"
      ],
      [
        "microcontroller",
        "yaw_drive",
        "data"
      ],
      [
        "microcontroller",
        "brakes",
        "data"
      ],
      [
        "microcontroller",
        "optical_fiber",
        "data"
      ],
      [
        "electric_generator",
        "power_converter",
        "power"
      ],
      [
        "power_converter",
        "copper_wire",
        "power"
      ],
      [
        "copper_wire",
        "transformer",
        "power"
      ],
      [
        "transformer",
        "circuit_breaker",
        "power"
      ],
      [
        "cooling_systems",
        "electric_generator",
        "flow"
      ],
      [
        "turbine_blades",
        "lightning_protection",
        "mount"
      ],
      [
        "lightning_protection",
        "concrete",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "How a wind turbine works (US Department of Energy)",
        "url": "https://www.energy.gov/eere/wind/inside-wind-turbine-0"
      },
      {
        "title": "Explore a wind turbine (US Department of Energy)",
        "url": "https://www.energy.gov/cmei/systems/explore-wind-turbine-text-version"
      }
    ]
  },
  {
    "domain": "energy",
    "id": "hydro_dam",
    "name": "Hydroelectric Dam",
    "icon": "🌊",
    "story": "Makes electricity from flowing water.",
    "parts": [
      {
        "id": "reservoir",
        "role": "Stores the water"
      },
      {
        "id": "concrete",
        "role": "The dam wall"
      },
      {
        "id": "spillway",
        "role": "Lets flood water pass safely"
      },
      {
        "id": "trash_rack",
        "role": "Stops debris"
      },
      {
        "id": "intake_gate",
        "role": "Opens and closes the intake"
      },
      {
        "id": "penstock",
        "role": "Carries water down to the turbine"
      },
      {
        "id": "main_inlet_valve",
        "role": "Shuts off the turbine"
      },
      {
        "id": "scroll_case",
        "role": "Spreads water around the turbine"
      },
      {
        "id": "wicket_gates",
        "role": "Control the water flow"
      },
      {
        "id": "governor",
        "role": "Keeps the speed steady"
      },
      {
        "id": "hydro_turbine",
        "role": "Spun by the water"
      },
      {
        "id": "main_shaft",
        "role": "Joins turbine and generator"
      },
      {
        "id": "electric_generator",
        "role": "Makes electricity"
      },
      {
        "id": "exciter",
        "role": "Powers the generator's magnets"
      },
      {
        "id": "cooling_systems",
        "role": "Cools the generator"
      },
      {
        "id": "draft_tube",
        "role": "Carries water away"
      },
      {
        "id": "tailrace",
        "role": "Returns water to the river"
      },
      {
        "id": "transformer",
        "role": "Raises the voltage"
      },
      {
        "id": "circuit_breaker",
        "role": "Protects the power line"
      },
      {
        "id": "copper_wire",
        "role": "Power lines to the grid"
      },
      {
        "id": "microcontroller",
        "role": "The control room system"
      },
      {
        "id": "pressure_sensor",
        "role": "Measures the water level"
      }
    ],
    "connections": [
      [
        "concrete",
        "reservoir",
        "mount"
      ],
      [
        "concrete",
        "spillway",
        "mount"
      ],
      [
        "concrete",
        "intake_gate",
        "mount"
      ],
      [
        "reservoir",
        "spillway",
        "flow"
      ],
      [
        "reservoir",
        "trash_rack",
        "flow"
      ],
      [
        "trash_rack",
        "intake_gate",
        "flow"
      ],
      [
        "intake_gate",
        "penstock",
        "flow"
      ],
      [
        "penstock",
        "main_inlet_valve",
        "flow"
      ],
      [
        "main_inlet_valve",
        "scroll_case",
        "flow"
      ],
      [
        "scroll_case",
        "wicket_gates",
        "flow"
      ],
      [
        "wicket_gates",
        "hydro_turbine",
        "flow"
      ],
      [
        "hydro_turbine",
        "draft_tube",
        "flow"
      ],
      [
        "draft_tube",
        "tailrace",
        "flow"
      ],
      [
        "governor",
        "wicket_gates",
        "motion"
      ],
      [
        "hydro_turbine",
        "main_shaft",
        "motion"
      ],
      [
        "main_shaft",
        "electric_generator",
        "motion"
      ],
      [
        "exciter",
        "electric_generator",
        "power"
      ],
      [
        "cooling_systems",
        "electric_generator",
        "flow"
      ],
      [
        "electric_generator",
        "transformer",
        "power"
      ],
      [
        "transformer",
        "circuit_breaker",
        "power"
      ],
      [
        "circuit_breaker",
        "copper_wire",
        "power"
      ],
      [
        "microcontroller",
        "governor",
        "data"
      ],
      [
        "microcontroller",
        "intake_gate",
        "data"
      ],
      [
        "microcontroller",
        "circuit_breaker",
        "data"
      ],
      [
        "reservoir",
        "pressure_sensor",
        "mount"
      ],
      [
        "pressure_sensor",
        "microcontroller",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Hydropower plant components and functions (The Constructor)",
        "url": "https://theconstructor.org/structures/hydropower-plant-components-functions/19705/"
      },
      {
        "title": "Cross section of a hydroelectric power plant (Visual Dictionary)",
        "url": "https://visualdictionaryonline.com/energy/hydroelectricity/hydroelectric-complex/cross-section-hydroelectric-power-plant.php"
      },
      {
        "title": "Glossary of hydropower terms (US Department of Energy, archived)",
        "url": "https://webarchive.library.unt.edu/web/20161228074400/https://energy.gov/eere/water/glossary-hydropower-terms"
      }
    ]
  },
  {
    "domain": "energy",
    "id": "fuel_cell_car",
    "name": "Hydrogen Fuel Cell Car",
    "icon": "💧",
    "story": "Makes electricity from hydrogen and only releases water.",
    "parts": [
      {
        "id": "hydrogen_filler",
        "role": "Where hydrogen is filled"
      },
      {
        "id": "hydrogen_tanks",
        "role": "Store hydrogen at high pressure"
      },
      {
        "id": "pressure_regulator",
        "role": "Lowers the hydrogen pressure"
      },
      {
        "id": "hydrogen_leak_sensor",
        "role": "Detects leaks"
      },
      {
        "id": "fuel_cells",
        "role": "The fuel cell stack makes electricity"
      },
      {
        "id": "air_compressor",
        "role": "Supplies oxygen from the air"
      },
      {
        "id": "water_outlet",
        "role": "Lets out the water"
      },
      {
        "id": "cooling_systems",
        "role": "Cools the fuel cell"
      },
      {
        "id": "radiator",
        "role": "Releases the heat"
      },
      {
        "id": "dc_dc_converter",
        "role": "Boosts the fuel cell voltage"
      },
      {
        "id": "traction_inverter",
        "role": "Drives the motor"
      },
      {
        "id": "electric_motor",
        "role": "Turns the wheels"
      },
      {
        "id": "gearbox",
        "role": "Single-speed transmission"
      },
      {
        "id": "differential",
        "role": "Lets wheels turn at different speeds"
      },
      {
        "id": "wheels",
        "role": "Carry the car"
      },
      {
        "id": "tyres",
        "role": "Grip the road"
      },
      {
        "id": "battery",
        "role": "Stores braking energy"
      },
      {
        "id": "bms",
        "role": "Protects the battery"
      },
      {
        "id": "aux_battery",
        "role": "Powers the small electronics"
      },
      {
        "id": "brakes",
        "role": "Stop the car"
      },
      {
        "id": "microcontroller",
        "role": "The vehicle control unit"
      },
      {
        "id": "steering",
        "role": "Turns the front wheels"
      },
      {
        "id": "chassisframe",
        "role": "The car body"
      },
      {
        "id": "instrument_cluster",
        "role": "Shows speed and hydrogen level"
      }
    ],
    "connections": [
      [
        "hydrogen_filler",
        "hydrogen_tanks",
        "flow"
      ],
      [
        "hydrogen_tanks",
        "pressure_regulator",
        "flow"
      ],
      [
        "pressure_regulator",
        "fuel_cells",
        "flow"
      ],
      [
        "air_compressor",
        "fuel_cells",
        "flow"
      ],
      [
        "fuel_cells",
        "water_outlet",
        "flow"
      ],
      [
        "cooling_systems",
        "fuel_cells",
        "flow"
      ],
      [
        "cooling_systems",
        "radiator",
        "flow"
      ],
      [
        "fuel_cells",
        "dc_dc_converter",
        "power"
      ],
      [
        "dc_dc_converter",
        "traction_inverter",
        "power"
      ],
      [
        "battery",
        "traction_inverter",
        "power"
      ],
      [
        "battery",
        "bms",
        "data"
      ],
      [
        "traction_inverter",
        "electric_motor",
        "power"
      ],
      [
        "electric_motor",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "differential",
        "motion"
      ],
      [
        "differential",
        "wheels",
        "motion"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "steering",
        "wheels",
        "motion"
      ],
      [
        "dc_dc_converter",
        "aux_battery",
        "power"
      ],
      [
        "aux_battery",
        "microcontroller",
        "power"
      ],
      [
        "microcontroller",
        "traction_inverter",
        "data"
      ],
      [
        "microcontroller",
        "air_compressor",
        "data"
      ],
      [
        "hydrogen_leak_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "instrument_cluster",
        "data"
      ],
      [
        "chassisframe",
        "hydrogen_tanks",
        "mount"
      ],
      [
        "chassisframe",
        "fuel_cells",
        "mount"
      ],
      [
        "chassisframe",
        "battery",
        "mount"
      ],
      [
        "chassisframe",
        "steering",
        "mount"
      ],
      [
        "hydrogen_leak_sensor",
        "hydrogen_tanks",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "How do fuel cell electric vehicles work? (US DOE Alternative Fuels Data Center)",
        "url": "https://afdc.energy.gov/vehicles/how-do-fuel-cell-electric-cars-work"
      },
      {
        "title": "Fuel cell vehicles (fueleconomy.gov)",
        "url": "https://www.fueleconomy.gov/feg/fuelcell.shtml"
      },
      {
        "title": "Fuel cell electric vehicle basics (NREL)",
        "url": "https://nrel.gov/research/transportation-fuel-cells.html"
      }
    ],
    "rules": [
      "power",
      "control"
    ]
  },
  {
    "domain": "energy",
    "id": "ev_charger",
    "name": "EV Charger",
    "icon": "🔌",
    "story": "Charges an electric vehicle safely.",
    "parts": [
      {
        "id": "copper_wire",
        "role": "Grid supply cable"
      },
      {
        "id": "circuit_breaker",
        "role": "Input protection"
      },
      {
        "id": "surge_protector",
        "role": "Protects against spikes"
      },
      {
        "id": "emi_filter",
        "role": "Blocks electrical noise"
      },
      {
        "id": "contactor",
        "role": "Switches the power on and off"
      },
      {
        "id": "pfc_rectifier",
        "role": "Turns AC into DC"
      },
      {
        "id": "dc_dc_converter",
        "role": "Sets the charging voltage"
      },
      {
        "id": "current_sensor",
        "role": "Measures the current"
      },
      {
        "id": "smart_meter",
        "role": "Measures the energy delivered"
      },
      {
        "id": "charging_cable",
        "role": "Carries power to the car"
      },
      {
        "id": "ev_connector",
        "role": "Plugs into the car"
      },
      {
        "id": "insulation_monitor",
        "role": "Checks for leaks"
      },
      {
        "id": "charging_communication_module",
        "role": "Talks to the car"
      },
      {
        "id": "microcontroller",
        "role": "The charging controller"
      },
      {
        "id": "touchscreen",
        "role": "Shows charging status"
      },
      {
        "id": "nfc",
        "role": "Card and phone tap to start"
      },
      {
        "id": "cellular_modem",
        "role": "Links to the charging network"
      },
      {
        "id": "push_button",
        "role": "Emergency stop"
      },
      {
        "id": "cooling_systems",
        "role": "Cools the power parts"
      },
      {
        "id": "fan_blades",
        "role": "Move cooling air"
      },
      {
        "id": "charger_enclosure",
        "role": "The weatherproof case"
      }
    ],
    "connections": [
      [
        "copper_wire",
        "circuit_breaker",
        "power"
      ],
      [
        "circuit_breaker",
        "surge_protector",
        "power"
      ],
      [
        "circuit_breaker",
        "emi_filter",
        "power"
      ],
      [
        "emi_filter",
        "contactor",
        "power"
      ],
      [
        "contactor",
        "pfc_rectifier",
        "power"
      ],
      [
        "pfc_rectifier",
        "dc_dc_converter",
        "power"
      ],
      [
        "dc_dc_converter",
        "current_sensor",
        "power"
      ],
      [
        "dc_dc_converter",
        "smart_meter",
        "power"
      ],
      [
        "smart_meter",
        "charging_cable",
        "power"
      ],
      [
        "charging_cable",
        "ev_connector",
        "power"
      ],
      [
        "insulation_monitor",
        "charging_cable",
        "data"
      ],
      [
        "insulation_monitor",
        "microcontroller",
        "data"
      ],
      [
        "current_sensor",
        "microcontroller",
        "data"
      ],
      [
        "smart_meter",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "contactor",
        "data"
      ],
      [
        "microcontroller",
        "dc_dc_converter",
        "data"
      ],
      [
        "microcontroller",
        "charging_communication_module",
        "data"
      ],
      [
        "charging_communication_module",
        "charging_cable",
        "data"
      ],
      [
        "microcontroller",
        "touchscreen",
        "data"
      ],
      [
        "nfc",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "cellular_modem",
        "data"
      ],
      [
        "push_button",
        "contactor",
        "data"
      ],
      [
        "cooling_systems",
        "dc_dc_converter",
        "flow"
      ],
      [
        "cooling_systems",
        "fan_blades",
        "mount"
      ],
      [
        "charger_enclosure",
        "microcontroller",
        "mount"
      ],
      [
        "charger_enclosure",
        "touchscreen",
        "mount"
      ],
      [
        "charger_enclosure",
        "cooling_systems",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "EV charger technical e-book (Farnell)",
        "url": "https://uk.farnell.com/wcsstore/ExtendedSitesCatalogAssetStore/cms/asset/pdf/common/3573580-Technical-e-Book-EV-Charger-web.pdf"
      },
      {
        "title": "Inside the EVSE infrastructure (Mouser)",
        "url": "https://www.mouser.com/applications/inside-the-evse-infrastructure/"
      },
      {
        "title": "Public EV charging equipment (NZ Transport Agency)",
        "url": "https://nzta.govt.nz/planning-and-investment/planning/transport-planning/planning-for-electric-vehicles/national-guidance-for-public-electric-vehicle-charging-infrastructure/using-public-charging-infrastructure/charging-equipment"
      }
    ],
    "rules": [
      "control"
    ]
  },
  {
    "domain": "energy",
    "id": "nuclear_plant",
    "name": "Nuclear Power Plant",
    "icon": "⚛️",
    "story": "Uses controlled nuclear reactions to heat water and make steam.",
    "parts": [
      {
        "id": "ceramics",
        "role": "Ceramic uranium fuel pellets"
      },
      {
        "id": "fuel_rods",
        "role": "Hold the fuel pellets"
      },
      {
        "id": "reactor_core",
        "role": "Where fission releases heat"
      },
      {
        "id": "control_rods",
        "role": "Absorb neutrons to control the reaction"
      },
      {
        "id": "control_rod_drive",
        "role": "Raises and lowers the rods"
      },
      {
        "id": "reactor_vessel",
        "role": "Holds the core under pressure"
      },
      {
        "id": "pressurizer",
        "role": "Keeps the pressure steady"
      },
      {
        "id": "reactor_coolant_pump",
        "role": "Circulates the hot water"
      },
      {
        "id": "steam_generator",
        "role": "Boils water in a separate loop"
      },
      {
        "id": "containment_building",
        "role": "The strong outer shield"
      },
      {
        "id": "steam_turbine",
        "role": "Spun by the steam"
      },
      {
        "id": "electric_generator",
        "role": "Makes electricity"
      },
      {
        "id": "condenser",
        "role": "Turns steam back into water"
      },
      {
        "id": "feedwater_pump",
        "role": "Pumps water back"
      },
      {
        "id": "water_pump",
        "role": "Pumps cooling water"
      },
      {
        "id": "cooling_tower",
        "role": "Releases waste heat"
      },
      {
        "id": "transformer",
        "role": "Raises the voltage"
      },
      {
        "id": "circuit_breaker",
        "role": "Protects the grid link"
      },
      {
        "id": "microcontroller",
        "role": "Reactor protection system"
      },
      {
        "id": "geiger_tube",
        "role": "Radiation monitors"
      },
      {
        "id": "emergency_core_cooling",
        "role": "Floods the core in an emergency"
      },
      {
        "id": "backup_diesel_generator",
        "role": "Backup power"
      }
    ],
    "connections": [
      [
        "fuel_rods",
        "ceramics",
        "mount"
      ],
      [
        "reactor_core",
        "fuel_rods",
        "mount"
      ],
      [
        "reactor_vessel",
        "reactor_core",
        "mount"
      ],
      [
        "control_rod_drive",
        "control_rods",
        "motion"
      ],
      [
        "control_rods",
        "reactor_core",
        "motion"
      ],
      [
        "reactor_vessel",
        "control_rod_drive",
        "mount"
      ],
      [
        "reactor_vessel",
        "steam_generator",
        "flow"
      ],
      [
        "steam_generator",
        "reactor_coolant_pump",
        "flow"
      ],
      [
        "reactor_coolant_pump",
        "reactor_vessel",
        "flow"
      ],
      [
        "pressurizer",
        "reactor_vessel",
        "flow"
      ],
      [
        "containment_building",
        "reactor_vessel",
        "mount"
      ],
      [
        "containment_building",
        "steam_generator",
        "mount"
      ],
      [
        "steam_generator",
        "steam_turbine",
        "flow"
      ],
      [
        "steam_turbine",
        "electric_generator",
        "motion"
      ],
      [
        "steam_turbine",
        "condenser",
        "flow"
      ],
      [
        "condenser",
        "feedwater_pump",
        "flow"
      ],
      [
        "feedwater_pump",
        "steam_generator",
        "flow"
      ],
      [
        "condenser",
        "water_pump",
        "flow"
      ],
      [
        "water_pump",
        "cooling_tower",
        "flow"
      ],
      [
        "electric_generator",
        "transformer",
        "power"
      ],
      [
        "transformer",
        "circuit_breaker",
        "power"
      ],
      [
        "microcontroller",
        "control_rod_drive",
        "data"
      ],
      [
        "geiger_tube",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "emergency_core_cooling",
        "data"
      ],
      [
        "emergency_core_cooling",
        "reactor_vessel",
        "flow"
      ],
      [
        "backup_diesel_generator",
        "emergency_core_cooling",
        "power"
      ],
      [
        "backup_diesel_generator",
        "reactor_coolant_pump",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Pressurized water reactors (US Nuclear Regulatory Commission)",
        "url": "https://www.nrc.gov/reactors/power/pwrs"
      },
      {
        "title": "Reactor concepts manual: PWR systems (US NRC)",
        "url": "https://www.nrc.gov/docs/ML2401/ML24011A028.pdf"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "bicycle",
    "name": "Bicycle",
    "icon": "🚲",
    "story": "A human-powered vehicle with a chain and pedals.",
    "parts": [
      {
        "id": "bike_frame",
        "role": "Holds everything together"
      },
      {
        "id": "fork",
        "role": "Holds the front wheel and steers"
      },
      {
        "id": "headset",
        "role": "Lets the fork turn smoothly"
      },
      {
        "id": "handlebar",
        "role": "Steers and holds the controls"
      },
      {
        "id": "brake_lever",
        "role": "Pulls the brake cable"
      },
      {
        "id": "gear_shifter",
        "role": "Chooses the gear"
      },
      {
        "id": "control_cable",
        "role": "Carries the pull to brakes and gears"
      },
      {
        "id": "seat",
        "role": "The saddle you sit on"
      },
      {
        "id": "seat_post",
        "role": "Sets the saddle height"
      },
      {
        "id": "bottom_bracket",
        "role": "Bearings the cranks spin on"
      },
      {
        "id": "pedals_crank",
        "role": "Your feet push here"
      },
      {
        "id": "chainring",
        "role": "Front gear that pulls the chain"
      },
      {
        "id": "chain_drive",
        "role": "Carries the force to the back wheel"
      },
      {
        "id": "cassette",
        "role": "Rear gears, easy to hard"
      },
      {
        "id": "derailleur",
        "role": "Moves the chain between gears"
      },
      {
        "id": "wheel_hub",
        "role": "Centre of each wheel"
      },
      {
        "id": "spokes",
        "role": "Hold the rim to the hub"
      },
      {
        "id": "wheels",
        "role": "The rims"
      },
      {
        "id": "tyres",
        "role": "Grip the road"
      },
      {
        "id": "inner_tube",
        "role": "Holds the air"
      },
      {
        "id": "brakes",
        "role": "Slow the wheel"
      },
      {
        "id": "headlights",
        "role": "Lights the way"
      },
      {
        "id": "reflector",
        "role": "Shows the bike to drivers"
      },
      {
        "id": "bell",
        "role": "Warns walkers"
      },
      {
        "id": "kickstand",
        "role": "Holds the bike up when parked"
      }
    ],
    "connections": [
      [
        "bike_frame",
        "headset",
        "mount"
      ],
      [
        "headset",
        "fork",
        "mount"
      ],
      [
        "fork",
        "handlebar",
        "mount"
      ],
      [
        "handlebar",
        "brake_lever",
        "mount"
      ],
      [
        "handlebar",
        "gear_shifter",
        "mount"
      ],
      [
        "brake_lever",
        "control_cable",
        "motion"
      ],
      [
        "gear_shifter",
        "control_cable",
        "motion"
      ],
      [
        "control_cable",
        "brakes",
        "motion"
      ],
      [
        "control_cable",
        "derailleur",
        "motion"
      ],
      [
        "bike_frame",
        "seat_post",
        "mount"
      ],
      [
        "seat_post",
        "seat",
        "mount"
      ],
      [
        "bike_frame",
        "bottom_bracket",
        "mount"
      ],
      [
        "bottom_bracket",
        "pedals_crank",
        "motion"
      ],
      [
        "pedals_crank",
        "chainring",
        "mount"
      ],
      [
        "chainring",
        "chain_drive",
        "motion"
      ],
      [
        "chain_drive",
        "cassette",
        "motion"
      ],
      [
        "derailleur",
        "chain_drive",
        "motion"
      ],
      [
        "bike_frame",
        "derailleur",
        "mount"
      ],
      [
        "cassette",
        "wheel_hub",
        "motion"
      ],
      [
        "fork",
        "wheel_hub",
        "mount"
      ],
      [
        "bike_frame",
        "wheel_hub",
        "mount"
      ],
      [
        "wheel_hub",
        "spokes",
        "mount"
      ],
      [
        "spokes",
        "wheels",
        "mount"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "tyres",
        "inner_tube",
        "mount"
      ],
      [
        "bike_frame",
        "brakes",
        "mount"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "handlebar",
        "headlights",
        "mount"
      ],
      [
        "handlebar",
        "bell",
        "mount"
      ],
      [
        "bike_frame",
        "reflector",
        "mount"
      ],
      [
        "bike_frame",
        "kickstand",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "List of bicycle parts (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/List_of_bicycle_parts"
      },
      {
        "title": "Bike components explained (BikeRadar)",
        "url": "https://bikeradar.com/advice/buyers-guides/bike-components"
      },
      {
        "title": "Parts of a bike diagram (REI)",
        "url": "https://www.rei.com/dam/ea_graphic_parts_of_a_bike.pdf"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "electric_scooter",
    "name": "Electric Scooter",
    "icon": "🛴",
    "story": "A light vehicle powered by a battery and motor.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "scooter_deck",
        "role": "The platform you stand on"
      },
      {
        "id": "folding_stem",
        "role": "Joins the handlebar and folds"
      },
      {
        "id": "handlebar",
        "role": "Steers and holds the controls"
      },
      {
        "id": "throttle",
        "role": "Asks for speed"
      },
      {
        "id": "brake_lever",
        "role": "Asks to stop"
      },
      {
        "id": "control_cable",
        "role": "Works the mechanical brake"
      },
      {
        "id": "brakes",
        "role": "Slow the wheel"
      },
      {
        "id": "electric_motor",
        "role": "The hub motor inside the wheel"
      },
      {
        "id": "esc",
        "role": "The controller, the scooter's brain"
      },
      {
        "id": "battery",
        "role": "Stores the energy"
      },
      {
        "id": "bms",
        "role": "Protects the battery"
      },
      {
        "id": "power_jack",
        "role": "Charging port"
      },
      {
        "id": "instrument_cluster",
        "role": "Shows speed and battery"
      },
      {
        "id": "headlights",
        "role": "Front light"
      },
      {
        "id": "led",
        "role": "Rear light"
      },
      {
        "id": "fork",
        "role": "Holds the front wheel"
      },
      {
        "id": "shock_absorption",
        "role": "Soaks up bumps"
      },
      {
        "id": "wheels",
        "role": "Carry the scooter"
      },
      {
        "id": "tyres",
        "role": "Grip the road"
      },
      {
        "id": "kickstand",
        "role": "Holds it up when parked"
      },
      {
        "id": "bell",
        "role": "Warns walkers"
      },
      {
        "id": "wiringharness",
        "role": "Carries power and signals"
      },
      {
        "id": "bluetooth",
        "role": "Connects to the phone app"
      }
    ],
    "connections": [
      [
        "scooter_deck",
        "folding_stem",
        "mount"
      ],
      [
        "folding_stem",
        "handlebar",
        "mount"
      ],
      [
        "folding_stem",
        "fork",
        "mount"
      ],
      [
        "handlebar",
        "throttle",
        "mount"
      ],
      [
        "handlebar",
        "brake_lever",
        "mount"
      ],
      [
        "handlebar",
        "instrument_cluster",
        "mount"
      ],
      [
        "handlebar",
        "bell",
        "mount"
      ],
      [
        "handlebar",
        "headlights",
        "mount"
      ],
      [
        "brake_lever",
        "control_cable",
        "motion"
      ],
      [
        "control_cable",
        "brakes",
        "motion"
      ],
      [
        "throttle",
        "esc",
        "data"
      ],
      [
        "brake_lever",
        "esc",
        "data"
      ],
      [
        "power_jack",
        "bms",
        "power"
      ],
      [
        "bms",
        "battery",
        "power"
      ],
      [
        "battery",
        "esc",
        "power"
      ],
      [
        "esc",
        "electric_motor",
        "power"
      ],
      [
        "electric_motor",
        "wheels",
        "motion"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "esc",
        "wiringharness",
        "power"
      ],
      [
        "wiringharness",
        "headlights",
        "power"
      ],
      [
        "wiringharness",
        "led",
        "power"
      ],
      [
        "esc",
        "instrument_cluster",
        "data"
      ],
      [
        "esc",
        "bluetooth",
        "data"
      ],
      [
        "scooter_deck",
        "battery",
        "mount"
      ],
      [
        "scooter_deck",
        "esc",
        "mount"
      ],
      [
        "fork",
        "shock_absorption",
        "mount"
      ],
      [
        "fork",
        "wheels",
        "mount"
      ],
      [
        "scooter_deck",
        "wheels",
        "mount"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "scooter_deck",
        "kickstand",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "What are the parts of an electric scooter? (Levy Electric)",
        "url": "https://www.levyelectric.com/resources/what-are-the-parts-of-an-electric-scooter"
      },
      {
        "title": "How do electric scooters work? (Unagi)",
        "url": "https://unagiscooters.com/scooter-articles/how-do-electric-scooters-work"
      },
      {
        "title": "Definitive guide to electric scooters (RiderGuide)",
        "url": "https://riderguide.com/guides/definitive-guide-electric-scooters/"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "family_car",
    "name": "Family Car",
    "icon": "🚗",
    "story": "A road vehicle that carries people safely.",
    "parts": [
      {
        "id": "chassisframe",
        "role": "The body shell that holds everything"
      },
      {
        "id": "petrol_engine",
        "role": "Burns fuel to make power"
      },
      {
        "id": "fuel_tank",
        "role": "Stores the fuel"
      },
      {
        "id": "fuel_pump",
        "role": "Pushes fuel to the engine"
      },
      {
        "id": "fuel_injector",
        "role": "Sprays fuel into the engine"
      },
      {
        "id": "air_filter",
        "role": "Cleans the air going in"
      },
      {
        "id": "spark_plug",
        "role": "Lights the fuel"
      },
      {
        "id": "engine_control_unit",
        "role": "Runs the engine and gearbox"
      },
      {
        "id": "radiator",
        "role": "Cools the engine"
      },
      {
        "id": "exhaust_system",
        "role": "Carries away the burnt gases"
      },
      {
        "id": "catalytic_converter",
        "role": "Cleans the exhaust gases"
      },
      {
        "id": "battery",
        "role": "Starts the engine and powers electronics"
      },
      {
        "id": "electric_generator",
        "role": "The alternator that recharges the battery"
      },
      {
        "id": "starter_motor",
        "role": "Turns the engine to start it"
      },
      {
        "id": "wiringharness",
        "role": "Carries power and signals"
      },
      {
        "id": "gearbox",
        "role": "Chooses the gear"
      },
      {
        "id": "driveshaft",
        "role": "Carries the force to the axle"
      },
      {
        "id": "differential",
        "role": "Lets wheels turn at different speeds"
      },
      {
        "id": "wheels",
        "role": "Carry the car"
      },
      {
        "id": "tyres",
        "role": "Grip the road"
      },
      {
        "id": "steering",
        "role": "Turns the front wheels"
      },
      {
        "id": "brakes",
        "role": "Stop the wheels"
      },
      {
        "id": "abs_system",
        "role": "Stops the wheels locking"
      },
      {
        "id": "shock_absorption",
        "role": "The suspension"
      },
      {
        "id": "seat",
        "role": "Where people sit"
      },
      {
        "id": "seatbelt",
        "role": "Holds people safely"
      },
      {
        "id": "airbag",
        "role": "Cushions a crash"
      },
      {
        "id": "headlights",
        "role": "Light the road"
      },
      {
        "id": "instrument_cluster",
        "role": "Shows speed and warnings"
      },
      {
        "id": "infotainment_screen",
        "role": "Maps, music and settings"
      },
      {
        "id": "air_conditioning",
        "role": "Cools the cabin"
      },
      {
        "id": "windscreen",
        "role": "Lets the driver see safely"
      }
    ],
    "connections": [
      [
        "fuel_tank",
        "fuel_pump",
        "flow"
      ],
      [
        "fuel_pump",
        "fuel_injector",
        "flow"
      ],
      [
        "fuel_injector",
        "petrol_engine",
        "flow"
      ],
      [
        "air_filter",
        "petrol_engine",
        "flow"
      ],
      [
        "petrol_engine",
        "exhaust_system",
        "flow"
      ],
      [
        "exhaust_system",
        "catalytic_converter",
        "flow"
      ],
      [
        "petrol_engine",
        "radiator",
        "flow"
      ],
      [
        "engine_control_unit",
        "fuel_injector",
        "data"
      ],
      [
        "engine_control_unit",
        "spark_plug",
        "data"
      ],
      [
        "spark_plug",
        "petrol_engine",
        "mount"
      ],
      [
        "engine_control_unit",
        "gearbox",
        "data"
      ],
      [
        "battery",
        "starter_motor",
        "power"
      ],
      [
        "starter_motor",
        "petrol_engine",
        "motion"
      ],
      [
        "petrol_engine",
        "electric_generator",
        "motion"
      ],
      [
        "electric_generator",
        "battery",
        "power"
      ],
      [
        "battery",
        "wiringharness",
        "power"
      ],
      [
        "wiringharness",
        "engine_control_unit",
        "power"
      ],
      [
        "wiringharness",
        "headlights",
        "power"
      ],
      [
        "wiringharness",
        "instrument_cluster",
        "power"
      ],
      [
        "wiringharness",
        "infotainment_screen",
        "power"
      ],
      [
        "wiringharness",
        "airbag",
        "data"
      ],
      [
        "engine_control_unit",
        "instrument_cluster",
        "data"
      ],
      [
        "petrol_engine",
        "air_conditioning",
        "motion"
      ],
      [
        "petrol_engine",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "driveshaft",
        "motion"
      ],
      [
        "driveshaft",
        "differential",
        "motion"
      ],
      [
        "differential",
        "wheels",
        "motion"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "steering",
        "wheels",
        "motion"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "abs_system",
        "brakes",
        "data"
      ],
      [
        "abs_system",
        "wheels",
        "data"
      ],
      [
        "shock_absorption",
        "wheels",
        "mount"
      ],
      [
        "chassisframe",
        "shock_absorption",
        "mount"
      ],
      [
        "chassisframe",
        "petrol_engine",
        "mount"
      ],
      [
        "chassisframe",
        "fuel_tank",
        "mount"
      ],
      [
        "chassisframe",
        "seat",
        "mount"
      ],
      [
        "seat",
        "seatbelt",
        "mount"
      ],
      [
        "chassisframe",
        "windscreen",
        "mount"
      ],
      [
        "chassisframe",
        "steering",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Parts of a car (Edmunds)",
        "url": "https://www.edmunds.com/car-technology/parts-of-a-car.html"
      },
      {
        "title": "Main components of a car and their functions (UTI)",
        "url": "https://uti.edu/blog/automotive/car-components"
      },
      {
        "title": "Drivetrain (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Drivetrain"
      },
      {
        "title": "Car parts and what they do (AAA)",
        "url": "https://cluballiance.aaa.com/the-extra-mile/advice/car/car-parts-and-what-they-do"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "metro_train",
    "name": "Metro Train",
    "icon": "🚇",
    "story": "Carries many passengers on a track under the city.",
    "parts": [
      {
        "id": "pantograph",
        "role": "Collects power from the overhead wire"
      },
      {
        "id": "circuit_breaker",
        "role": "Cuts power if there is a fault"
      },
      {
        "id": "traction_inverter",
        "role": "Controls power to the motors"
      },
      {
        "id": "electric_motor",
        "role": "The traction motors"
      },
      {
        "id": "gearbox",
        "role": "Passes motor force to the axle"
      },
      {
        "id": "bogie",
        "role": "Wheel frame that follows curves"
      },
      {
        "id": "wheels",
        "role": "Steel wheels on the rails"
      },
      {
        "id": "brakes",
        "role": "Stop the train"
      },
      {
        "id": "air_compressor",
        "role": "Makes air for brakes and springs"
      },
      {
        "id": "shock_absorption",
        "role": "Air-spring suspension"
      },
      {
        "id": "chassisframe",
        "role": "The car body"
      },
      {
        "id": "coupler",
        "role": "Joins the cars together"
      },
      {
        "id": "sliding_door",
        "role": "Lets passengers in and out"
      },
      {
        "id": "proximity_sensor",
        "role": "Stops the doors closing on people"
      },
      {
        "id": "microcontroller",
        "role": "The train control unit"
      },
      {
        "id": "telemetry_radio",
        "role": "Talks to the control centre"
      },
      {
        "id": "cockpit_panel",
        "role": "The driver's desk"
      },
      {
        "id": "air_conditioning",
        "role": "Keeps passengers cool"
      },
      {
        "id": "led",
        "role": "Lights the cars"
      },
      {
        "id": "oled",
        "role": "Passenger information screen"
      },
      {
        "id": "speaker",
        "role": "Station announcements"
      },
      {
        "id": "camera",
        "role": "Security cameras"
      },
      {
        "id": "battery",
        "role": "Backup power"
      },
      {
        "id": "seat",
        "role": "Where passengers sit"
      }
    ],
    "connections": [
      [
        "pantograph",
        "circuit_breaker",
        "power"
      ],
      [
        "circuit_breaker",
        "traction_inverter",
        "power"
      ],
      [
        "traction_inverter",
        "electric_motor",
        "power"
      ],
      [
        "traction_inverter",
        "air_conditioning",
        "power"
      ],
      [
        "traction_inverter",
        "battery",
        "power"
      ],
      [
        "electric_motor",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "wheels",
        "motion"
      ],
      [
        "bogie",
        "electric_motor",
        "mount"
      ],
      [
        "bogie",
        "wheels",
        "mount"
      ],
      [
        "bogie",
        "brakes",
        "mount"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "air_compressor",
        "brakes",
        "flow"
      ],
      [
        "air_compressor",
        "shock_absorption",
        "flow"
      ],
      [
        "bogie",
        "shock_absorption",
        "mount"
      ],
      [
        "shock_absorption",
        "chassisframe",
        "mount"
      ],
      [
        "chassisframe",
        "pantograph",
        "mount"
      ],
      [
        "chassisframe",
        "coupler",
        "mount"
      ],
      [
        "chassisframe",
        "sliding_door",
        "mount"
      ],
      [
        "chassisframe",
        "air_compressor",
        "mount"
      ],
      [
        "chassisframe",
        "seat",
        "mount"
      ],
      [
        "sliding_door",
        "proximity_sensor",
        "data"
      ],
      [
        "microcontroller",
        "traction_inverter",
        "data"
      ],
      [
        "microcontroller",
        "brakes",
        "data"
      ],
      [
        "microcontroller",
        "sliding_door",
        "data"
      ],
      [
        "cockpit_panel",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "telemetry_radio",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "microcontroller",
        "speaker",
        "data"
      ],
      [
        "microcontroller",
        "camera",
        "data"
      ],
      [
        "battery",
        "microcontroller",
        "power"
      ],
      [
        "battery",
        "led",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Electric multiple unit (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Electric_multiple_unit"
      },
      {
        "title": "Solutions for electric multiple unit trains (ABB)",
        "url": "https://www.abb.com/global/en/industries/railway/segments/rolling-stock/electric-multiple-unit-trains"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "cargo_ship",
    "name": "Cargo Ship",
    "icon": "🚢",
    "story": "Carries goods across oceans.",
    "parts": [
      {
        "id": "ship_hull",
        "role": "The watertight body that floats"
      },
      {
        "id": "bulbous_bow",
        "role": "Reduces drag at the front"
      },
      {
        "id": "ballast_tank",
        "role": "Keeps the ship stable"
      },
      {
        "id": "cargo_hold",
        "role": "Holds the cargo"
      },
      {
        "id": "shipping_container",
        "role": "Carries the goods"
      },
      {
        "id": "marine_diesel_engine",
        "role": "The main engine"
      },
      {
        "id": "fuel_tank",
        "role": "Stores the fuel"
      },
      {
        "id": "propeller_shaft",
        "role": "Carries the engine's force to the propeller"
      },
      {
        "id": "propellers",
        "role": "Pushes the ship"
      },
      {
        "id": "rudder",
        "role": "Steers the ship"
      },
      {
        "id": "steering_gear",
        "role": "Turns the rudder"
      },
      {
        "id": "bow_thruster",
        "role": "Pushes the bow sideways in port"
      },
      {
        "id": "electric_generator",
        "role": "Makes the ship's electricity"
      },
      {
        "id": "cooling_systems",
        "role": "Cools the engine with seawater"
      },
      {
        "id": "exhaust_system",
        "role": "The funnel for engine gases"
      },
      {
        "id": "navigation_bridge",
        "role": "Where the ship is controlled"
      },
      {
        "id": "radar",
        "role": "Sees ships and land in fog"
      },
      {
        "id": "gps",
        "role": "Finds the position"
      },
      {
        "id": "autonomous_navigation",
        "role": "The autopilot"
      },
      {
        "id": "telemetry_radio",
        "role": "Radio to ports and other ships"
      },
      {
        "id": "anchor_windlass",
        "role": "Holds the ship still"
      },
      {
        "id": "lifeboat",
        "role": "Carries the crew to safety"
      },
      {
        "id": "water_pump",
        "role": "Fills and empties the ballast tanks"
      },
      {
        "id": "waterproofing",
        "role": "Protective hull paint"
      }
    ],
    "connections": [
      [
        "ship_hull",
        "bulbous_bow",
        "mount"
      ],
      [
        "ship_hull",
        "ballast_tank",
        "mount"
      ],
      [
        "ship_hull",
        "cargo_hold",
        "mount"
      ],
      [
        "cargo_hold",
        "shipping_container",
        "mount"
      ],
      [
        "ship_hull",
        "marine_diesel_engine",
        "mount"
      ],
      [
        "ship_hull",
        "fuel_tank",
        "mount"
      ],
      [
        "fuel_tank",
        "marine_diesel_engine",
        "flow"
      ],
      [
        "marine_diesel_engine",
        "propeller_shaft",
        "motion"
      ],
      [
        "propeller_shaft",
        "propellers",
        "motion"
      ],
      [
        "ship_hull",
        "steering_gear",
        "mount"
      ],
      [
        "steering_gear",
        "rudder",
        "motion"
      ],
      [
        "marine_diesel_engine",
        "cooling_systems",
        "flow"
      ],
      [
        "marine_diesel_engine",
        "exhaust_system",
        "flow"
      ],
      [
        "marine_diesel_engine",
        "electric_generator",
        "motion"
      ],
      [
        "electric_generator",
        "bow_thruster",
        "power"
      ],
      [
        "electric_generator",
        "water_pump",
        "power"
      ],
      [
        "water_pump",
        "ballast_tank",
        "flow"
      ],
      [
        "electric_generator",
        "navigation_bridge",
        "power"
      ],
      [
        "electric_generator",
        "anchor_windlass",
        "power"
      ],
      [
        "navigation_bridge",
        "radar",
        "data"
      ],
      [
        "navigation_bridge",
        "gps",
        "data"
      ],
      [
        "navigation_bridge",
        "autonomous_navigation",
        "data"
      ],
      [
        "autonomous_navigation",
        "steering_gear",
        "data"
      ],
      [
        "navigation_bridge",
        "telemetry_radio",
        "data"
      ],
      [
        "navigation_bridge",
        "marine_diesel_engine",
        "data"
      ],
      [
        "ship_hull",
        "navigation_bridge",
        "mount"
      ],
      [
        "ship_hull",
        "anchor_windlass",
        "mount"
      ],
      [
        "ship_hull",
        "lifeboat",
        "mount"
      ],
      [
        "ship_hull",
        "waterproofing",
        "mount"
      ],
      [
        "ship_hull",
        "bow_thruster",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Different parts of a ship explained (Marine Insight)",
        "url": "https://www.marineinsight.com/guidelines/parts-of-a-ship/"
      },
      {
        "title": "Container ships: how they work (Marine Insight)",
        "url": "https://www.marineinsight.com/types-of-ships/what-are-container-ships/"
      },
      {
        "title": "Ship terms (Memorial University)",
        "url": "https://www.engr.mun.ca/~cdaley/6002/ship_terms.pdf"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "traffic_signal",
    "name": "Traffic Signal",
    "icon": "🚦",
    "story": "Controls the flow of cars at a road junction.",
    "parts": [
      {
        "id": "signal_cabinet",
        "role": "Protects the electronics"
      },
      {
        "id": "microcontroller",
        "role": "The signal controller"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the cabinet"
      },
      {
        "id": "copper_wire",
        "role": "Mains power cable"
      },
      {
        "id": "battery",
        "role": "Backup power in a power cut"
      },
      {
        "id": "load_switch",
        "role": "Switches each light on and off"
      },
      {
        "id": "malfunction_monitor",
        "role": "Stops conflicting greens"
      },
      {
        "id": "flasher",
        "role": "Flashes the lights in safe mode"
      },
      {
        "id": "wiringharness",
        "role": "Signal cables up the pole"
      },
      {
        "id": "concrete",
        "role": "The pole foundation"
      },
      {
        "id": "signal_pole",
        "role": "Holds the signals up"
      },
      {
        "id": "signal_head",
        "role": "Red, amber and green lights"
      },
      {
        "id": "led",
        "role": "The bright lamps"
      },
      {
        "id": "pedestrian_signal",
        "role": "Walk and don't-walk lights"
      },
      {
        "id": "push_button",
        "role": "The pedestrian button"
      },
      {
        "id": "speaker",
        "role": "Beeps for blind pedestrians"
      },
      {
        "id": "inductive_loop",
        "role": "Senses waiting cars"
      },
      {
        "id": "camera",
        "role": "Watches the junction"
      },
      {
        "id": "gps",
        "role": "Keeps the clock exact"
      },
      {
        "id": "cellular_modem",
        "role": "Links to the traffic centre"
      },
      {
        "id": "ambient_light_sensor",
        "role": "Dims the lights at night"
      }
    ],
    "connections": [
      [
        "concrete",
        "signal_pole",
        "mount"
      ],
      [
        "signal_pole",
        "signal_head",
        "mount"
      ],
      [
        "signal_head",
        "led",
        "mount"
      ],
      [
        "signal_pole",
        "pedestrian_signal",
        "mount"
      ],
      [
        "signal_pole",
        "push_button",
        "mount"
      ],
      [
        "signal_pole",
        "camera",
        "mount"
      ],
      [
        "signal_pole",
        "speaker",
        "mount"
      ],
      [
        "signal_cabinet",
        "microcontroller",
        "mount"
      ],
      [
        "signal_cabinet",
        "power_supply_unit",
        "mount"
      ],
      [
        "signal_cabinet",
        "malfunction_monitor",
        "mount"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "battery",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "power_supply_unit",
        "load_switch",
        "power"
      ],
      [
        "microcontroller",
        "load_switch",
        "data"
      ],
      [
        "load_switch",
        "wiringharness",
        "power"
      ],
      [
        "wiringharness",
        "signal_head",
        "power"
      ],
      [
        "wiringharness",
        "pedestrian_signal",
        "power"
      ],
      [
        "malfunction_monitor",
        "load_switch",
        "data"
      ],
      [
        "malfunction_monitor",
        "flasher",
        "data"
      ],
      [
        "flasher",
        "signal_head",
        "power"
      ],
      [
        "inductive_loop",
        "microcontroller",
        "data"
      ],
      [
        "camera",
        "microcontroller",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "speaker",
        "data"
      ],
      [
        "gps",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "cellular_modem",
        "data"
      ],
      [
        "ambient_light_sensor",
        "microcontroller",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Section 4189: Traffic signal equipment (Iowa DOT)",
        "url": "https://ia.iowadot.gov/erl/archiveoct2018/GS/content/4189.htm"
      },
      {
        "title": "Section 2525: Traffic signalization (Iowa DOT)",
        "url": "https://ia.iowadot.gov/erl/Apr_2008/GS/content/2525.htm"
      }
    ],
    "rules": [
      "power",
      "control"
    ]
  },
  {
    "domain": "communication",
    "id": "telephone",
    "name": "Telephone",
    "icon": "☎️",
    "story": "Lets two people talk over a distance.",
    "parts": [
      {
        "id": "handset",
        "role": "The part you hold"
      },
      {
        "id": "microphone",
        "role": "The transmitter you speak into"
      },
      {
        "id": "speaker",
        "role": "The earpiece receiver"
      },
      {
        "id": "amplifier",
        "role": "Boosts the earpiece sound"
      },
      {
        "id": "coiled_cord",
        "role": "Connects handset and base"
      },
      {
        "id": "phone_base",
        "role": "Holds the keypad and electronics"
      },
      {
        "id": "hook_switch",
        "role": "Connects the line when you lift the handset"
      },
      {
        "id": "dial_keypad",
        "role": "Buttons to enter the number"
      },
      {
        "id": "tone_dialer",
        "role": "Turns keys into tones"
      },
      {
        "id": "anti_sidetone_circuit",
        "role": "Stops your voice echoing back"
      },
      {
        "id": "ringer",
        "role": "Rings for incoming calls"
      },
      {
        "id": "microcontroller",
        "role": "Runs caller ID and memory"
      },
      {
        "id": "oled",
        "role": "Shows the caller's number"
      },
      {
        "id": "led",
        "role": "Message light"
      },
      {
        "id": "push_button",
        "role": "Redial and volume buttons"
      },
      {
        "id": "surge_protector",
        "role": "Protects against line surges"
      },
      {
        "id": "phone_line_jack",
        "role": "Plugs into the wall socket"
      },
      {
        "id": "copper_wire",
        "role": "The line to the exchange"
      },
      {
        "id": "telephone_exchange",
        "role": "Connects your call"
      },
      {
        "id": "adc",
        "role": "Digitises your voice at the exchange"
      }
    ],
    "connections": [
      [
        "handset",
        "microphone",
        "mount"
      ],
      [
        "handset",
        "speaker",
        "mount"
      ],
      [
        "handset",
        "coiled_cord",
        "mount"
      ],
      [
        "handset",
        "phone_base",
        "mount"
      ],
      [
        "microphone",
        "coiled_cord",
        "data"
      ],
      [
        "speaker",
        "amplifier",
        "data"
      ],
      [
        "amplifier",
        "coiled_cord",
        "data"
      ],
      [
        "coiled_cord",
        "anti_sidetone_circuit",
        "data"
      ],
      [
        "anti_sidetone_circuit",
        "hook_switch",
        "data"
      ],
      [
        "hook_switch",
        "phone_line_jack",
        "data"
      ],
      [
        "phone_line_jack",
        "surge_protector",
        "data"
      ],
      [
        "phone_line_jack",
        "copper_wire",
        "data"
      ],
      [
        "copper_wire",
        "telephone_exchange",
        "data"
      ],
      [
        "telephone_exchange",
        "adc",
        "data"
      ],
      [
        "ringer",
        "phone_line_jack",
        "power"
      ],
      [
        "dial_keypad",
        "tone_dialer",
        "data"
      ],
      [
        "tone_dialer",
        "hook_switch",
        "data"
      ],
      [
        "microcontroller",
        "dial_keypad",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "phone_base",
        "hook_switch",
        "mount"
      ],
      [
        "phone_base",
        "dial_keypad",
        "mount"
      ],
      [
        "phone_base",
        "ringer",
        "mount"
      ],
      [
        "phone_base",
        "microcontroller",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Telephone (Britannica)",
        "url": "https://www.britannica.com/technology/telephone"
      },
      {
        "title": "How telephones work (HowStuffWorks)",
        "url": "https://www.howstuffworks.com/telephone.htm"
      },
      {
        "title": "Telephone technology and networks (EBSCO Research Starters)",
        "url": "https://www.ebsco.com/research-starters/engineering/telephone-technology-and-networks"
      }
    ]
  },
  {
    "domain": "communication",
    "id": "radio",
    "name": "Radio",
    "icon": "📻",
    "story": "Plays programmes received over the air.",
    "parts": [
      {
        "id": "antenna",
        "role": "Telescopic FM antenna"
      },
      {
        "id": "ferrite_rod_antenna",
        "role": "Built-in AM antenna"
      },
      {
        "id": "rf_bandpass_filter",
        "role": "Selects the band"
      },
      {
        "id": "lna",
        "role": "RF amplifier"
      },
      {
        "id": "tuner",
        "role": "The tuning control"
      },
      {
        "id": "local_oscillator",
        "role": "Sets which station you hear"
      },
      {
        "id": "frequency_mixer",
        "role": "Shifts the station to a fixed frequency"
      },
      {
        "id": "if_filter",
        "role": "Removes neighbouring stations"
      },
      {
        "id": "if_amplifier",
        "role": "Boosts the signal"
      },
      {
        "id": "detector_demodulator",
        "role": "Recovers the sound"
      },
      {
        "id": "stereo_decoder",
        "role": "Splits left and right"
      },
      {
        "id": "volume_knob",
        "role": "Sets the volume"
      },
      {
        "id": "amplifier",
        "role": "Drives the speaker"
      },
      {
        "id": "speaker",
        "role": "Plays the sound"
      },
      {
        "id": "audio_jack",
        "role": "Headphone socket"
      },
      {
        "id": "microcontroller",
        "role": "Digital tuning and presets"
      },
      {
        "id": "oled",
        "role": "Shows the station"
      },
      {
        "id": "push_button",
        "role": "Preset buttons"
      },
      {
        "id": "battery",
        "role": "Portable power"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      }
    ],
    "connections": [
      [
        "antenna",
        "rf_bandpass_filter",
        "data"
      ],
      [
        "ferrite_rod_antenna",
        "rf_bandpass_filter",
        "data"
      ],
      [
        "rf_bandpass_filter",
        "lna",
        "data"
      ],
      [
        "lna",
        "frequency_mixer",
        "data"
      ],
      [
        "local_oscillator",
        "frequency_mixer",
        "data"
      ],
      [
        "tuner",
        "local_oscillator",
        "data"
      ],
      [
        "tuner",
        "rf_bandpass_filter",
        "data"
      ],
      [
        "frequency_mixer",
        "if_filter",
        "data"
      ],
      [
        "if_filter",
        "if_amplifier",
        "data"
      ],
      [
        "if_amplifier",
        "detector_demodulator",
        "data"
      ],
      [
        "detector_demodulator",
        "stereo_decoder",
        "data"
      ],
      [
        "stereo_decoder",
        "volume_knob",
        "data"
      ],
      [
        "volume_knob",
        "amplifier",
        "data"
      ],
      [
        "amplifier",
        "speaker",
        "data"
      ],
      [
        "amplifier",
        "audio_jack",
        "data"
      ],
      [
        "microcontroller",
        "tuner",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "amplifier",
        "power"
      ],
      [
        "power_management",
        "microcontroller",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Superheterodyne receiver block diagram (Electronics Notes)",
        "url": "https://www.electronics-notes.com/articles/radio/superheterodyne-receiver/block-diagram.php"
      },
      {
        "title": "Superheterodyne receiver block diagram (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/File:Superheterodyne_receiver_block_diagram.png"
      },
      {
        "title": "Mixer in a superheterodyne receiver (US patent 6,633,194)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6633194"
      }
    ]
  },
  {
    "domain": "communication",
    "id": "mobile_tower",
    "name": "Mobile Phone Tower",
    "icon": "🗼",
    "story": "Connects phones to the network.",
    "parts": [
      {
        "id": "concrete",
        "role": "The foundation"
      },
      {
        "id": "steel",
        "role": "The tower"
      },
      {
        "id": "antenna",
        "role": "Sector antennas"
      },
      {
        "id": "remote_electrical_tilt",
        "role": "Adjusts the antenna beam"
      },
      {
        "id": "remote_radio_head",
        "role": "Radio electronics on the tower"
      },
      {
        "id": "rf_jumper_cable",
        "role": "Connects radio and antenna"
      },
      {
        "id": "optical_fiber",
        "role": "Fibre to the radio heads"
      },
      {
        "id": "baseband_unit",
        "role": "Processes calls and data"
      },
      {
        "id": "cell_site_router",
        "role": "Sends traffic to the network"
      },
      {
        "id": "microwave_transmitter",
        "role": "Wireless link to other sites"
      },
      {
        "id": "parabolic_dish",
        "role": "Microwave dish"
      },
      {
        "id": "gps",
        "role": "Keeps exact timing"
      },
      {
        "id": "telecom_cabinet",
        "role": "Shelters the equipment"
      },
      {
        "id": "copper_wire",
        "role": "Mains power supply"
      },
      {
        "id": "surge_protector",
        "role": "Protects against surges"
      },
      {
        "id": "pfc_rectifier",
        "role": "Turns mains AC into DC"
      },
      {
        "id": "battery",
        "role": "Backup batteries"
      },
      {
        "id": "backup_diesel_generator",
        "role": "Backup generator"
      },
      {
        "id": "air_conditioning",
        "role": "Cools the cabinet"
      },
      {
        "id": "lightning_protection",
        "role": "Carries lightning to ground"
      },
      {
        "id": "ground_rod",
        "role": "Grounding"
      },
      {
        "id": "led",
        "role": "Aviation warning light"
      }
    ],
    "connections": [
      [
        "concrete",
        "steel",
        "mount"
      ],
      [
        "steel",
        "antenna",
        "mount"
      ],
      [
        "steel",
        "remote_radio_head",
        "mount"
      ],
      [
        "steel",
        "parabolic_dish",
        "mount"
      ],
      [
        "steel",
        "lightning_protection",
        "mount"
      ],
      [
        "steel",
        "led",
        "mount"
      ],
      [
        "antenna",
        "remote_electrical_tilt",
        "mount"
      ],
      [
        "remote_radio_head",
        "rf_jumper_cable",
        "data"
      ],
      [
        "rf_jumper_cable",
        "antenna",
        "data"
      ],
      [
        "remote_radio_head",
        "optical_fiber",
        "data"
      ],
      [
        "optical_fiber",
        "baseband_unit",
        "data"
      ],
      [
        "baseband_unit",
        "remote_electrical_tilt",
        "data"
      ],
      [
        "baseband_unit",
        "cell_site_router",
        "data"
      ],
      [
        "cell_site_router",
        "microwave_transmitter",
        "data"
      ],
      [
        "microwave_transmitter",
        "parabolic_dish",
        "data"
      ],
      [
        "gps",
        "baseband_unit",
        "data"
      ],
      [
        "telecom_cabinet",
        "baseband_unit",
        "mount"
      ],
      [
        "telecom_cabinet",
        "cell_site_router",
        "mount"
      ],
      [
        "telecom_cabinet",
        "pfc_rectifier",
        "mount"
      ],
      [
        "telecom_cabinet",
        "air_conditioning",
        "mount"
      ],
      [
        "telecom_cabinet",
        "ground_rod",
        "mount"
      ],
      [
        "copper_wire",
        "surge_protector",
        "power"
      ],
      [
        "surge_protector",
        "pfc_rectifier",
        "power"
      ],
      [
        "copper_wire",
        "air_conditioning",
        "power"
      ],
      [
        "backup_diesel_generator",
        "pfc_rectifier",
        "power"
      ],
      [
        "pfc_rectifier",
        "battery",
        "power"
      ],
      [
        "pfc_rectifier",
        "baseband_unit",
        "power"
      ],
      [
        "pfc_rectifier",
        "remote_radio_head",
        "power"
      ],
      [
        "lightning_protection",
        "ground_rod",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Cellphone base station technology (Electronics Notes)",
        "url": "https://www.electronics-notes.com/articles/connectivity/cellular-mobile-phone/basestation-technology.php"
      },
      {
        "title": "How cell towers work (NI)",
        "url": "https://www.ni.com/en/solutions/semiconductor/wireless-infrastructure-development/how-cell-towers-work.html"
      },
      {
        "title": "Remote radio head (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Remote_radio_head"
      },
      {
        "title": "A field guide to the communications tower (Hackaday)",
        "url": "https://hackaday.com/2016/04/05/a-field-guide-to-the-north-american-communications-tower/"
      }
    ]
  },
  {
    "domain": "communication",
    "id": "fibre_optic_link",
    "name": "Fibre-Optic Link",
    "icon": "🌐",
    "story": "Sends data as pulses of light through glass.",
    "parts": [
      {
        "id": "ethernet_port",
        "role": "Data coming in from the network"
      },
      {
        "id": "laser_driver",
        "role": "Switches the laser"
      },
      {
        "id": "laser_diode",
        "role": "Makes the light"
      },
      {
        "id": "laser_cooler",
        "role": "Keeps the laser at a steady temperature"
      },
      {
        "id": "temperature_sensor",
        "role": "Watches the laser temperature"
      },
      {
        "id": "optical_isolator",
        "role": "Blocks reflections"
      },
      {
        "id": "optical_modulator",
        "role": "Puts data onto the light"
      },
      {
        "id": "wdm_multiplexer",
        "role": "Combines colours into one fibre"
      },
      {
        "id": "fiber_connector",
        "role": "Plugs the fibre in"
      },
      {
        "id": "optical_fiber",
        "role": "Carries the light"
      },
      {
        "id": "fiber_cable_jacket",
        "role": "Protects the fibre"
      },
      {
        "id": "fiber_splice",
        "role": "Joins fibre lengths"
      },
      {
        "id": "fiber_amplifier",
        "role": "Boosts the light"
      },
      {
        "id": "wdm_demultiplexer",
        "role": "Separates the colours"
      },
      {
        "id": "photodiode",
        "role": "Turns light into current"
      },
      {
        "id": "tia_amplifier",
        "role": "Boosts the tiny current"
      },
      {
        "id": "clock_data_recovery",
        "role": "Rebuilds clean data"
      },
      {
        "id": "cell_site_router",
        "role": "Router at the far end"
      },
      {
        "id": "microcontroller",
        "role": "Controls and monitors the link"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the electronics"
      }
    ],
    "connections": [
      [
        "ethernet_port",
        "laser_driver",
        "data"
      ],
      [
        "microcontroller",
        "laser_driver",
        "data"
      ],
      [
        "laser_driver",
        "laser_diode",
        "power"
      ],
      [
        "laser_cooler",
        "laser_diode",
        "mount"
      ],
      [
        "temperature_sensor",
        "laser_diode",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "laser_cooler",
        "data"
      ],
      [
        "laser_diode",
        "optical_isolator",
        "data"
      ],
      [
        "optical_isolator",
        "optical_modulator",
        "data"
      ],
      [
        "optical_modulator",
        "wdm_multiplexer",
        "data"
      ],
      [
        "wdm_multiplexer",
        "fiber_connector",
        "data"
      ],
      [
        "fiber_connector",
        "optical_fiber",
        "data"
      ],
      [
        "optical_fiber",
        "fiber_cable_jacket",
        "mount"
      ],
      [
        "optical_fiber",
        "fiber_splice",
        "data"
      ],
      [
        "fiber_splice",
        "fiber_amplifier",
        "data"
      ],
      [
        "fiber_amplifier",
        "wdm_demultiplexer",
        "data"
      ],
      [
        "wdm_demultiplexer",
        "photodiode",
        "data"
      ],
      [
        "photodiode",
        "tia_amplifier",
        "data"
      ],
      [
        "tia_amplifier",
        "clock_data_recovery",
        "data"
      ],
      [
        "clock_data_recovery",
        "cell_site_router",
        "data"
      ],
      [
        "power_supply_unit",
        "laser_driver",
        "power"
      ],
      [
        "power_supply_unit",
        "fiber_amplifier",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Fiber optic communication (Fermilab)",
        "url": "https://indico.fnal.gov/category/1299/attachments/140720/176915/Fiber_Communication.pdf"
      },
      {
        "title": "Fiber-optic communication circuits (University of Tennessee)",
        "url": "https://labs.phys.utk.edu/mbreinig/phys421/modules/m12/circuits.html"
      },
      {
        "title": "Key optical components in fiber optic systems (RF Wireless World)",
        "url": "https://www.rfwireless-world.com/Terminology/optical-components.html"
      }
    ]
  },
  {
    "domain": "communication",
    "id": "satellite_tv_dish",
    "name": "Satellite TV Dish",
    "icon": "📺",
    "story": "Receives television from a satellite.",
    "parts": [
      {
        "id": "dish_mount",
        "role": "Holds and aims the dish"
      },
      {
        "id": "parabolic_dish",
        "role": "Reflects the signal to one point"
      },
      {
        "id": "feed_arm",
        "role": "Holds the LNB at the focus"
      },
      {
        "id": "feedhorn",
        "role": "Collects the focused waves"
      },
      {
        "id": "lnb_receiver",
        "role": "Amplifies and lowers the frequency"
      },
      {
        "id": "f_connector",
        "role": "Screws the cable on"
      },
      {
        "id": "coaxial_cable",
        "role": "Carries signal and power"
      },
      {
        "id": "ground_rod",
        "role": "Grounds the cable against lightning"
      },
      {
        "id": "satellite_receiver",
        "role": "The set-top box"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the receiver and LNB"
      },
      {
        "id": "tuner",
        "role": "Selects the channel"
      },
      {
        "id": "detector_demodulator",
        "role": "Recovers the digital data"
      },
      {
        "id": "smart_card",
        "role": "Unlocks paid channels"
      },
      {
        "id": "video_decoder",
        "role": "Turns data into pictures"
      },
      {
        "id": "cpu",
        "role": "Runs the receiver and guide"
      },
      {
        "id": "ssd",
        "role": "Records programmes"
      },
      {
        "id": "oled",
        "role": "Front display"
      },
      {
        "id": "hdmi_port",
        "role": "Sends the picture to the TV"
      },
      {
        "id": "infrared_sensor",
        "role": "Receives the remote's signal"
      },
      {
        "id": "remote_control",
        "role": "Changes channels"
      }
    ],
    "connections": [
      [
        "dish_mount",
        "parabolic_dish",
        "mount"
      ],
      [
        "parabolic_dish",
        "feed_arm",
        "mount"
      ],
      [
        "feed_arm",
        "feedhorn",
        "mount"
      ],
      [
        "feedhorn",
        "lnb_receiver",
        "data"
      ],
      [
        "lnb_receiver",
        "f_connector",
        "data"
      ],
      [
        "f_connector",
        "coaxial_cable",
        "data"
      ],
      [
        "coaxial_cable",
        "ground_rod",
        "mount"
      ],
      [
        "coaxial_cable",
        "satellite_receiver",
        "data"
      ],
      [
        "power_supply_unit",
        "satellite_receiver",
        "power"
      ],
      [
        "satellite_receiver",
        "tuner",
        "mount"
      ],
      [
        "satellite_receiver",
        "cpu",
        "mount"
      ],
      [
        "tuner",
        "detector_demodulator",
        "data"
      ],
      [
        "detector_demodulator",
        "smart_card",
        "data"
      ],
      [
        "smart_card",
        "video_decoder",
        "data"
      ],
      [
        "video_decoder",
        "hdmi_port",
        "data"
      ],
      [
        "cpu",
        "tuner",
        "data"
      ],
      [
        "cpu",
        "video_decoder",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "oled",
        "data"
      ],
      [
        "remote_control",
        "infrared_sensor",
        "data"
      ],
      [
        "infrared_sensor",
        "cpu",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Low-noise block downconverter (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Low-noise_block_downconverter"
      },
      {
        "title": "Satellite dish (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Satellite_dish"
      },
      {
        "title": "Feedhorn (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Feedhorn"
      }
    ]
  },
  {
    "domain": "communication",
    "id": "home_router",
    "name": "Home Router",
    "icon": "📶",
    "story": "Shares one internet connection with many devices.",
    "parts": [
      {
        "id": "broadband_modem",
        "role": "Converts the internet line's signal"
      },
      {
        "id": "wan_port",
        "role": "Links to the internet"
      },
      {
        "id": "cpu",
        "role": "The router's main chip"
      },
      {
        "id": "ram",
        "role": "Holds routing tables"
      },
      {
        "id": "ssd",
        "role": "Flash memory for the firmware"
      },
      {
        "id": "firmware_standard",
        "role": "Starts the router"
      },
      {
        "id": "os_lite",
        "role": "Runs the routing and firewall"
      },
      {
        "id": "ethernet_switch_chip",
        "role": "Serves the wired ports"
      },
      {
        "id": "ethernet_port",
        "role": "Wired connections"
      },
      {
        "id": "wifi",
        "role": "2.4 GHz Wi-Fi radio"
      },
      {
        "id": "wifi_radio_5ghz",
        "role": "5 GHz Wi-Fi radio"
      },
      {
        "id": "rf_front_end",
        "role": "Boosts and filters Wi-Fi signals"
      },
      {
        "id": "antenna",
        "role": "Wi-Fi antennas"
      },
      {
        "id": "usb_port",
        "role": "Connects drives and printers"
      },
      {
        "id": "push_button",
        "role": "WPS and reset buttons"
      },
      {
        "id": "led",
        "role": "Status lights"
      },
      {
        "id": "power_jack",
        "role": "Power input"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      },
      {
        "id": "cooling_systems",
        "role": "Heat sink on the main chip"
      },
      {
        "id": "router_case",
        "role": "Holds everything"
      }
    ],
    "connections": [
      [
        "broadband_modem",
        "wan_port",
        "data"
      ],
      [
        "wan_port",
        "ethernet_switch_chip",
        "data"
      ],
      [
        "ethernet_switch_chip",
        "ethernet_port",
        "data"
      ],
      [
        "ethernet_switch_chip",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "ram",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "firmware_standard",
        "command"
      ],
      [
        "cpu",
        "os_lite",
        "command"
      ],
      [
        "cpu",
        "wifi",
        "data"
      ],
      [
        "cpu",
        "wifi_radio_5ghz",
        "data"
      ],
      [
        "wifi",
        "rf_front_end",
        "data"
      ],
      [
        "wifi_radio_5ghz",
        "rf_front_end",
        "data"
      ],
      [
        "rf_front_end",
        "antenna",
        "data"
      ],
      [
        "cpu",
        "usb_port",
        "data"
      ],
      [
        "push_button",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "led",
        "data"
      ],
      [
        "power_jack",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "cpu",
        "power"
      ],
      [
        "cpu",
        "cooling_systems",
        "mount"
      ],
      [
        "router_case",
        "antenna",
        "mount"
      ],
      [
        "router_case",
        "power_jack",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Router SoC 101 (Tom's Hardware)",
        "url": "https://www.tomshardware.com/reviews/router-soc-101,4392.html"
      },
      {
        "title": "Router SoC functional components (Tom's Hardware)",
        "url": "https://www.tomshardware.com/reviews/router-soc-101,4392-2.html"
      },
      {
        "title": "Teardown: mini network router (All About Circuits)",
        "url": "https://www.allaboutcircuits.com/news/teardown-tuesday-mini-network-router/"
      }
    ]
  },
  {
    "domain": "home",
    "id": "iron_box",
    "name": "Iron Box",
    "icon": "👔",
    "story": "Heats clothes smooth with steam.",
    "parts": [
      {
        "id": "iron_housing",
        "role": "The body and handle"
      },
      {
        "id": "heat_insulation",
        "role": "Keeps the handle cool"
      },
      {
        "id": "soleplate",
        "role": "The hot base"
      },
      {
        "id": "ceramics",
        "role": "Non-stick ceramic coating"
      },
      {
        "id": "heating_plate",
        "role": "The heating element inside the soleplate"
      },
      {
        "id": "bimetal_thermostat",
        "role": "Switches the heat on and off"
      },
      {
        "id": "temperature_dial",
        "role": "Chooses the heat"
      },
      {
        "id": "thermal_fuse",
        "role": "Cuts power if it overheats"
      },
      {
        "id": "microcontroller",
        "role": "The auto-off timer"
      },
      {
        "id": "tilt_switch",
        "role": "Senses if the iron is left still or tipped"
      },
      {
        "id": "led",
        "role": "Heating light"
      },
      {
        "id": "copper_wire",
        "role": "The power cord"
      },
      {
        "id": "water_tank",
        "role": "Holds the water"
      },
      {
        "id": "silicone_gasket",
        "role": "Seals the tank"
      },
      {
        "id": "drip_stop_valve",
        "role": "Stops leaks when cool"
      },
      {
        "id": "steam_chamber",
        "role": "Turns water into steam"
      },
      {
        "id": "push_button",
        "role": "The steam burst button"
      },
      {
        "id": "steam_valve",
        "role": "Releases bursts of steam"
      },
      {
        "id": "spray_nozzle",
        "role": "Sprays a mist of water"
      },
      {
        "id": "anti_calc_valve",
        "role": "Traps limescale"
      }
    ],
    "connections": [
      [
        "copper_wire",
        "thermal_fuse",
        "power"
      ],
      [
        "thermal_fuse",
        "microcontroller",
        "power"
      ],
      [
        "microcontroller",
        "bimetal_thermostat",
        "power"
      ],
      [
        "bimetal_thermostat",
        "heating_plate",
        "power"
      ],
      [
        "temperature_dial",
        "bimetal_thermostat",
        "motion"
      ],
      [
        "tilt_switch",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "heating_plate",
        "soleplate",
        "mount"
      ],
      [
        "soleplate",
        "ceramics",
        "mount"
      ],
      [
        "soleplate",
        "steam_chamber",
        "mount"
      ],
      [
        "soleplate",
        "drip_stop_valve",
        "mount"
      ],
      [
        "water_tank",
        "drip_stop_valve",
        "flow"
      ],
      [
        "drip_stop_valve",
        "steam_chamber",
        "flow"
      ],
      [
        "water_tank",
        "silicone_gasket",
        "mount"
      ],
      [
        "water_tank",
        "anti_calc_valve",
        "flow"
      ],
      [
        "water_tank",
        "spray_nozzle",
        "flow"
      ],
      [
        "push_button",
        "steam_valve",
        "motion"
      ],
      [
        "steam_valve",
        "steam_chamber",
        "flow"
      ],
      [
        "iron_housing",
        "water_tank",
        "mount"
      ],
      [
        "iron_housing",
        "heat_insulation",
        "mount"
      ],
      [
        "iron_housing",
        "push_button",
        "mount"
      ],
      [
        "iron_housing",
        "temperature_dial",
        "mount"
      ],
      [
        "iron_housing",
        "soleplate",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Philips HI282 steam iron service manual (drip stop, thermostat)",
        "url": "https://manualmachine.com/philips/hi282/8189496-service-manual"
      },
      {
        "title": "How to choose a steam iron (Alza)",
        "url": "https://m.alza.hu/EN/how-to-choose-a-steam-iron"
      },
      {
        "title": "Iron and steamer parts explained (Genuine Replacement Parts)",
        "url": "https://genuinereplacementparts.com/collections/iron-steamer"
      }
    ]
  },
  {
    "domain": "home",
    "id": "remote_fan",
    "name": "Remote-Control Fan",
    "icon": "🪭",
    "story": "Moves air and can be controlled from across the room.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "ceiling_bracket",
        "role": "Holds the fan to the ceiling"
      },
      {
        "id": "fan_canopy",
        "role": "Covers the wiring"
      },
      {
        "id": "downrod",
        "role": "Hangs the fan down"
      },
      {
        "id": "motor_housing",
        "role": "Encloses the motor"
      },
      {
        "id": "electric_motor",
        "role": "The brushless DC motor"
      },
      {
        "id": "fan_bearings",
        "role": "Let the motor spin smoothly"
      },
      {
        "id": "hall_sensor",
        "role": "Tells where the magnets are"
      },
      {
        "id": "blade_irons",
        "role": "Hold the blades at an angle"
      },
      {
        "id": "fan_blades",
        "role": "Move the air"
      },
      {
        "id": "copper_wire",
        "role": "Mains power"
      },
      {
        "id": "wiringharness",
        "role": "Wires inside the downrod"
      },
      {
        "id": "power_supply_unit",
        "role": "Turns AC into DC for the motor"
      },
      {
        "id": "esc",
        "role": "Drives the motor coils"
      },
      {
        "id": "microcontroller",
        "role": "Controls speed and light"
      },
      {
        "id": "infrared_sensor",
        "role": "Receives the remote's signal"
      },
      {
        "id": "remote_control",
        "role": "The handheld remote"
      },
      {
        "id": "battery",
        "role": "Powers the remote"
      },
      {
        "id": "push_button",
        "role": "Buttons on the remote"
      },
      {
        "id": "led",
        "role": "The light kit"
      },
      {
        "id": "glass_panel",
        "role": "Glass light cover"
      }
    ],
    "connections": [
      [
        "ceiling_bracket",
        "fan_canopy",
        "mount"
      ],
      [
        "ceiling_bracket",
        "downrod",
        "mount"
      ],
      [
        "downrod",
        "motor_housing",
        "mount"
      ],
      [
        "motor_housing",
        "electric_motor",
        "mount"
      ],
      [
        "motor_housing",
        "led",
        "mount"
      ],
      [
        "electric_motor",
        "fan_bearings",
        "mount"
      ],
      [
        "electric_motor",
        "hall_sensor",
        "mount"
      ],
      [
        "electric_motor",
        "blade_irons",
        "motion"
      ],
      [
        "blade_irons",
        "fan_blades",
        "mount"
      ],
      [
        "fan_canopy",
        "wiringharness",
        "mount"
      ],
      [
        "wiringharness",
        "copper_wire",
        "power"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "esc",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "esc",
        "electric_motor",
        "power"
      ],
      [
        "hall_sensor",
        "esc",
        "data"
      ],
      [
        "microcontroller",
        "esc",
        "data"
      ],
      [
        "infrared_sensor",
        "microcontroller",
        "data"
      ],
      [
        "remote_control",
        "infrared_sensor",
        "data"
      ],
      [
        "battery",
        "remote_control",
        "power"
      ],
      [
        "push_button",
        "remote_control",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "led",
        "glass_panel",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Understanding ceiling fan components (Hunter Fan)",
        "url": "https://support.hunterfan.com/hc/en-us/articles/115001407814"
      },
      {
        "title": "Understanding remote control ceiling fans (Fix.com)",
        "url": "https://www.fix.com/blog/understanding-remote-control-ceiling-fans"
      },
      {
        "title": "Ceiling fan having a remote control receiver (US patent 6,015,274)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6015274"
      }
    ]
  },
  {
    "domain": "home",
    "id": "speaker_box",
    "name": "Speaker Box",
    "icon": "🔊",
    "story": "Plays music with bass and clear highs.",
    "parts": [
      {
        "id": "wood_panels",
        "role": "The speaker box"
      },
      {
        "id": "speaker_grille",
        "role": "Protects the drivers"
      },
      {
        "id": "waterproofing",
        "role": "Seals out water"
      },
      {
        "id": "speaker",
        "role": "The woofer for low notes"
      },
      {
        "id": "tweeter",
        "role": "Plays high notes"
      },
      {
        "id": "passive_radiator",
        "role": "Adds deep bass"
      },
      {
        "id": "crossover",
        "role": "Splits low and high notes"
      },
      {
        "id": "amplifier",
        "role": "Class-D amplifier"
      },
      {
        "id": "dac",
        "role": "Turns data into sound"
      },
      {
        "id": "digital_signal_processor",
        "role": "Shapes the sound"
      },
      {
        "id": "firmware_basic",
        "role": "The speaker's software"
      },
      {
        "id": "bluetooth",
        "role": "Receives music from a phone"
      },
      {
        "id": "antenna",
        "role": "Bluetooth antenna"
      },
      {
        "id": "microphone",
        "role": "For hands-free calls"
      },
      {
        "id": "push_button",
        "role": "Play and volume buttons"
      },
      {
        "id": "led",
        "role": "Status lights"
      },
      {
        "id": "usb_port",
        "role": "Charging port"
      },
      {
        "id": "power_management",
        "role": "Controls charging and power"
      },
      {
        "id": "battery",
        "role": "Rechargeable battery"
      },
      {
        "id": "bms",
        "role": "Protects the battery"
      }
    ],
    "connections": [
      [
        "bluetooth",
        "antenna",
        "data"
      ],
      [
        "bluetooth",
        "digital_signal_processor",
        "data"
      ],
      [
        "digital_signal_processor",
        "firmware_basic",
        "command"
      ],
      [
        "digital_signal_processor",
        "dac",
        "data"
      ],
      [
        "dac",
        "amplifier",
        "data"
      ],
      [
        "amplifier",
        "crossover",
        "data"
      ],
      [
        "crossover",
        "speaker",
        "data"
      ],
      [
        "crossover",
        "tweeter",
        "data"
      ],
      [
        "speaker",
        "passive_radiator",
        "flow"
      ],
      [
        "microphone",
        "digital_signal_processor",
        "data"
      ],
      [
        "push_button",
        "digital_signal_processor",
        "data"
      ],
      [
        "digital_signal_processor",
        "led",
        "data"
      ],
      [
        "usb_port",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "battery",
        "power"
      ],
      [
        "battery",
        "bms",
        "data"
      ],
      [
        "power_management",
        "amplifier",
        "power"
      ],
      [
        "power_management",
        "digital_signal_processor",
        "power"
      ],
      [
        "wood_panels",
        "speaker",
        "mount"
      ],
      [
        "wood_panels",
        "tweeter",
        "mount"
      ],
      [
        "wood_panels",
        "passive_radiator",
        "mount"
      ],
      [
        "wood_panels",
        "speaker_grille",
        "mount"
      ],
      [
        "wood_panels",
        "waterproofing",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Inside a Bluetooth speaker: teardown guide (Electronics Notes)",
        "url": "https://www.electronics-notes.com/articles/connectivity/bluetooth/bluetooth-loudspeaker-inside-circuit-blocks-teardown.php"
      },
      {
        "title": "How Bluetooth speakers actually work (SoundGuys)",
        "url": "https://www.soundguys.com/how-bluetooth-speakers-actually-work-its-not-magic-146927/"
      },
      {
        "title": "Class-AB vs Class-D amplifiers for Bluetooth speakers (Texas Instruments)",
        "url": "https://ti.com/lit/pdf/ssztae4"
      }
    ]
  },
  {
    "domain": "home",
    "id": "television",
    "name": "Television",
    "icon": "📺",
    "story": "Shows moving pictures and sound in the home.",
    "parts": [
      {
        "id": "tv_stand",
        "role": "Holds the TV up"
      },
      {
        "id": "lcd_panel",
        "role": "Shows the picture"
      },
      {
        "id": "light_diffuser",
        "role": "Spreads the light evenly"
      },
      {
        "id": "backlight",
        "role": "LED strips behind the screen"
      },
      {
        "id": "led_driver",
        "role": "Powers the backlight"
      },
      {
        "id": "tcon_board",
        "role": "Drives the pixel rows"
      },
      {
        "id": "cpu",
        "role": "The main board processor"
      },
      {
        "id": "ram",
        "role": "Working memory"
      },
      {
        "id": "ssd",
        "role": "Stores apps and settings"
      },
      {
        "id": "os_standard",
        "role": "The smart TV system"
      },
      {
        "id": "video_decoder",
        "role": "Decodes video"
      },
      {
        "id": "tuner",
        "role": "Receives TV channels"
      },
      {
        "id": "hdmi_port",
        "role": "Connects consoles and boxes"
      },
      {
        "id": "usb_port",
        "role": "Plays files from drives"
      },
      {
        "id": "wifi",
        "role": "Streams online video"
      },
      {
        "id": "ethernet_port",
        "role": "Wired internet"
      },
      {
        "id": "amplifier",
        "role": "Drives the speakers"
      },
      {
        "id": "speaker",
        "role": "Plays the sound"
      },
      {
        "id": "infrared_sensor",
        "role": "Receives the remote's signal"
      },
      {
        "id": "remote_control",
        "role": "Changes channels"
      },
      {
        "id": "push_button",
        "role": "Buttons on the TV"
      },
      {
        "id": "power_supply_unit",
        "role": "The power board"
      }
    ],
    "connections": [
      [
        "power_supply_unit",
        "cpu",
        "power"
      ],
      [
        "power_supply_unit",
        "led_driver",
        "power"
      ],
      [
        "power_supply_unit",
        "tcon_board",
        "power"
      ],
      [
        "power_supply_unit",
        "amplifier",
        "power"
      ],
      [
        "led_driver",
        "backlight",
        "power"
      ],
      [
        "cpu",
        "led_driver",
        "data"
      ],
      [
        "backlight",
        "light_diffuser",
        "mount"
      ],
      [
        "light_diffuser",
        "lcd_panel",
        "mount"
      ],
      [
        "tcon_board",
        "lcd_panel",
        "data"
      ],
      [
        "cpu",
        "tcon_board",
        "data"
      ],
      [
        "cpu",
        "video_decoder",
        "data"
      ],
      [
        "tuner",
        "video_decoder",
        "data"
      ],
      [
        "hdmi_port",
        "cpu",
        "data"
      ],
      [
        "usb_port",
        "cpu",
        "data"
      ],
      [
        "wifi",
        "cpu",
        "data"
      ],
      [
        "ethernet_port",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "ram",
        "data"
      ],
      [
        "cpu",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "os_standard",
        "command"
      ],
      [
        "cpu",
        "amplifier",
        "data"
      ],
      [
        "amplifier",
        "speaker",
        "data"
      ],
      [
        "remote_control",
        "infrared_sensor",
        "data"
      ],
      [
        "infrared_sensor",
        "cpu",
        "data"
      ],
      [
        "push_button",
        "cpu",
        "data"
      ],
      [
        "tv_stand",
        "lcd_panel",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "General TV board descriptions (iFixit)",
        "url": "https://www.ifixit.com/Wiki/General_TV_board_descriptions"
      },
      {
        "title": "TV parts explained: a DIY repair guide (TV Parts Today)",
        "url": "https://tvpartstoday.com/blogs/blog/what-basics-should-i-know-about-tv-parts-a-diy-tv-repair-guide"
      }
    ]
  },
  {
    "domain": "home",
    "id": "electric_kettle",
    "name": "Electric Kettle",
    "icon": "🫖",
    "story": "Boils water quickly and switches off by itself.",
    "rules": [
      "cooling"
    ],
    "parts": [
      {
        "id": "kettle_jug",
        "role": "Holds the water"
      },
      {
        "id": "steel",
        "role": "Stainless steel inner wall"
      },
      {
        "id": "kettle_lid",
        "role": "Keeps the steam in"
      },
      {
        "id": "spout",
        "role": "Pours the water"
      },
      {
        "id": "limescale_filter",
        "role": "Catches scale flakes"
      },
      {
        "id": "water_level_window",
        "role": "Shows the water level"
      },
      {
        "id": "heat_insulation",
        "role": "Cool-touch handle"
      },
      {
        "id": "silicone_gasket",
        "role": "Seals the element to the jug"
      },
      {
        "id": "heating_plate",
        "role": "The hidden heating element"
      },
      {
        "id": "steam_tube",
        "role": "Carries steam to the thermostat"
      },
      {
        "id": "bimetal_thermostat",
        "role": "Switches off at the boil"
      },
      {
        "id": "boil_dry_protector",
        "role": "Stops it if switched on empty"
      },
      {
        "id": "thermal_fuse",
        "role": "Last-resort safety cut-out"
      },
      {
        "id": "push_button",
        "role": "The on/off switch"
      },
      {
        "id": "led",
        "role": "The heating light"
      },
      {
        "id": "temperature_sensor",
        "role": "Measures water temperature"
      },
      {
        "id": "microcontroller",
        "role": "Stops at a chosen temperature"
      },
      {
        "id": "cordless_connector",
        "role": "Passes power to the jug"
      },
      {
        "id": "kettle_power_base",
        "role": "The base that plugs in"
      },
      {
        "id": "copper_wire",
        "role": "The power cord"
      }
    ],
    "connections": [
      [
        "copper_wire",
        "kettle_power_base",
        "power"
      ],
      [
        "kettle_power_base",
        "cordless_connector",
        "power"
      ],
      [
        "cordless_connector",
        "thermal_fuse",
        "power"
      ],
      [
        "thermal_fuse",
        "boil_dry_protector",
        "power"
      ],
      [
        "boil_dry_protector",
        "bimetal_thermostat",
        "power"
      ],
      [
        "bimetal_thermostat",
        "heating_plate",
        "power"
      ],
      [
        "bimetal_thermostat",
        "led",
        "power"
      ],
      [
        "heating_plate",
        "boil_dry_protector",
        "mount"
      ],
      [
        "push_button",
        "bimetal_thermostat",
        "motion"
      ],
      [
        "steam_tube",
        "bimetal_thermostat",
        "flow"
      ],
      [
        "kettle_jug",
        "steam_tube",
        "mount"
      ],
      [
        "kettle_lid",
        "kettle_jug",
        "mount"
      ],
      [
        "kettle_jug",
        "heating_plate",
        "mount"
      ],
      [
        "kettle_jug",
        "silicone_gasket",
        "mount"
      ],
      [
        "kettle_jug",
        "steel",
        "mount"
      ],
      [
        "kettle_jug",
        "water_level_window",
        "mount"
      ],
      [
        "kettle_jug",
        "spout",
        "mount"
      ],
      [
        "spout",
        "limescale_filter",
        "mount"
      ],
      [
        "kettle_jug",
        "heat_insulation",
        "mount"
      ],
      [
        "heating_plate",
        "temperature_sensor",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "bimetal_thermostat",
        "data"
      ]
    ],
    "references": [
      {
        "title": "The anatomy of a kettle (Consumer NZ)",
        "url": "https://consumer.org.nz/home-and-living/kitchen/jugs-and-kettles/faulty-kettles-what-can-you-do"
      },
      {
        "title": "ChefsChoice M677 kettle: how it works (iFixit)",
        "url": "https://www.ifixit.com/Device/ChefsChoice_M677"
      },
      {
        "title": "Tea kettle history and design (iFixit)",
        "url": "https://ts.ifixit.com/Device/Tea_Kettle"
      }
    ]
  },
  {
    "domain": "home",
    "id": "washing_machine",
    "name": "Washing Machine",
    "icon": "🧺",
    "story": "Washes clothes with water and a spinning drum.",
    "parts": [
      {
        "id": "washer_cabinet",
        "role": "The outer body"
      },
      {
        "id": "suspension_springs",
        "role": "Hang the tub"
      },
      {
        "id": "shock_absorption",
        "role": "Dampers that calm shaking"
      },
      {
        "id": "counterweight",
        "role": "Concrete weight that steadies the tub"
      },
      {
        "id": "outer_tub",
        "role": "Holds the water"
      },
      {
        "id": "drum_bearings",
        "role": "Let the drum spin smoothly"
      },
      {
        "id": "drum",
        "role": "Holds and tumbles the clothes"
      },
      {
        "id": "electric_motor",
        "role": "Turns the drum"
      },
      {
        "id": "rubber_belt",
        "role": "The drive belt"
      },
      {
        "id": "hall_sensor",
        "role": "Measures motor speed"
      },
      {
        "id": "washer_door",
        "role": "Glass loading door"
      },
      {
        "id": "door_boot_seal",
        "role": "Stops leaks around the door"
      },
      {
        "id": "door_lock",
        "role": "Locks the door during washing"
      },
      {
        "id": "pipe",
        "role": "Water supply hose"
      },
      {
        "id": "water_inlet_valve",
        "role": "Lets water in"
      },
      {
        "id": "detergent_dispenser",
        "role": "Adds soap and softener"
      },
      {
        "id": "pressure_sensor",
        "role": "Measures the water level"
      },
      {
        "id": "heating_plate",
        "role": "Heats the water"
      },
      {
        "id": "temperature_sensor",
        "role": "Measures water temperature"
      },
      {
        "id": "drain_filter",
        "role": "Catches coins and fluff"
      },
      {
        "id": "water_pump",
        "role": "The drain pump"
      },
      {
        "id": "microcontroller",
        "role": "The control board"
      },
      {
        "id": "oled",
        "role": "Shows time and settings"
      },
      {
        "id": "push_button",
        "role": "Programme buttons and dial"
      }
    ],
    "connections": [
      [
        "washer_cabinet",
        "suspension_springs",
        "mount"
      ],
      [
        "suspension_springs",
        "outer_tub",
        "mount"
      ],
      [
        "washer_cabinet",
        "shock_absorption",
        "mount"
      ],
      [
        "shock_absorption",
        "outer_tub",
        "mount"
      ],
      [
        "outer_tub",
        "counterweight",
        "mount"
      ],
      [
        "outer_tub",
        "drum_bearings",
        "mount"
      ],
      [
        "drum_bearings",
        "drum",
        "mount"
      ],
      [
        "outer_tub",
        "electric_motor",
        "mount"
      ],
      [
        "electric_motor",
        "rubber_belt",
        "motion"
      ],
      [
        "rubber_belt",
        "drum",
        "motion"
      ],
      [
        "electric_motor",
        "hall_sensor",
        "mount"
      ],
      [
        "hall_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "electric_motor",
        "data"
      ],
      [
        "washer_cabinet",
        "washer_door",
        "mount"
      ],
      [
        "washer_door",
        "door_boot_seal",
        "mount"
      ],
      [
        "door_boot_seal",
        "outer_tub",
        "mount"
      ],
      [
        "washer_door",
        "door_lock",
        "mount"
      ],
      [
        "microcontroller",
        "door_lock",
        "data"
      ],
      [
        "pipe",
        "water_inlet_valve",
        "flow"
      ],
      [
        "water_inlet_valve",
        "detergent_dispenser",
        "flow"
      ],
      [
        "detergent_dispenser",
        "outer_tub",
        "flow"
      ],
      [
        "microcontroller",
        "water_inlet_valve",
        "data"
      ],
      [
        "outer_tub",
        "pressure_sensor",
        "mount"
      ],
      [
        "pressure_sensor",
        "microcontroller",
        "data"
      ],
      [
        "outer_tub",
        "heating_plate",
        "mount"
      ],
      [
        "heating_plate",
        "temperature_sensor",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "heating_plate",
        "data"
      ],
      [
        "outer_tub",
        "drain_filter",
        "flow"
      ],
      [
        "drain_filter",
        "water_pump",
        "flow"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "washer_cabinet",
        "microcontroller",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "What are the main parts of a washing machine? (Sears PartsDirect)",
        "url": "https://www.searspartsdirect.com/diy/article/what-are-the-main-parts-of-a-washing-machine"
      },
      {
        "title": "Washing machine parts and components explained (Beko)",
        "url": "https://www.beko.co.uk/support/parts-and-accessories/washing-machines"
      },
      {
        "title": "Parts of a washing machine (Whirlpool)",
        "url": "https://whirlpool.com/blog/washers-and-dryers/parts-of-a-washing-machine.html"
      }
    ]
  },
  {
    "domain": "computing",
    "id": "smartphone",
    "name": "Smartphone",
    "icon": "📱",
    "story": "A pocket computer with a camera, phone and apps.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "cpu",
        "role": "Runs the apps (the main chip)"
      },
      {
        "id": "gpu",
        "role": "Draws games and video"
      },
      {
        "id": "ram",
        "role": "Holds apps while they run"
      },
      {
        "id": "ssd",
        "role": "Stores photos and apps"
      },
      {
        "id": "motherboard",
        "role": "The logic board everything connects to"
      },
      {
        "id": "os_standard",
        "role": "Manages the phone"
      },
      {
        "id": "firmware_standard",
        "role": "Starts the phone"
      },
      {
        "id": "driver_full",
        "role": "Lets the system use every sensor and camera"
      },
      {
        "id": "oled",
        "role": "Shows the picture"
      },
      {
        "id": "touchscreen",
        "role": "Senses your fingers"
      },
      {
        "id": "cover_glass",
        "role": "Protects the screen"
      },
      {
        "id": "camera",
        "role": "Takes photos"
      },
      {
        "id": "lens",
        "role": "Focuses light for the camera"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "power_management",
        "role": "Controls charging and power"
      },
      {
        "id": "usb_port",
        "role": "Charging and data port"
      },
      {
        "id": "wireless_charging_coil",
        "role": "Charges without a cable"
      },
      {
        "id": "cellular_modem",
        "role": "Connects to the mobile network"
      },
      {
        "id": "antenna",
        "role": "Sends and receives radio signals"
      },
      {
        "id": "sim_slot",
        "role": "Holds the SIM card"
      },
      {
        "id": "wifi",
        "role": "Connects to Wi-Fi"
      },
      {
        "id": "bluetooth",
        "role": "Connects earbuds and watches"
      },
      {
        "id": "nfc",
        "role": "Tap to pay"
      },
      {
        "id": "gps",
        "role": "Finds your location"
      },
      {
        "id": "audio_chip",
        "role": "Converts sound"
      },
      {
        "id": "microphone",
        "role": "Records your voice"
      },
      {
        "id": "speaker",
        "role": "Plays sound"
      },
      {
        "id": "vibration_motor",
        "role": "Silent alerts"
      },
      {
        "id": "accelerometer",
        "role": "Senses movement and tilt"
      },
      {
        "id": "gyroscope",
        "role": "Senses rotation"
      },
      {
        "id": "proximity_sensor",
        "role": "Turns the screen off near your ear"
      },
      {
        "id": "ambient_light_sensor",
        "role": "Adjusts screen brightness"
      },
      {
        "id": "fingerprint_sensor",
        "role": "Unlocks the phone"
      },
      {
        "id": "push_button",
        "role": "Power and volume buttons"
      },
      {
        "id": "chassisframe",
        "role": "The frame that holds it all"
      }
    ],
    "connections": [
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "usb_port",
        "power_management",
        "power"
      ],
      [
        "wireless_charging_coil",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "motherboard",
        "power"
      ],
      [
        "motherboard",
        "cpu",
        "data"
      ],
      [
        "motherboard",
        "gpu",
        "data"
      ],
      [
        "motherboard",
        "ram",
        "data"
      ],
      [
        "motherboard",
        "ssd",
        "data"
      ],
      [
        "gpu",
        "oled",
        "data"
      ],
      [
        "touchscreen",
        "motherboard",
        "data"
      ],
      [
        "motherboard",
        "camera",
        "data"
      ],
      [
        "motherboard",
        "cellular_modem",
        "data"
      ],
      [
        "cellular_modem",
        "antenna",
        "data"
      ],
      [
        "cellular_modem",
        "sim_slot",
        "data"
      ],
      [
        "motherboard",
        "wifi",
        "data"
      ],
      [
        "wifi",
        "bluetooth",
        "data"
      ],
      [
        "motherboard",
        "nfc",
        "data"
      ],
      [
        "motherboard",
        "gps",
        "data"
      ],
      [
        "gps",
        "antenna",
        "data"
      ],
      [
        "motherboard",
        "audio_chip",
        "data"
      ],
      [
        "audio_chip",
        "microphone",
        "data"
      ],
      [
        "audio_chip",
        "speaker",
        "data"
      ],
      [
        "motherboard",
        "vibration_motor",
        "data"
      ],
      [
        "motherboard",
        "accelerometer",
        "data"
      ],
      [
        "accelerometer",
        "gyroscope",
        "data"
      ],
      [
        "motherboard",
        "proximity_sensor",
        "data"
      ],
      [
        "proximity_sensor",
        "ambient_light_sensor",
        "data"
      ],
      [
        "motherboard",
        "fingerprint_sensor",
        "data"
      ],
      [
        "motherboard",
        "push_button",
        "data"
      ],
      [
        "camera",
        "lens",
        "mount"
      ],
      [
        "chassisframe",
        "motherboard",
        "mount"
      ],
      [
        "chassisframe",
        "battery",
        "mount"
      ],
      [
        "chassisframe",
        "cover_glass",
        "mount"
      ],
      [
        "cover_glass",
        "touchscreen",
        "mount"
      ],
      [
        "cpu",
        "os_standard",
        "command"
      ],
      [
        "cpu",
        "driver_full",
        "command"
      ],
      [
        "motherboard",
        "firmware_standard",
        "command"
      ]
    ],
    "references": [
      {
        "title": "iPhone X teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/iPhone+X+Teardown/98975"
      },
      {
        "title": "iPhone 8 teardown (iFixit)",
        "url": "https://www.ifixit.com/Guide/iPhone+8+Teardown/97481"
      },
      {
        "title": "Fairphone 3 teardown: modular phone parts (iFixit)",
        "url": "https://www.ifixit.com/Teardown/125573"
      }
    ]
  },
  {
    "domain": "computing",
    "id": "laptop",
    "name": "Laptop",
    "icon": "💻",
    "story": "A portable computer with a keyboard, screen and battery.",
    "rules": [
      "power",
      "control",
      "cooling"
    ],
    "parts": [
      {
        "id": "cpu",
        "role": "Does the thinking"
      },
      {
        "id": "gpu",
        "role": "Draws the picture"
      },
      {
        "id": "ram",
        "role": "Holds working data"
      },
      {
        "id": "ssd",
        "role": "Stores files"
      },
      {
        "id": "motherboard",
        "role": "Connects the main parts"
      },
      {
        "id": "keyboard",
        "role": "Lets you type"
      },
      {
        "id": "trackpad",
        "role": "Moves the pointer"
      },
      {
        "id": "oled",
        "role": "Shows the picture"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "power_management",
        "role": "Controls the power"
      },
      {
        "id": "power_jack",
        "role": "Takes in charger power"
      },
      {
        "id": "cooling_systems",
        "role": "Cools the processor"
      },
      {
        "id": "heat_pipe",
        "role": "Carries heat away"
      },
      {
        "id": "thermal_paste",
        "role": "Joins the chip to the cooler"
      },
      {
        "id": "fan_blades",
        "role": "Moves air through the cooler"
      },
      {
        "id": "wifi",
        "role": "Connects to the internet"
      },
      {
        "id": "bluetooth",
        "role": "Connects accessories"
      },
      {
        "id": "speaker",
        "role": "Plays sound"
      },
      {
        "id": "microphone",
        "role": "Records sound"
      },
      {
        "id": "camera",
        "role": "Takes video calls"
      },
      {
        "id": "audio_chip",
        "role": "Converts sound"
      },
      {
        "id": "usb_port",
        "role": "Connects memory sticks and chargers"
      },
      {
        "id": "sd_card_slot",
        "role": "Takes memory cards"
      },
      {
        "id": "display_cable",
        "role": "Carries the picture to the screen"
      },
      {
        "id": "ribbon_cable",
        "role": "Carries keyboard and trackpad signals"
      },
      {
        "id": "hinge",
        "role": "Lets the lid open"
      },
      {
        "id": "chassisframe",
        "role": "Holds everything together"
      },
      {
        "id": "os_standard",
        "role": "Runs the apps"
      },
      {
        "id": "driver_basic",
        "role": "Talks to the hardware"
      },
      {
        "id": "firmware_standard",
        "role": "Starts the laptop"
      }
    ],
    "connections": [
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_jack",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "motherboard",
        "power"
      ],
      [
        "motherboard",
        "cpu",
        "data"
      ],
      [
        "motherboard",
        "gpu",
        "data"
      ],
      [
        "motherboard",
        "ram",
        "data"
      ],
      [
        "motherboard",
        "ssd",
        "data"
      ],
      [
        "motherboard",
        "wifi",
        "data"
      ],
      [
        "wifi",
        "bluetooth",
        "data"
      ],
      [
        "motherboard",
        "audio_chip",
        "data"
      ],
      [
        "audio_chip",
        "speaker",
        "data"
      ],
      [
        "audio_chip",
        "microphone",
        "data"
      ],
      [
        "motherboard",
        "usb_port",
        "data"
      ],
      [
        "motherboard",
        "sd_card_slot",
        "data"
      ],
      [
        "motherboard",
        "ribbon_cable",
        "data"
      ],
      [
        "ribbon_cable",
        "keyboard",
        "data"
      ],
      [
        "ribbon_cable",
        "trackpad",
        "data"
      ],
      [
        "ribbon_cable",
        "camera",
        "data"
      ],
      [
        "gpu",
        "display_cable",
        "data"
      ],
      [
        "display_cable",
        "oled",
        "data"
      ],
      [
        "cpu",
        "cooling_systems",
        "mount"
      ],
      [
        "cpu",
        "thermal_paste",
        "mount"
      ],
      [
        "thermal_paste",
        "heat_pipe",
        "mount"
      ],
      [
        "heat_pipe",
        "cooling_systems",
        "mount"
      ],
      [
        "cooling_systems",
        "fan_blades",
        "mount"
      ],
      [
        "chassisframe",
        "motherboard",
        "mount"
      ],
      [
        "chassisframe",
        "hinge",
        "mount"
      ],
      [
        "hinge",
        "oled",
        "mount"
      ],
      [
        "cpu",
        "os_standard",
        "command"
      ],
      [
        "motherboard",
        "firmware_standard",
        "command"
      ],
      [
        "motherboard",
        "driver_basic",
        "command"
      ]
    ],
    "references": [
      {
        "title": "A basic guide to identifying laptop components (Dell)",
        "url": "https://www.dell.com/support/kbdoc/en-mk/000139511/um-guia-b%C3%A1sico-para-identificar-os-principais-componentes-de-sistema-de-um-notebook?lang=en"
      },
      {
        "title": "How laptops work (HowStuffWorks)",
        "url": "https://computer.howstuffworks.com/laptop.htm"
      },
      {
        "title": "Laptop body parts and hardware components (RF Wireless World)",
        "url": "https://www.rfwireless-world.com/terminology/components/laptop-assembly-body-parts-hardware-components"
      }
    ]
  },
  {
    "domain": "computing",
    "id": "tablet",
    "name": "Tablet",
    "icon": "📲",
    "story": "A flat touchscreen computer for reading, drawing and video.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "cpu",
        "role": "Runs the apps"
      },
      {
        "id": "gpu",
        "role": "Draws the picture"
      },
      {
        "id": "ram",
        "role": "Holds apps while they run"
      },
      {
        "id": "ssd",
        "role": "Stores files"
      },
      {
        "id": "motherboard",
        "role": "The logic board everything connects to"
      },
      {
        "id": "os_standard",
        "role": "Runs the apps"
      },
      {
        "id": "firmware_standard",
        "role": "Starts the tablet"
      },
      {
        "id": "driver_basic",
        "role": "Talks to the hardware"
      },
      {
        "id": "oled",
        "role": "Shows the picture"
      },
      {
        "id": "touchscreen",
        "role": "Senses your fingers"
      },
      {
        "id": "cover_glass",
        "role": "Protects the screen"
      },
      {
        "id": "stylus",
        "role": "Draws and writes precisely"
      },
      {
        "id": "camera",
        "role": "Takes photos and video calls"
      },
      {
        "id": "lens",
        "role": "Focuses light for the camera"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "power_management",
        "role": "Controls charging and power"
      },
      {
        "id": "usb_port",
        "role": "Charging and data port"
      },
      {
        "id": "wifi",
        "role": "Connects to the internet"
      },
      {
        "id": "bluetooth",
        "role": "Connects the stylus and earbuds"
      },
      {
        "id": "audio_chip",
        "role": "Converts sound"
      },
      {
        "id": "speaker",
        "role": "Plays sound"
      },
      {
        "id": "microphone",
        "role": "Records sound"
      },
      {
        "id": "accelerometer",
        "role": "Turns the picture when you rotate it"
      },
      {
        "id": "ambient_light_sensor",
        "role": "Adjusts screen brightness"
      },
      {
        "id": "push_button",
        "role": "Power and volume buttons"
      },
      {
        "id": "chassisframe",
        "role": "The frame that holds it all"
      }
    ],
    "connections": [
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "usb_port",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "motherboard",
        "power"
      ],
      [
        "motherboard",
        "cpu",
        "data"
      ],
      [
        "motherboard",
        "gpu",
        "data"
      ],
      [
        "motherboard",
        "ram",
        "data"
      ],
      [
        "motherboard",
        "ssd",
        "data"
      ],
      [
        "gpu",
        "oled",
        "data"
      ],
      [
        "touchscreen",
        "motherboard",
        "data"
      ],
      [
        "stylus",
        "bluetooth",
        "data"
      ],
      [
        "motherboard",
        "camera",
        "data"
      ],
      [
        "motherboard",
        "wifi",
        "data"
      ],
      [
        "wifi",
        "bluetooth",
        "data"
      ],
      [
        "motherboard",
        "audio_chip",
        "data"
      ],
      [
        "audio_chip",
        "speaker",
        "data"
      ],
      [
        "audio_chip",
        "microphone",
        "data"
      ],
      [
        "motherboard",
        "accelerometer",
        "data"
      ],
      [
        "motherboard",
        "ambient_light_sensor",
        "data"
      ],
      [
        "motherboard",
        "push_button",
        "data"
      ],
      [
        "camera",
        "lens",
        "mount"
      ],
      [
        "chassisframe",
        "motherboard",
        "mount"
      ],
      [
        "chassisframe",
        "battery",
        "mount"
      ],
      [
        "chassisframe",
        "cover_glass",
        "mount"
      ],
      [
        "cover_glass",
        "touchscreen",
        "mount"
      ],
      [
        "cpu",
        "os_standard",
        "command"
      ],
      [
        "cpu",
        "driver_basic",
        "command"
      ],
      [
        "motherboard",
        "firmware_standard",
        "command"
      ]
    ],
    "references": [
      {
        "title": "iPad 7 teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/iPad+7+Teardown/126291"
      },
      {
        "title": "iPad 6 teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/iPad+6+Teardown/105416"
      },
      {
        "title": "iPad Air teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/iPad+Air+Teardown/18907"
      }
    ]
  },
  {
    "domain": "computing",
    "id": "smartwatch",
    "name": "Smartwatch",
    "icon": "⌚",
    "story": "A wrist computer that counts steps and reads heart signals.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "cpu",
        "role": "Runs the watch"
      },
      {
        "id": "ram",
        "role": "Holds apps while they run"
      },
      {
        "id": "ssd",
        "role": "Stores apps and data"
      },
      {
        "id": "motherboard",
        "role": "The tiny board everything connects to"
      },
      {
        "id": "os_lite",
        "role": "Runs the watch apps"
      },
      {
        "id": "firmware_basic",
        "role": "Starts the watch"
      },
      {
        "id": "oled",
        "role": "Shows the time and messages"
      },
      {
        "id": "touchscreen",
        "role": "Senses your taps"
      },
      {
        "id": "cover_glass",
        "role": "Protects the screen"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "power_management",
        "role": "Controls charging"
      },
      {
        "id": "wireless_charging_coil",
        "role": "Charges on its pad"
      },
      {
        "id": "heart_rate_sensor",
        "role": "Measures your pulse with light"
      },
      {
        "id": "ecg_electrodes",
        "role": "Reads heart signals"
      },
      {
        "id": "accelerometer",
        "role": "Counts steps"
      },
      {
        "id": "gyroscope",
        "role": "Senses rotation"
      },
      {
        "id": "bluetooth",
        "role": "Connects to a phone"
      },
      {
        "id": "wifi",
        "role": "Connects to Wi-Fi"
      },
      {
        "id": "gps",
        "role": "Tracks runs and walks"
      },
      {
        "id": "antenna",
        "role": "Sends and receives radio signals"
      },
      {
        "id": "vibration_motor",
        "role": "Taps your wrist for alerts"
      },
      {
        "id": "microphone",
        "role": "Takes voice commands"
      },
      {
        "id": "speaker",
        "role": "Plays alarms"
      },
      {
        "id": "push_button",
        "role": "The crown and side button"
      },
      {
        "id": "watch_strap",
        "role": "Holds it on your wrist"
      },
      {
        "id": "chassisframe",
        "role": "The watch case"
      }
    ],
    "connections": [
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "wireless_charging_coil",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "motherboard",
        "power"
      ],
      [
        "motherboard",
        "cpu",
        "data"
      ],
      [
        "motherboard",
        "ram",
        "data"
      ],
      [
        "motherboard",
        "ssd",
        "data"
      ],
      [
        "cpu",
        "oled",
        "data"
      ],
      [
        "touchscreen",
        "motherboard",
        "data"
      ],
      [
        "motherboard",
        "heart_rate_sensor",
        "data"
      ],
      [
        "motherboard",
        "ecg_electrodes",
        "data"
      ],
      [
        "motherboard",
        "accelerometer",
        "data"
      ],
      [
        "accelerometer",
        "gyroscope",
        "data"
      ],
      [
        "motherboard",
        "bluetooth",
        "data"
      ],
      [
        "bluetooth",
        "wifi",
        "data"
      ],
      [
        "motherboard",
        "gps",
        "data"
      ],
      [
        "gps",
        "antenna",
        "data"
      ],
      [
        "bluetooth",
        "antenna",
        "data"
      ],
      [
        "motherboard",
        "vibration_motor",
        "data"
      ],
      [
        "motherboard",
        "microphone",
        "data"
      ],
      [
        "motherboard",
        "speaker",
        "data"
      ],
      [
        "motherboard",
        "push_button",
        "data"
      ],
      [
        "chassisframe",
        "motherboard",
        "mount"
      ],
      [
        "chassisframe",
        "battery",
        "mount"
      ],
      [
        "chassisframe",
        "cover_glass",
        "mount"
      ],
      [
        "cover_glass",
        "touchscreen",
        "mount"
      ],
      [
        "chassisframe",
        "watch_strap",
        "mount"
      ],
      [
        "cpu",
        "os_lite",
        "command"
      ],
      [
        "motherboard",
        "firmware_basic",
        "command"
      ]
    ],
    "references": [
      {
        "title": "Apple Watch Series 4 teardown (iFixit)",
        "url": "https://www.ifixit.com/teardown/apple-watch-series-4-teardown/113044"
      },
      {
        "title": "OnePlus Watch teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/OnePlus+Watch+Teardown/143532"
      },
      {
        "title": "Motorola Moto 360 teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/Motorola+Moto+360+Teardown/28891"
      }
    ]
  },
  {
    "domain": "computing",
    "id": "desktop_computer",
    "name": "Desktop Computer",
    "icon": "🖥️",
    "story": "A full computer built from separate parts on a motherboard.",
    "rules": [
      "control",
      "cooling"
    ],
    "parts": [
      {
        "id": "computer_case",
        "role": "Holds and protects the parts"
      },
      {
        "id": "power_supply_unit",
        "role": "Turns mains power into computer power"
      },
      {
        "id": "motherboard",
        "role": "Connects all the parts"
      },
      {
        "id": "cpu",
        "role": "Does the thinking"
      },
      {
        "id": "thermal_paste",
        "role": "Joins the chip to the cooler"
      },
      {
        "id": "heat_pipe",
        "role": "Carries heat away from the chip"
      },
      {
        "id": "cooling_systems",
        "role": "The CPU cooler"
      },
      {
        "id": "fan_blades",
        "role": "Case fans that move air through"
      },
      {
        "id": "gpu",
        "role": "The graphics card that draws the picture"
      },
      {
        "id": "ram",
        "role": "Holds working data"
      },
      {
        "id": "ssd",
        "role": "Starts the computer fast"
      },
      {
        "id": "hard_disks",
        "role": "Stores large files"
      },
      {
        "id": "cmos_battery",
        "role": "Keeps the clock running when unplugged"
      },
      {
        "id": "firmware_advanced",
        "role": "Starts the board"
      },
      {
        "id": "os_advanced",
        "role": "Runs the computer"
      },
      {
        "id": "driver_full",
        "role": "Talks to every device"
      },
      {
        "id": "usb_port",
        "role": "Connects keyboard, mouse and drives"
      },
      {
        "id": "keyboard",
        "role": "Lets you type"
      },
      {
        "id": "mouse",
        "role": "Moves the pointer"
      },
      {
        "id": "ethernet_port",
        "role": "Wired internet"
      },
      {
        "id": "wifi",
        "role": "Wireless internet"
      },
      {
        "id": "audio_chip",
        "role": "Converts sound"
      },
      {
        "id": "speaker",
        "role": "Plays sound"
      },
      {
        "id": "microphone",
        "role": "Records sound"
      },
      {
        "id": "hdmi_port",
        "role": "Sends the picture to the monitor"
      },
      {
        "id": "oled",
        "role": "The monitor"
      }
    ],
    "connections": [
      [
        "power_supply_unit",
        "motherboard",
        "power"
      ],
      [
        "power_supply_unit",
        "gpu",
        "power"
      ],
      [
        "power_supply_unit",
        "ssd",
        "power"
      ],
      [
        "power_supply_unit",
        "hard_disks",
        "power"
      ],
      [
        "power_supply_unit",
        "fan_blades",
        "power"
      ],
      [
        "cmos_battery",
        "motherboard",
        "power"
      ],
      [
        "motherboard",
        "cpu",
        "data"
      ],
      [
        "motherboard",
        "gpu",
        "data"
      ],
      [
        "motherboard",
        "ram",
        "data"
      ],
      [
        "motherboard",
        "ssd",
        "data"
      ],
      [
        "motherboard",
        "hard_disks",
        "data"
      ],
      [
        "motherboard",
        "usb_port",
        "data"
      ],
      [
        "usb_port",
        "keyboard",
        "data"
      ],
      [
        "usb_port",
        "mouse",
        "data"
      ],
      [
        "motherboard",
        "ethernet_port",
        "data"
      ],
      [
        "motherboard",
        "wifi",
        "data"
      ],
      [
        "motherboard",
        "audio_chip",
        "data"
      ],
      [
        "audio_chip",
        "speaker",
        "data"
      ],
      [
        "audio_chip",
        "microphone",
        "data"
      ],
      [
        "gpu",
        "hdmi_port",
        "data"
      ],
      [
        "hdmi_port",
        "oled",
        "data"
      ],
      [
        "computer_case",
        "motherboard",
        "mount"
      ],
      [
        "computer_case",
        "power_supply_unit",
        "mount"
      ],
      [
        "computer_case",
        "fan_blades",
        "mount"
      ],
      [
        "cpu",
        "thermal_paste",
        "mount"
      ],
      [
        "thermal_paste",
        "heat_pipe",
        "mount"
      ],
      [
        "heat_pipe",
        "cooling_systems",
        "mount"
      ],
      [
        "motherboard",
        "firmware_advanced",
        "command"
      ],
      [
        "cpu",
        "os_advanced",
        "command"
      ],
      [
        "cpu",
        "driver_full",
        "command"
      ]
    ],
    "references": [
      {
        "title": "A basic guide to identifying the major components in a desktop (Dell)",
        "url": "https://www.dell.com/support/kbdoc/en-ie/000138912/a-basic-guide-to-identifying-the-major-components-in-a-desktop-system"
      },
      {
        "title": "The anatomy of a PC (Corsair)",
        "url": "https://www.corsair.com/us/en/explorer/diy-builder/blogs/the-anatomy-of-a-pc/"
      },
      {
        "title": "What's inside my computer? (HowStuffWorks)",
        "url": "https://computer.howstuffworks.com/inside-computer.htm"
      }
    ]
  },
  {
    "domain": "computing",
    "id": "game_console",
    "name": "Game Console",
    "icon": "🎮",
    "story": "A games computer that connects to a television.",
    "rules": [
      "control",
      "cooling"
    ],
    "parts": [
      {
        "id": "computer_case",
        "role": "Holds and protects the parts"
      },
      {
        "id": "power_supply_unit",
        "role": "Turns mains power into console power"
      },
      {
        "id": "motherboard",
        "role": "Connects all the parts"
      },
      {
        "id": "cpu",
        "role": "Runs the game"
      },
      {
        "id": "gpu",
        "role": "Draws the game"
      },
      {
        "id": "ram",
        "role": "Holds the game while it runs"
      },
      {
        "id": "ssd",
        "role": "Stores games"
      },
      {
        "id": "thermal_paste",
        "role": "Joins the chips to the cooler"
      },
      {
        "id": "heat_pipe",
        "role": "Carries heat away"
      },
      {
        "id": "cooling_systems",
        "role": "The heat sink"
      },
      {
        "id": "fan_blades",
        "role": "Blows hot air out"
      },
      {
        "id": "firmware_advanced",
        "role": "Starts the console"
      },
      {
        "id": "os_advanced",
        "role": "Runs the console"
      },
      {
        "id": "driver_full",
        "role": "Talks to the controllers and devices"
      },
      {
        "id": "hdmi_port",
        "role": "Sends the picture to a TV"
      },
      {
        "id": "usb_port",
        "role": "Charges controllers and connects drives"
      },
      {
        "id": "ethernet_port",
        "role": "Wired internet"
      },
      {
        "id": "wifi",
        "role": "Wireless internet"
      },
      {
        "id": "bluetooth",
        "role": "Connects the wireless controller"
      },
      {
        "id": "audio_chip",
        "role": "Makes the game sound"
      },
      {
        "id": "game_controller",
        "role": "Lets the player play"
      },
      {
        "id": "battery",
        "role": "Powers the wireless controller"
      },
      {
        "id": "haptic_feedback",
        "role": "Makes the controller rumble"
      },
      {
        "id": "push_button",
        "role": "The power button"
      }
    ],
    "connections": [
      [
        "power_supply_unit",
        "motherboard",
        "power"
      ],
      [
        "power_supply_unit",
        "fan_blades",
        "power"
      ],
      [
        "battery",
        "game_controller",
        "power"
      ],
      [
        "motherboard",
        "cpu",
        "data"
      ],
      [
        "motherboard",
        "gpu",
        "data"
      ],
      [
        "motherboard",
        "ram",
        "data"
      ],
      [
        "motherboard",
        "ssd",
        "data"
      ],
      [
        "gpu",
        "hdmi_port",
        "data"
      ],
      [
        "motherboard",
        "usb_port",
        "data"
      ],
      [
        "motherboard",
        "ethernet_port",
        "data"
      ],
      [
        "motherboard",
        "wifi",
        "data"
      ],
      [
        "wifi",
        "bluetooth",
        "data"
      ],
      [
        "bluetooth",
        "game_controller",
        "data"
      ],
      [
        "game_controller",
        "haptic_feedback",
        "data"
      ],
      [
        "motherboard",
        "audio_chip",
        "data"
      ],
      [
        "audio_chip",
        "hdmi_port",
        "data"
      ],
      [
        "motherboard",
        "push_button",
        "data"
      ],
      [
        "computer_case",
        "motherboard",
        "mount"
      ],
      [
        "computer_case",
        "power_supply_unit",
        "mount"
      ],
      [
        "computer_case",
        "fan_blades",
        "mount"
      ],
      [
        "cpu",
        "thermal_paste",
        "mount"
      ],
      [
        "gpu",
        "thermal_paste",
        "mount"
      ],
      [
        "thermal_paste",
        "heat_pipe",
        "mount"
      ],
      [
        "heat_pipe",
        "cooling_systems",
        "mount"
      ],
      [
        "motherboard",
        "firmware_advanced",
        "command"
      ],
      [
        "cpu",
        "os_advanced",
        "command"
      ],
      [
        "cpu",
        "driver_full",
        "command"
      ]
    ],
    "references": [
      {
        "title": "PlayStation 5 teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/PlayStation+5+Teardown/138280"
      },
      {
        "title": "PlayStation 4 teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/PlayStation+4+Teardown/19493"
      },
      {
        "title": "Xbox One S teardown (iFixit)",
        "url": "https://www.ifixit.com/Teardown/Xbox+One+S+Teardown/65572"
      }
    ]
  },
  {
    "domain": "flight",
    "id": "drone",
    "name": "Drone",
    "icon": "🚁",
    "story": "A small flying robot steered by a pilot or by software.",
    "rules": [
      "power",
      "control"
    ],
    "parts": [
      {
        "id": "drone_frame",
        "role": "The arms and body"
      },
      {
        "id": "electric_motor",
        "role": "Brushless motors"
      },
      {
        "id": "propellers",
        "role": "Lift and push the drone"
      },
      {
        "id": "esc",
        "role": "Controls each motor's speed"
      },
      {
        "id": "power_distribution_board",
        "role": "Shares battery power"
      },
      {
        "id": "battery",
        "role": "The LiPo battery"
      },
      {
        "id": "power_management",
        "role": "The power module"
      },
      {
        "id": "microcontroller",
        "role": "The flight controller"
      },
      {
        "id": "firmware_basic",
        "role": "The flight software"
      },
      {
        "id": "gyroscope",
        "role": "Senses rotation"
      },
      {
        "id": "accelerometer",
        "role": "Senses tilt and movement"
      },
      {
        "id": "barometer",
        "role": "Measures height"
      },
      {
        "id": "compass_sensor",
        "role": "Finds north"
      },
      {
        "id": "gps",
        "role": "Finds the position"
      },
      {
        "id": "rc_controller",
        "role": "The pilot's handheld controller"
      },
      {
        "id": "rc_receiver",
        "role": "Receives the pilot's commands"
      },
      {
        "id": "telemetry_radio",
        "role": "Sends flight data to the pilot"
      },
      {
        "id": "antenna",
        "role": "Radio antennas"
      },
      {
        "id": "camera",
        "role": "Takes photos and video"
      },
      {
        "id": "gimbal",
        "role": "Keeps the camera steady"
      },
      {
        "id": "video_transmitter",
        "role": "Sends live video"
      },
      {
        "id": "landing_gear",
        "role": "Landing legs"
      },
      {
        "id": "led",
        "role": "Status lights"
      }
    ],
    "connections": [
      [
        "drone_frame",
        "electric_motor",
        "mount"
      ],
      [
        "drone_frame",
        "gimbal",
        "mount"
      ],
      [
        "drone_frame",
        "landing_gear",
        "mount"
      ],
      [
        "drone_frame",
        "battery",
        "mount"
      ],
      [
        "drone_frame",
        "power_distribution_board",
        "mount"
      ],
      [
        "electric_motor",
        "propellers",
        "motion"
      ],
      [
        "esc",
        "electric_motor",
        "power"
      ],
      [
        "power_distribution_board",
        "esc",
        "power"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "power_distribution_board",
        "power"
      ],
      [
        "power_management",
        "microcontroller",
        "power"
      ],
      [
        "microcontroller",
        "esc",
        "data"
      ],
      [
        "microcontroller",
        "firmware_basic",
        "command"
      ],
      [
        "gyroscope",
        "microcontroller",
        "data"
      ],
      [
        "accelerometer",
        "microcontroller",
        "data"
      ],
      [
        "barometer",
        "microcontroller",
        "data"
      ],
      [
        "compass_sensor",
        "gps",
        "mount"
      ],
      [
        "gps",
        "microcontroller",
        "data"
      ],
      [
        "rc_controller",
        "rc_receiver",
        "data"
      ],
      [
        "rc_receiver",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "gimbal",
        "camera",
        "mount"
      ],
      [
        "microcontroller",
        "gimbal",
        "data"
      ],
      [
        "camera",
        "video_transmitter",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Anatomy of a drone (Make:)",
        "url": "https://makezine.com/article/maker-news/anatomy-of-a-drone/"
      },
      {
        "title": "Quadcopter hardware overview (Oscar Liang)",
        "url": "https://oscarliang.com/quadcopter-hardware-overview/"
      },
      {
        "title": "Components of a quadcopter (George Mason University)",
        "url": "https://catsr.vse.gmu.edu/SYST460/DroneComponents.pdf"
      }
    ]
  },
  {
    "domain": "flight",
    "id": "aeroplane",
    "name": "Aeroplane",
    "icon": "✈️",
    "story": "A large aircraft that flies with fixed wings.",
    "parts": [
      {
        "id": "airframe_tube",
        "role": "The fuselage"
      },
      {
        "id": "aluminum",
        "role": "Light, strong structure"
      },
      {
        "id": "cockpit_panel",
        "role": "The pilot's displays"
      },
      {
        "id": "windscreen",
        "role": "Cockpit windows"
      },
      {
        "id": "wing",
        "role": "Makes the lift"
      },
      {
        "id": "aileron",
        "role": "Rolls the wings"
      },
      {
        "id": "wing_flaps",
        "role": "Add lift for landing"
      },
      {
        "id": "slats",
        "role": "Add lift at low speed"
      },
      {
        "id": "spoilers",
        "role": "Dump lift after landing"
      },
      {
        "id": "winglet",
        "role": "Saves fuel at the wing tip"
      },
      {
        "id": "horizontal_stabilizer",
        "role": "Stops the nose bobbing"
      },
      {
        "id": "elevator_surface",
        "role": "Pitches the nose up or down"
      },
      {
        "id": "vertical_stabilizer",
        "role": "The tail fin"
      },
      {
        "id": "tail_rudder",
        "role": "Swings the nose left or right"
      },
      {
        "id": "flight_control_actuator",
        "role": "Moves the control surfaces"
      },
      {
        "id": "cpu",
        "role": "The flight control computer"
      },
      {
        "id": "autonomous_navigation",
        "role": "The autopilot"
      },
      {
        "id": "pitot_tube",
        "role": "Measures airspeed"
      },
      {
        "id": "gps",
        "role": "Finds the position"
      },
      {
        "id": "jet_engines",
        "role": "Provide thrust"
      },
      {
        "id": "fuel_tank",
        "role": "Fuel tanks in the wings"
      },
      {
        "id": "landing_gear",
        "role": "Wheels for take-off and landing"
      },
      {
        "id": "brakes",
        "role": "Stop the plane on the runway"
      },
      {
        "id": "telemetry_radio",
        "role": "Talks to air traffic control"
      },
      {
        "id": "antenna",
        "role": "Radio antennas"
      },
      {
        "id": "seat",
        "role": "Passenger seats"
      },
      {
        "id": "seatbelt",
        "role": "Keeps passengers safe"
      }
    ],
    "connections": [
      [
        "airframe_tube",
        "wing",
        "mount"
      ],
      [
        "airframe_tube",
        "aluminum",
        "mount"
      ],
      [
        "airframe_tube",
        "cockpit_panel",
        "mount"
      ],
      [
        "airframe_tube",
        "windscreen",
        "mount"
      ],
      [
        "wing",
        "aileron",
        "mount"
      ],
      [
        "wing",
        "wing_flaps",
        "mount"
      ],
      [
        "wing",
        "slats",
        "mount"
      ],
      [
        "wing",
        "spoilers",
        "mount"
      ],
      [
        "wing",
        "winglet",
        "mount"
      ],
      [
        "airframe_tube",
        "horizontal_stabilizer",
        "mount"
      ],
      [
        "horizontal_stabilizer",
        "elevator_surface",
        "mount"
      ],
      [
        "airframe_tube",
        "vertical_stabilizer",
        "mount"
      ],
      [
        "vertical_stabilizer",
        "tail_rudder",
        "mount"
      ],
      [
        "wing",
        "jet_engines",
        "mount"
      ],
      [
        "wing",
        "fuel_tank",
        "mount"
      ],
      [
        "fuel_tank",
        "jet_engines",
        "flow"
      ],
      [
        "airframe_tube",
        "landing_gear",
        "mount"
      ],
      [
        "landing_gear",
        "brakes",
        "mount"
      ],
      [
        "flight_control_actuator",
        "aileron",
        "motion"
      ],
      [
        "flight_control_actuator",
        "elevator_surface",
        "motion"
      ],
      [
        "flight_control_actuator",
        "tail_rudder",
        "motion"
      ],
      [
        "flight_control_actuator",
        "wing_flaps",
        "motion"
      ],
      [
        "flight_control_actuator",
        "slats",
        "motion"
      ],
      [
        "flight_control_actuator",
        "spoilers",
        "motion"
      ],
      [
        "cpu",
        "flight_control_actuator",
        "data"
      ],
      [
        "cockpit_panel",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "autonomous_navigation",
        "command"
      ],
      [
        "pitot_tube",
        "cpu",
        "data"
      ],
      [
        "gps",
        "cpu",
        "data"
      ],
      [
        "cpu",
        "jet_engines",
        "data"
      ],
      [
        "cpu",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ],
      [
        "airframe_tube",
        "seat",
        "mount"
      ],
      [
        "seat",
        "seatbelt",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Airplane parts and function (NASA Glenn Research Center)",
        "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/airplane-parts-function"
      },
      {
        "title": "Parts of an airplane (NASA)",
        "url": "https://www.nasa.gov/sites/default/files/files/parts_of_an_airplane_eng_span.pdf"
      },
      {
        "title": "Airplanes: parts of a plane (NASA Glenn)",
        "url": "https://www.grc.nasa.gov/WWW/K-12/UEET/StudentSite/airplanes.html"
      }
    ]
  },
  {
    "domain": "flight",
    "id": "helicopter",
    "name": "Helicopter",
    "icon": "🚁",
    "story": "An aircraft that can hover and take off straight up.",
    "parts": [
      {
        "id": "airframe_tube",
        "role": "The fuselage and cabin"
      },
      {
        "id": "turboshaft_engine",
        "role": "Turns fuel into shaft power"
      },
      {
        "id": "starter_motor",
        "role": "Starts the engine"
      },
      {
        "id": "battery",
        "role": "Powers starting and avionics"
      },
      {
        "id": "fuel_tank",
        "role": "Stores the fuel"
      },
      {
        "id": "clutch",
        "role": "Freewheeling unit for safe landings"
      },
      {
        "id": "gearbox",
        "role": "Main rotor transmission"
      },
      {
        "id": "main_rotor_mast",
        "role": "Carries the rotor"
      },
      {
        "id": "rotor_hub",
        "role": "Holds the blades"
      },
      {
        "id": "rotor_blades",
        "role": "Spinning wings that lift"
      },
      {
        "id": "swashplate",
        "role": "Changes blade angles"
      },
      {
        "id": "pitch_links",
        "role": "Twist each blade"
      },
      {
        "id": "flight_control_actuator",
        "role": "Hydraulic servos"
      },
      {
        "id": "cyclic_stick",
        "role": "Tilts the rotor to move"
      },
      {
        "id": "collective_lever",
        "role": "Changes lift to climb or descend"
      },
      {
        "id": "tail_boom",
        "role": "Holds the tail rotor out"
      },
      {
        "id": "driveshaft",
        "role": "Drives the tail rotor"
      },
      {
        "id": "tail_rotor",
        "role": "Stops the body spinning"
      },
      {
        "id": "tail_rotor_pedals",
        "role": "Steer the nose"
      },
      {
        "id": "landing_gear",
        "role": "The skids"
      },
      {
        "id": "cockpit_panel",
        "role": "Flight displays"
      },
      {
        "id": "gyroscope",
        "role": "Keeps the attitude steady"
      },
      {
        "id": "gps",
        "role": "Finds the position"
      },
      {
        "id": "telemetry_radio",
        "role": "Talks to air traffic control"
      },
      {
        "id": "antenna",
        "role": "Radio antennas"
      }
    ],
    "connections": [
      [
        "fuel_tank",
        "turboshaft_engine",
        "flow"
      ],
      [
        "battery",
        "starter_motor",
        "power"
      ],
      [
        "battery",
        "cockpit_panel",
        "power"
      ],
      [
        "starter_motor",
        "turboshaft_engine",
        "motion"
      ],
      [
        "turboshaft_engine",
        "clutch",
        "motion"
      ],
      [
        "clutch",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "main_rotor_mast",
        "motion"
      ],
      [
        "main_rotor_mast",
        "rotor_hub",
        "motion"
      ],
      [
        "rotor_hub",
        "rotor_blades",
        "mount"
      ],
      [
        "main_rotor_mast",
        "swashplate",
        "mount"
      ],
      [
        "swashplate",
        "pitch_links",
        "motion"
      ],
      [
        "pitch_links",
        "rotor_blades",
        "motion"
      ],
      [
        "flight_control_actuator",
        "swashplate",
        "motion"
      ],
      [
        "cyclic_stick",
        "flight_control_actuator",
        "motion"
      ],
      [
        "collective_lever",
        "flight_control_actuator",
        "motion"
      ],
      [
        "gearbox",
        "driveshaft",
        "motion"
      ],
      [
        "tail_boom",
        "driveshaft",
        "mount"
      ],
      [
        "driveshaft",
        "tail_rotor",
        "motion"
      ],
      [
        "tail_rotor_pedals",
        "tail_rotor",
        "motion"
      ],
      [
        "airframe_tube",
        "tail_boom",
        "mount"
      ],
      [
        "airframe_tube",
        "gearbox",
        "mount"
      ],
      [
        "airframe_tube",
        "turboshaft_engine",
        "mount"
      ],
      [
        "airframe_tube",
        "landing_gear",
        "mount"
      ],
      [
        "airframe_tube",
        "cockpit_panel",
        "mount"
      ],
      [
        "airframe_tube",
        "fuel_tank",
        "mount"
      ],
      [
        "gyroscope",
        "cockpit_panel",
        "data"
      ],
      [
        "gps",
        "cockpit_panel",
        "data"
      ],
      [
        "cockpit_panel",
        "telemetry_radio",
        "data"
      ],
      [
        "telemetry_radio",
        "antenna",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Helicopter Flying Handbook, chapter 4: components and systems (FAA)",
        "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook/hfh_ch04.pdf"
      },
      {
        "title": "The rotor assembly (HowStuffWorks)",
        "url": "https://science.howstuffworks.com/transport/flight/modern/helicopter5.htm"
      },
      {
        "title": "Helicopter rotor (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Helicopter_rotor"
      }
    ]
  },
  {
    "domain": "transport",
    "id": "motorbike",
    "name": "Motorbike",
    "icon": "🏍️",
    "story": "A two-wheeled motor vehicle with an engine and gears.",
    "parts": [
      {
        "id": "chassisframe",
        "role": "The frame that holds everything"
      },
      {
        "id": "petrol_engine",
        "role": "Burns fuel to make power"
      },
      {
        "id": "fuel_tank",
        "role": "Stores the petrol"
      },
      {
        "id": "fuel_injector",
        "role": "Sprays fuel into the engine"
      },
      {
        "id": "air_filter",
        "role": "Cleans the air going in"
      },
      {
        "id": "spark_plug",
        "role": "Lights the fuel"
      },
      {
        "id": "engine_control_unit",
        "role": "Runs the engine"
      },
      {
        "id": "battery",
        "role": "Starts the engine and powers the lights"
      },
      {
        "id": "electric_generator",
        "role": "The alternator that recharges the battery"
      },
      {
        "id": "starter_motor",
        "role": "Turns the engine to start it"
      },
      {
        "id": "wiringharness",
        "role": "Carries power and signals"
      },
      {
        "id": "clutch",
        "role": "Connects the engine to the gearbox"
      },
      {
        "id": "gearbox",
        "role": "Chooses the gear"
      },
      {
        "id": "chain_drive",
        "role": "Drives the rear wheel"
      },
      {
        "id": "exhaust_system",
        "role": "Carries away the burnt gases"
      },
      {
        "id": "radiator",
        "role": "Cools the engine"
      },
      {
        "id": "fork",
        "role": "Holds and steers the front wheel"
      },
      {
        "id": "swingarm",
        "role": "Holds the rear wheel"
      },
      {
        "id": "shock_absorption",
        "role": "The rear shock absorber"
      },
      {
        "id": "handlebar",
        "role": "Steers and holds the controls"
      },
      {
        "id": "throttle",
        "role": "Controls the speed"
      },
      {
        "id": "brake_lever",
        "role": "Works the front brake"
      },
      {
        "id": "control_cable",
        "role": "The clutch cable"
      },
      {
        "id": "brakes",
        "role": "Stop the wheels"
      },
      {
        "id": "abs_system",
        "role": "Stops the wheels locking"
      },
      {
        "id": "wheels",
        "role": "Carry the bike"
      },
      {
        "id": "tyres",
        "role": "Grip the road"
      },
      {
        "id": "headlights",
        "role": "Light the road"
      },
      {
        "id": "instrument_cluster",
        "role": "Shows speed and warnings"
      },
      {
        "id": "seat",
        "role": "Where the rider sits"
      },
      {
        "id": "kickstand",
        "role": "Holds the bike up when parked"
      }
    ],
    "connections": [
      [
        "fuel_tank",
        "fuel_injector",
        "flow"
      ],
      [
        "fuel_injector",
        "petrol_engine",
        "flow"
      ],
      [
        "air_filter",
        "petrol_engine",
        "flow"
      ],
      [
        "petrol_engine",
        "exhaust_system",
        "flow"
      ],
      [
        "petrol_engine",
        "radiator",
        "flow"
      ],
      [
        "engine_control_unit",
        "fuel_injector",
        "data"
      ],
      [
        "engine_control_unit",
        "spark_plug",
        "data"
      ],
      [
        "spark_plug",
        "petrol_engine",
        "mount"
      ],
      [
        "throttle",
        "engine_control_unit",
        "data"
      ],
      [
        "battery",
        "starter_motor",
        "power"
      ],
      [
        "starter_motor",
        "petrol_engine",
        "motion"
      ],
      [
        "petrol_engine",
        "electric_generator",
        "motion"
      ],
      [
        "electric_generator",
        "battery",
        "power"
      ],
      [
        "battery",
        "wiringharness",
        "power"
      ],
      [
        "wiringharness",
        "engine_control_unit",
        "power"
      ],
      [
        "wiringharness",
        "headlights",
        "power"
      ],
      [
        "wiringharness",
        "instrument_cluster",
        "power"
      ],
      [
        "engine_control_unit",
        "instrument_cluster",
        "data"
      ],
      [
        "petrol_engine",
        "clutch",
        "motion"
      ],
      [
        "clutch",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "chain_drive",
        "motion"
      ],
      [
        "chain_drive",
        "wheels",
        "motion"
      ],
      [
        "handlebar",
        "throttle",
        "mount"
      ],
      [
        "handlebar",
        "brake_lever",
        "mount"
      ],
      [
        "handlebar",
        "control_cable",
        "mount"
      ],
      [
        "control_cable",
        "clutch",
        "motion"
      ],
      [
        "brake_lever",
        "brakes",
        "motion"
      ],
      [
        "abs_system",
        "brakes",
        "data"
      ],
      [
        "abs_system",
        "wheels",
        "data"
      ],
      [
        "chassisframe",
        "petrol_engine",
        "mount"
      ],
      [
        "chassisframe",
        "fuel_tank",
        "mount"
      ],
      [
        "chassisframe",
        "fork",
        "mount"
      ],
      [
        "fork",
        "handlebar",
        "mount"
      ],
      [
        "fork",
        "wheels",
        "mount"
      ],
      [
        "fork",
        "headlights",
        "mount"
      ],
      [
        "chassisframe",
        "swingarm",
        "mount"
      ],
      [
        "swingarm",
        "wheels",
        "mount"
      ],
      [
        "swingarm",
        "shock_absorption",
        "mount"
      ],
      [
        "shock_absorption",
        "chassisframe",
        "mount"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "chassisframe",
        "seat",
        "mount"
      ],
      [
        "chassisframe",
        "kickstand",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Motorcycle components (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Motorcycle_parts"
      },
      {
        "title": "Motorcycle and scooter mechanic glossary (Red Seal Program)",
        "url": "https://www.red-seal.ca/eng/trades/motorcyclemech/app-c.shtml"
      },
      {
        "title": "Drivetrain (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Drivetrain"
      }
    ]
  },
  {
    "domain": "agriculture",
    "id": "tractor",
    "name": "Tractor",
    "icon": "🚜",
    "story": "A farm vehicle that pulls and powers farm tools.",
    "parts": [
      {
        "id": "chassisframe",
        "role": "The tractor frame"
      },
      {
        "id": "diesel_engine",
        "role": "Makes the power"
      },
      {
        "id": "fuel_tank",
        "role": "Stores diesel"
      },
      {
        "id": "fuel_injector",
        "role": "Sprays fuel into the engine"
      },
      {
        "id": "air_filter",
        "role": "Cleans the intake air"
      },
      {
        "id": "radiator",
        "role": "Cools the engine"
      },
      {
        "id": "exhaust_system",
        "role": "Carries away fumes"
      },
      {
        "id": "battery",
        "role": "Starts the engine"
      },
      {
        "id": "starter_motor",
        "role": "Turns the engine to start it"
      },
      {
        "id": "electric_generator",
        "role": "The alternator"
      },
      {
        "id": "clutch",
        "role": "Connects the engine to the gearbox"
      },
      {
        "id": "gearbox",
        "role": "Chooses the speed"
      },
      {
        "id": "differential",
        "role": "Lets wheels turn at different speeds"
      },
      {
        "id": "wheels",
        "role": "Big drive wheels"
      },
      {
        "id": "tyres",
        "role": "Grip the field"
      },
      {
        "id": "steering",
        "role": "Turns the front wheels"
      },
      {
        "id": "brakes",
        "role": "Stop the tractor"
      },
      {
        "id": "pto_shaft",
        "role": "Powers the tools behind"
      },
      {
        "id": "hydraulic_pump",
        "role": "Pushes oil under pressure"
      },
      {
        "id": "hydraulic_arm",
        "role": "Lift arms"
      },
      {
        "id": "three_point_hitch",
        "role": "Holds the tools"
      },
      {
        "id": "seat",
        "role": "The driver's seat"
      },
      {
        "id": "rollover_frame",
        "role": "Protects the driver"
      },
      {
        "id": "instrument_cluster",
        "role": "Shows speed and warnings"
      },
      {
        "id": "headlights",
        "role": "Lights for night work"
      }
    ],
    "connections": [
      [
        "fuel_tank",
        "fuel_injector",
        "flow"
      ],
      [
        "fuel_injector",
        "diesel_engine",
        "flow"
      ],
      [
        "air_filter",
        "diesel_engine",
        "flow"
      ],
      [
        "diesel_engine",
        "exhaust_system",
        "flow"
      ],
      [
        "diesel_engine",
        "radiator",
        "flow"
      ],
      [
        "battery",
        "starter_motor",
        "power"
      ],
      [
        "starter_motor",
        "diesel_engine",
        "motion"
      ],
      [
        "diesel_engine",
        "electric_generator",
        "motion"
      ],
      [
        "electric_generator",
        "battery",
        "power"
      ],
      [
        "battery",
        "headlights",
        "power"
      ],
      [
        "battery",
        "instrument_cluster",
        "power"
      ],
      [
        "diesel_engine",
        "clutch",
        "motion"
      ],
      [
        "clutch",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "differential",
        "motion"
      ],
      [
        "differential",
        "wheels",
        "motion"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "steering",
        "wheels",
        "motion"
      ],
      [
        "gearbox",
        "pto_shaft",
        "motion"
      ],
      [
        "diesel_engine",
        "hydraulic_pump",
        "motion"
      ],
      [
        "hydraulic_pump",
        "hydraulic_arm",
        "flow"
      ],
      [
        "hydraulic_arm",
        "three_point_hitch",
        "motion"
      ],
      [
        "chassisframe",
        "diesel_engine",
        "mount"
      ],
      [
        "chassisframe",
        "three_point_hitch",
        "mount"
      ],
      [
        "chassisframe",
        "seat",
        "mount"
      ],
      [
        "chassisframe",
        "rollover_frame",
        "mount"
      ],
      [
        "chassisframe",
        "fuel_tank",
        "mount"
      ],
      [
        "chassisframe",
        "steering",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Top parts of tractors (Tractor Junction)",
        "url": "https://www.tractorjunction.com/blog/top-parts-of-tractors-list-of-tractor-parts-and-accessories/"
      },
      {
        "title": "Tractor terminology (TYM)",
        "url": "https://tym.world/en/all-how-tos-checklists/tractor-terminology/"
      },
      {
        "title": "Important tractor parts and their functions (Tractorkarvan)",
        "url": "https://tractorkarvan.com/blog/list-of-important-tractors-parts-meaning-and-functions"
      }
    ]
  },
  {
    "domain": "agriculture",
    "id": "drip_irrigation",
    "name": "Drip Irrigation System",
    "icon": "💦",
    "story": "Waters plants slowly and saves water.",
    "parts": [
      {
        "id": "water_pump",
        "role": "Pushes the water"
      },
      {
        "id": "water_meter",
        "role": "Measures water used"
      },
      {
        "id": "backflow_preventer",
        "role": "Protects the clean water supply"
      },
      {
        "id": "irrigation_valve",
        "role": "Turns each zone on and off"
      },
      {
        "id": "water_filter",
        "role": "Screen filter stops grit"
      },
      {
        "id": "water_pressure_regulator",
        "role": "Lowers the pressure"
      },
      {
        "id": "fertilizer_injector",
        "role": "Adds fertiliser to the water"
      },
      {
        "id": "pipe",
        "role": "The PVC mainline"
      },
      {
        "id": "vacuum_relief_valve",
        "role": "Lets air in when draining"
      },
      {
        "id": "drip_tubing",
        "role": "Runs along the rows"
      },
      {
        "id": "drip_emitter",
        "role": "Drips water at each plant"
      },
      {
        "id": "flush_valve",
        "role": "Flushes out dirt"
      },
      {
        "id": "pressure_sensor",
        "role": "Checks the line pressure"
      },
      {
        "id": "soil_sensor",
        "role": "Measures soil moisture"
      },
      {
        "id": "rain_sensor",
        "role": "Pauses watering in rain"
      },
      {
        "id": "microcontroller",
        "role": "The irrigation controller"
      },
      {
        "id": "wiringharness",
        "role": "Wires to the valves"
      },
      {
        "id": "wifi",
        "role": "Control from a phone"
      },
      {
        "id": "solar_panels",
        "role": "Powers the controller"
      },
      {
        "id": "battery",
        "role": "Stores solar power"
      }
    ],
    "connections": [
      [
        "water_pump",
        "water_meter",
        "flow"
      ],
      [
        "water_meter",
        "backflow_preventer",
        "flow"
      ],
      [
        "backflow_preventer",
        "irrigation_valve",
        "flow"
      ],
      [
        "irrigation_valve",
        "water_filter",
        "flow"
      ],
      [
        "water_filter",
        "water_pressure_regulator",
        "flow"
      ],
      [
        "water_pressure_regulator",
        "pipe",
        "flow"
      ],
      [
        "fertilizer_injector",
        "pipe",
        "flow"
      ],
      [
        "pipe",
        "vacuum_relief_valve",
        "flow"
      ],
      [
        "pipe",
        "drip_tubing",
        "flow"
      ],
      [
        "drip_tubing",
        "drip_emitter",
        "flow"
      ],
      [
        "drip_tubing",
        "flush_valve",
        "flow"
      ],
      [
        "pressure_sensor",
        "pipe",
        "mount"
      ],
      [
        "pressure_sensor",
        "microcontroller",
        "data"
      ],
      [
        "soil_sensor",
        "microcontroller",
        "data"
      ],
      [
        "rain_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "wiringharness",
        "data"
      ],
      [
        "wiringharness",
        "irrigation_valve",
        "data"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ],
      [
        "solar_panels",
        "battery",
        "power"
      ],
      [
        "battery",
        "microcontroller",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Drip irrigation for the yard and garden (Washington State University Extension)",
        "url": "https://pubs.extension.wsu.edu/?p=10481"
      },
      {
        "title": "Drip irrigation fundamentals (University of Arkansas Extension)",
        "url": "https://uaex.uada.edu/publications/pdf/FSA6179.pdf"
      },
      {
        "title": "Subsurface drip irrigation components (Kansas State University)",
        "url": "https://bookstore.ksre.ksu.edu/download/subsurface-drip-irrigation-sdi-components-minimum-requirements_MF2576"
      }
    ]
  },
  {
    "domain": "agriculture",
    "id": "seed_drill",
    "name": "Seed Drill",
    "icon": "🌱",
    "story": "Plants seeds in neat, even rows.",
    "parts": [
      {
        "id": "three_point_hitch",
        "role": "Joins the drill to the tractor"
      },
      {
        "id": "steel",
        "role": "The drill frame"
      },
      {
        "id": "hopper",
        "role": "Holds the seed"
      },
      {
        "id": "fertilizer_hopper",
        "role": "Holds fertiliser"
      },
      {
        "id": "seed_metering",
        "role": "Releases seed at an even rate"
      },
      {
        "id": "wheels",
        "role": "Land wheels drive the meter"
      },
      {
        "id": "tyres",
        "role": "Grip the ground"
      },
      {
        "id": "chain_drive",
        "role": "Carries drive to the meter"
      },
      {
        "id": "gearbox",
        "role": "Sets the seed rate"
      },
      {
        "id": "electric_motor",
        "role": "Electric meter drive on modern drills"
      },
      {
        "id": "seed_tube",
        "role": "Carries seed to the soil"
      },
      {
        "id": "coulter_disc",
        "role": "Cuts through the soil"
      },
      {
        "id": "furrow_opener",
        "role": "Makes the furrow"
      },
      {
        "id": "press_wheel",
        "role": "Firms soil over the seed"
      },
      {
        "id": "covering_harrow",
        "role": "Covers the seed"
      },
      {
        "id": "row_marker",
        "role": "Marks the next pass"
      },
      {
        "id": "seed_flow_sensor",
        "role": "Checks seeds are flowing"
      },
      {
        "id": "microcontroller",
        "role": "The seed monitor"
      },
      {
        "id": "oled",
        "role": "Shows sowing status"
      },
      {
        "id": "gps",
        "role": "Guides and records sowing"
      }
    ],
    "connections": [
      [
        "three_point_hitch",
        "steel",
        "mount"
      ],
      [
        "steel",
        "hopper",
        "mount"
      ],
      [
        "steel",
        "fertilizer_hopper",
        "mount"
      ],
      [
        "steel",
        "wheels",
        "mount"
      ],
      [
        "steel",
        "coulter_disc",
        "mount"
      ],
      [
        "steel",
        "furrow_opener",
        "mount"
      ],
      [
        "steel",
        "press_wheel",
        "mount"
      ],
      [
        "steel",
        "covering_harrow",
        "mount"
      ],
      [
        "steel",
        "row_marker",
        "mount"
      ],
      [
        "hopper",
        "seed_metering",
        "flow"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "wheels",
        "chain_drive",
        "motion"
      ],
      [
        "chain_drive",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "seed_metering",
        "motion"
      ],
      [
        "electric_motor",
        "seed_metering",
        "motion"
      ],
      [
        "seed_metering",
        "seed_tube",
        "flow"
      ],
      [
        "fertilizer_hopper",
        "seed_tube",
        "flow"
      ],
      [
        "seed_tube",
        "furrow_opener",
        "flow"
      ],
      [
        "coulter_disc",
        "furrow_opener",
        "mount"
      ],
      [
        "seed_tube",
        "seed_flow_sensor",
        "mount"
      ],
      [
        "seed_flow_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "gps",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "electric_motor",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Angle adjustment device for disc-type coulters (US patent 10,842,070)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10842070"
      },
      {
        "title": "Agricultural drills: fluted-roll seed metering (US patent 4,587,909)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4587909"
      },
      {
        "title": "Agricultural implement seed meter (US patent 7,669,539)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7669539"
      }
    ]
  },
  {
    "domain": "agriculture",
    "id": "combine_harvester",
    "name": "Combine Harvester",
    "icon": "🌾",
    "story": "Cuts, threshes and collects grain in one machine.",
    "parts": [
      {
        "id": "grain_header",
        "role": "Gathers and cuts the crop"
      },
      {
        "id": "crop_reel",
        "role": "Pushes crop to the cutter"
      },
      {
        "id": "cutter_blade",
        "role": "The cutter bar"
      },
      {
        "id": "header_auger",
        "role": "Moves crop to the centre"
      },
      {
        "id": "feederhouse",
        "role": "Lifts crop into the machine"
      },
      {
        "id": "threshing_drum",
        "role": "Beats the grain free"
      },
      {
        "id": "concave",
        "role": "Curved grate under the drum"
      },
      {
        "id": "straw_walkers",
        "role": "Shake out the last grain"
      },
      {
        "id": "straw_chopper",
        "role": "Chops and spreads straw"
      },
      {
        "id": "grain_sieves",
        "role": "Sort grain from chaff"
      },
      {
        "id": "fan_blades",
        "role": "Cleaning fan blows chaff away"
      },
      {
        "id": "clean_grain_elevator",
        "role": "Lifts grain to the tank"
      },
      {
        "id": "grain_tank",
        "role": "Holds the grain"
      },
      {
        "id": "unloading_auger",
        "role": "Empties the tank"
      },
      {
        "id": "diesel_engine",
        "role": "Powers everything"
      },
      {
        "id": "fuel_tank",
        "role": "Stores diesel"
      },
      {
        "id": "rubber_belt",
        "role": "Drive belts"
      },
      {
        "id": "gearbox",
        "role": "Hydrostatic drive"
      },
      {
        "id": "wheels",
        "role": "Carry the combine"
      },
      {
        "id": "tyres",
        "role": "Grip the field"
      },
      {
        "id": "steering",
        "role": "Steers the machine"
      },
      {
        "id": "hydraulic_pump",
        "role": "Pushes oil"
      },
      {
        "id": "hydraulic_arm",
        "role": "Raises the header"
      },
      {
        "id": "cockpit_panel",
        "role": "Cab displays"
      },
      {
        "id": "grain_loss_sensor",
        "role": "Measures lost grain"
      },
      {
        "id": "gps",
        "role": "Guides and maps yield"
      }
    ],
    "connections": [
      [
        "grain_header",
        "crop_reel",
        "mount"
      ],
      [
        "grain_header",
        "cutter_blade",
        "mount"
      ],
      [
        "grain_header",
        "header_auger",
        "mount"
      ],
      [
        "crop_reel",
        "cutter_blade",
        "motion"
      ],
      [
        "cutter_blade",
        "header_auger",
        "motion"
      ],
      [
        "header_auger",
        "feederhouse",
        "motion"
      ],
      [
        "feederhouse",
        "threshing_drum",
        "motion"
      ],
      [
        "threshing_drum",
        "concave",
        "mount"
      ],
      [
        "concave",
        "grain_sieves",
        "motion"
      ],
      [
        "threshing_drum",
        "straw_walkers",
        "motion"
      ],
      [
        "straw_walkers",
        "straw_chopper",
        "motion"
      ],
      [
        "straw_walkers",
        "grain_loss_sensor",
        "mount"
      ],
      [
        "fan_blades",
        "grain_sieves",
        "flow"
      ],
      [
        "grain_sieves",
        "clean_grain_elevator",
        "motion"
      ],
      [
        "clean_grain_elevator",
        "grain_tank",
        "motion"
      ],
      [
        "grain_tank",
        "unloading_auger",
        "motion"
      ],
      [
        "fuel_tank",
        "diesel_engine",
        "flow"
      ],
      [
        "diesel_engine",
        "rubber_belt",
        "motion"
      ],
      [
        "rubber_belt",
        "threshing_drum",
        "motion"
      ],
      [
        "rubber_belt",
        "fan_blades",
        "motion"
      ],
      [
        "diesel_engine",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "wheels",
        "motion"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "steering",
        "wheels",
        "motion"
      ],
      [
        "diesel_engine",
        "hydraulic_pump",
        "motion"
      ],
      [
        "hydraulic_pump",
        "hydraulic_arm",
        "flow"
      ],
      [
        "hydraulic_arm",
        "feederhouse",
        "motion"
      ],
      [
        "grain_loss_sensor",
        "cockpit_panel",
        "data"
      ],
      [
        "gps",
        "cockpit_panel",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Combine harvester (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Combine_harvester"
      },
      {
        "title": "How do combine harvesters work? (Explain that Stuff)",
        "url": "https://explainthatstuff.com/howcombineharvesterswork.html"
      },
      {
        "title": "Combine information sheet (Hartpury University)",
        "url": "https://www.hartpury.ac.uk/media/0a0d2ln5/combine-information-sheet.pdf"
      }
    ]
  },
  {
    "domain": "agriculture",
    "id": "greenhouse",
    "name": "Greenhouse",
    "icon": "🏡",
    "story": "Grows plants with warmth and light all year.",
    "parts": [
      {
        "id": "concrete",
        "role": "The foundation"
      },
      {
        "id": "aluminum",
        "role": "The aluminium frame"
      },
      {
        "id": "glass_panel",
        "role": "Lets light in and keeps warmth"
      },
      {
        "id": "roof_vents",
        "role": "Let hot air out"
      },
      {
        "id": "electric_motor",
        "role": "Opens the vents"
      },
      {
        "id": "fan_blades",
        "role": "Exhaust fans"
      },
      {
        "id": "evaporative_cooling_pad",
        "role": "Cools incoming air"
      },
      {
        "id": "water_pump",
        "role": "Wets the pads and waters plants"
      },
      {
        "id": "shade_screen",
        "role": "Blocks strong sun"
      },
      {
        "id": "greenhouse_heater",
        "role": "Keeps it warm"
      },
      {
        "id": "led",
        "role": "Grow lights"
      },
      {
        "id": "temperature_sensor",
        "role": "Measures temperature"
      },
      {
        "id": "humidity_sensor",
        "role": "Measures humidity"
      },
      {
        "id": "co2_sensor",
        "role": "Measures carbon dioxide"
      },
      {
        "id": "ambient_light_sensor",
        "role": "Measures sunlight"
      },
      {
        "id": "soil_sensor",
        "role": "Measures soil moisture"
      },
      {
        "id": "microcontroller",
        "role": "The climate computer"
      },
      {
        "id": "pipe",
        "role": "Water pipes"
      },
      {
        "id": "drip_emitter",
        "role": "Waters each plant"
      },
      {
        "id": "wifi",
        "role": "Remote monitoring"
      },
      {
        "id": "copper_wire",
        "role": "Mains power"
      }
    ],
    "connections": [
      [
        "concrete",
        "aluminum",
        "mount"
      ],
      [
        "aluminum",
        "glass_panel",
        "mount"
      ],
      [
        "aluminum",
        "roof_vents",
        "mount"
      ],
      [
        "electric_motor",
        "roof_vents",
        "motion"
      ],
      [
        "aluminum",
        "fan_blades",
        "mount"
      ],
      [
        "aluminum",
        "evaporative_cooling_pad",
        "mount"
      ],
      [
        "water_pump",
        "evaporative_cooling_pad",
        "flow"
      ],
      [
        "fan_blades",
        "evaporative_cooling_pad",
        "flow"
      ],
      [
        "aluminum",
        "shade_screen",
        "mount"
      ],
      [
        "aluminum",
        "greenhouse_heater",
        "mount"
      ],
      [
        "aluminum",
        "led",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "humidity_sensor",
        "microcontroller",
        "data"
      ],
      [
        "co2_sensor",
        "microcontroller",
        "data"
      ],
      [
        "ambient_light_sensor",
        "microcontroller",
        "data"
      ],
      [
        "soil_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "electric_motor",
        "data"
      ],
      [
        "microcontroller",
        "fan_blades",
        "data"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "microcontroller",
        "greenhouse_heater",
        "data"
      ],
      [
        "microcontroller",
        "shade_screen",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "water_pump",
        "pipe",
        "flow"
      ],
      [
        "pipe",
        "drip_emitter",
        "flow"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ],
      [
        "copper_wire",
        "microcontroller",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Fan and pad greenhouse evaporative cooling systems (University of Florida IFAS)",
        "url": "https://edis.ifas.ufl.edu/publication/AE069/pdf"
      },
      {
        "title": "Controlling the greenhouse environment (Alabama Cooperative Extension)",
        "url": "https://www.aces.edu/blog/topics/crop-production/controlling-the-greenhouse-environment-for-vegetable-crops/"
      },
      {
        "title": "Greenhouse climate control (UC Davis)",
        "url": "https://lieth.ucdavis.edu/Extension/GrhTransplant/1_GreenhouseBasics/GrhEnv/HCplain.html"
      }
    ]
  },
  {
    "domain": "agriculture",
    "id": "milking_machine",
    "name": "Milking Machine",
    "icon": "🥛",
    "story": "Milks cows gently and quickly.",
    "parts": [
      {
        "id": "electric_motor",
        "role": "Drives the vacuum pump"
      },
      {
        "id": "vacuum_pump",
        "role": "Makes the suction"
      },
      {
        "id": "vacuum_regulator",
        "role": "Keeps the vacuum steady"
      },
      {
        "id": "pressure_sensor",
        "role": "Vacuum gauge"
      },
      {
        "id": "pulsator",
        "role": "Makes the milking rhythm"
      },
      {
        "id": "pulse_tubes",
        "role": "Carry the pulsing air"
      },
      {
        "id": "milk_cup",
        "role": "The teat cup shell"
      },
      {
        "id": "teat_liner",
        "role": "Soft rubber liner"
      },
      {
        "id": "milk_tubes",
        "role": "Carry milk from the cups"
      },
      {
        "id": "milking_claw",
        "role": "Joins milk from four cups"
      },
      {
        "id": "milk_meter",
        "role": "Measures each cow's milk"
      },
      {
        "id": "milk_line",
        "role": "Stainless milk pipe"
      },
      {
        "id": "receiver_jar",
        "role": "Collects the milk"
      },
      {
        "id": "milk_pump",
        "role": "Pumps milk to the tank"
      },
      {
        "id": "water_filter",
        "role": "Milk filter"
      },
      {
        "id": "milk_cooling_tank",
        "role": "Cools and stores the milk"
      },
      {
        "id": "cooling_systems",
        "role": "Refrigeration for the tank"
      },
      {
        "id": "microcontroller",
        "role": "The milking controller"
      },
      {
        "id": "cluster_remover",
        "role": "Takes the cups off"
      },
      {
        "id": "steel",
        "role": "Stainless steel supports"
      }
    ],
    "connections": [
      [
        "electric_motor",
        "vacuum_pump",
        "motion"
      ],
      [
        "vacuum_pump",
        "vacuum_regulator",
        "flow"
      ],
      [
        "vacuum_regulator",
        "milk_line",
        "flow"
      ],
      [
        "vacuum_pump",
        "pulsator",
        "flow"
      ],
      [
        "pulsator",
        "pulse_tubes",
        "flow"
      ],
      [
        "pulse_tubes",
        "milk_cup",
        "flow"
      ],
      [
        "milk_cup",
        "teat_liner",
        "mount"
      ],
      [
        "teat_liner",
        "milk_tubes",
        "flow"
      ],
      [
        "milk_tubes",
        "milking_claw",
        "flow"
      ],
      [
        "milking_claw",
        "milk_meter",
        "flow"
      ],
      [
        "milk_meter",
        "milk_line",
        "flow"
      ],
      [
        "milk_line",
        "receiver_jar",
        "flow"
      ],
      [
        "receiver_jar",
        "milk_pump",
        "flow"
      ],
      [
        "milk_pump",
        "water_filter",
        "flow"
      ],
      [
        "water_filter",
        "milk_cooling_tank",
        "flow"
      ],
      [
        "cooling_systems",
        "milk_cooling_tank",
        "flow"
      ],
      [
        "pressure_sensor",
        "milk_line",
        "mount"
      ],
      [
        "pressure_sensor",
        "microcontroller",
        "data"
      ],
      [
        "milk_meter",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "pulsator",
        "data"
      ],
      [
        "microcontroller",
        "cluster_remover",
        "data"
      ],
      [
        "cluster_remover",
        "milking_claw",
        "motion"
      ],
      [
        "steel",
        "milk_line",
        "mount"
      ],
      [
        "steel",
        "milk_cooling_tank",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Milking machine components (UW–Madison, MilkTech)",
        "url": "https://uwmril.wisc.edu/wp-content/uploads/sites/306/2021/08/4_TECH_1_MachineIntroComponents.pdf"
      },
      {
        "title": "Milking unit components (UW–Madison, MilkTech)",
        "url": "https://uwmril.wisc.edu/wp-content/uploads/sites/306/2021/08/5_TECH_1_UnitIntroComponents.pdf"
      },
      {
        "title": "Controlling milking by a milking machine (US patent 8,505,482)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8505482"
      }
    ]
  },
  {
    "domain": "water",
    "id": "water_purifier",
    "name": "Water Purifier",
    "icon": "🚰",
    "story": "Makes drinking water clean and safe.",
    "parts": [
      {
        "id": "inlet_solenoid_valve",
        "role": "Lets water in"
      },
      {
        "id": "water_filter",
        "role": "Sediment filter"
      },
      {
        "id": "activated_carbon_filter",
        "role": "Removes chlorine"
      },
      {
        "id": "low_pressure_switch",
        "role": "Protects the pump"
      },
      {
        "id": "water_pump",
        "role": "Booster pump"
      },
      {
        "id": "membrane",
        "role": "The RO membrane"
      },
      {
        "id": "flow_restrictor",
        "role": "Controls the reject flow"
      },
      {
        "id": "pipe",
        "role": "Drain line for reject water"
      },
      {
        "id": "mineral_adjuster",
        "role": "Keeps healthy minerals"
      },
      {
        "id": "tds_sensor",
        "role": "Measures dissolved solids"
      },
      {
        "id": "non_return_valve",
        "role": "Stops backflow"
      },
      {
        "id": "uv_lamp",
        "role": "Kills germs"
      },
      {
        "id": "water_tank",
        "role": "Stores clean water"
      },
      {
        "id": "float_level_sensor",
        "role": "Senses when the tank is full"
      },
      {
        "id": "post_carbon_filter",
        "role": "Polishes the taste"
      },
      {
        "id": "faucet",
        "role": "Pours the water"
      },
      {
        "id": "microcontroller",
        "role": "Controls the purifier"
      },
      {
        "id": "oled",
        "role": "Shows TDS and alerts"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers pump and lamp"
      },
      {
        "id": "copper_wire",
        "role": "Power cord"
      }
    ],
    "connections": [
      [
        "inlet_solenoid_valve",
        "water_filter",
        "flow"
      ],
      [
        "water_filter",
        "activated_carbon_filter",
        "flow"
      ],
      [
        "activated_carbon_filter",
        "water_pump",
        "flow"
      ],
      [
        "low_pressure_switch",
        "microcontroller",
        "data"
      ],
      [
        "activated_carbon_filter",
        "low_pressure_switch",
        "flow"
      ],
      [
        "water_pump",
        "membrane",
        "flow"
      ],
      [
        "membrane",
        "flow_restrictor",
        "flow"
      ],
      [
        "flow_restrictor",
        "pipe",
        "flow"
      ],
      [
        "membrane",
        "mineral_adjuster",
        "flow"
      ],
      [
        "mineral_adjuster",
        "non_return_valve",
        "flow"
      ],
      [
        "non_return_valve",
        "uv_lamp",
        "flow"
      ],
      [
        "uv_lamp",
        "water_tank",
        "flow"
      ],
      [
        "water_tank",
        "post_carbon_filter",
        "flow"
      ],
      [
        "post_carbon_filter",
        "faucet",
        "flow"
      ],
      [
        "tds_sensor",
        "mineral_adjuster",
        "mount"
      ],
      [
        "tds_sensor",
        "microcontroller",
        "data"
      ],
      [
        "float_level_sensor",
        "water_tank",
        "mount"
      ],
      [
        "float_level_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "inlet_solenoid_valve",
        "data"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "microcontroller",
        "uv_lamp",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "power_supply_unit",
        "water_pump",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Parts of an RO water purifier system (Water Filter Guru)",
        "url": "https://waterfilterguru.com/parts-of-ro-water-purifier/"
      },
      {
        "title": "Components of a home RO filter system (WECO)",
        "url": "https://wecofilters.com/blog/post/home-ro-components"
      },
      {
        "title": "RO water purifier user manual with parts diagram (Croma)",
        "url": "https://media.croma.com/image/upload/v1693808007/Croma%20Assets/Small%20Appliances/Water%20Purifier/User%20Manual/273771_User%20Manual.pdf"
      }
    ]
  },
  {
    "domain": "water",
    "id": "desalination_plant",
    "name": "Desalination Plant",
    "icon": "🌊",
    "story": "Turns seawater into fresh water.",
    "parts": [
      {
        "id": "concrete",
        "role": "Plant structures"
      },
      {
        "id": "seawater_intake",
        "role": "Draws in seawater"
      },
      {
        "id": "trash_rack",
        "role": "Intake screens"
      },
      {
        "id": "water_pump",
        "role": "Seawater feed pumps"
      },
      {
        "id": "chemical_dosing",
        "role": "Helps particles clump"
      },
      {
        "id": "gravity_sand_filter",
        "role": "Removes silt and algae"
      },
      {
        "id": "micron_cartridge_filter",
        "role": "Final protection filter"
      },
      {
        "id": "electric_motor",
        "role": "Drives the high-pressure pump"
      },
      {
        "id": "transformer",
        "role": "Supplies the motors"
      },
      {
        "id": "high_pressure_pump",
        "role": "Pushes water through membranes"
      },
      {
        "id": "energy_recovery_device",
        "role": "Reuses the brine's pressure"
      },
      {
        "id": "pressure_vessel",
        "role": "Holds the membranes"
      },
      {
        "id": "membrane",
        "role": "RO membranes block salt"
      },
      {
        "id": "brine_outfall",
        "role": "Returns brine to the sea"
      },
      {
        "id": "remineralization_unit",
        "role": "Adds minerals back"
      },
      {
        "id": "chlorination_unit",
        "role": "Keeps water safe in pipes"
      },
      {
        "id": "water_tank",
        "role": "Stores fresh water"
      },
      {
        "id": "pipe",
        "role": "Pipelines to the city"
      },
      {
        "id": "pressure_sensor",
        "role": "Watches membrane pressure"
      },
      {
        "id": "tds_sensor",
        "role": "Checks water quality"
      },
      {
        "id": "microcontroller",
        "role": "The plant control system"
      }
    ],
    "connections": [
      [
        "concrete",
        "seawater_intake",
        "mount"
      ],
      [
        "concrete",
        "water_tank",
        "mount"
      ],
      [
        "seawater_intake",
        "trash_rack",
        "flow"
      ],
      [
        "trash_rack",
        "water_pump",
        "flow"
      ],
      [
        "water_pump",
        "chemical_dosing",
        "flow"
      ],
      [
        "chemical_dosing",
        "gravity_sand_filter",
        "flow"
      ],
      [
        "gravity_sand_filter",
        "micron_cartridge_filter",
        "flow"
      ],
      [
        "micron_cartridge_filter",
        "high_pressure_pump",
        "flow"
      ],
      [
        "micron_cartridge_filter",
        "energy_recovery_device",
        "flow"
      ],
      [
        "transformer",
        "electric_motor",
        "power"
      ],
      [
        "electric_motor",
        "high_pressure_pump",
        "motion"
      ],
      [
        "high_pressure_pump",
        "pressure_vessel",
        "flow"
      ],
      [
        "energy_recovery_device",
        "pressure_vessel",
        "flow"
      ],
      [
        "pressure_vessel",
        "membrane",
        "mount"
      ],
      [
        "membrane",
        "energy_recovery_device",
        "flow"
      ],
      [
        "energy_recovery_device",
        "brine_outfall",
        "flow"
      ],
      [
        "membrane",
        "remineralization_unit",
        "flow"
      ],
      [
        "remineralization_unit",
        "chlorination_unit",
        "flow"
      ],
      [
        "chlorination_unit",
        "water_tank",
        "flow"
      ],
      [
        "water_tank",
        "pipe",
        "flow"
      ],
      [
        "pressure_sensor",
        "pressure_vessel",
        "mount"
      ],
      [
        "pressure_sensor",
        "microcontroller",
        "data"
      ],
      [
        "tds_sensor",
        "remineralization_unit",
        "mount"
      ],
      [
        "tds_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "high_pressure_pump",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Seawater reverse osmosis overview (City of Santa Barbara)",
        "url": "https://SantaBarbaraCa.gov/sites/default/files/documents/Public%20Works/Water%20Supply/Desal-%20RO%20Overview%20Slides.pdf"
      },
      {
        "title": "Advanced technologies for seawater RO desalination plants (Membranes, NIH PMC)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7920052"
      },
      {
        "title": "Seawater desalination system and energy recovery apparatus (US patent 9,957,169)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9957169"
      }
    ]
  },
  {
    "domain": "water",
    "id": "air_purifier",
    "name": "Air Purifier",
    "icon": "🌬️",
    "story": "Cleans dust and smoke from indoor air.",
    "parts": [
      {
        "id": "purifier_housing",
        "role": "Holds everything"
      },
      {
        "id": "air_inlet_grille",
        "role": "Lets room air in"
      },
      {
        "id": "pre_filter",
        "role": "Catches hair and big dust"
      },
      {
        "id": "air_filter",
        "role": "HEPA filter traps fine particles"
      },
      {
        "id": "activated_carbon_filter",
        "role": "Removes smells and gases"
      },
      {
        "id": "uv_lamp",
        "role": "UV-C light for germs"
      },
      {
        "id": "fan_blades",
        "role": "Moves the air"
      },
      {
        "id": "electric_motor",
        "role": "Turns the fan"
      },
      {
        "id": "esc",
        "role": "Drives the fan motor"
      },
      {
        "id": "air_outlet_vents",
        "role": "Sends clean air out"
      },
      {
        "id": "ionizer",
        "role": "Charges fine particles"
      },
      {
        "id": "pm25_sensor",
        "role": "Measures fine dust"
      },
      {
        "id": "odour_gas_sensor",
        "role": "Detects smells and gases"
      },
      {
        "id": "humidity_sensor",
        "role": "Measures humidity"
      },
      {
        "id": "microcontroller",
        "role": "Controls the fan speed"
      },
      {
        "id": "touchscreen",
        "role": "Control panel"
      },
      {
        "id": "led",
        "role": "Air quality light"
      },
      {
        "id": "wifi",
        "role": "App control"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the purifier"
      },
      {
        "id": "copper_wire",
        "role": "Power cord"
      }
    ],
    "connections": [
      [
        "purifier_housing",
        "air_inlet_grille",
        "mount"
      ],
      [
        "purifier_housing",
        "pm25_sensor",
        "mount"
      ],
      [
        "purifier_housing",
        "electric_motor",
        "mount"
      ],
      [
        "air_inlet_grille",
        "pre_filter",
        "flow"
      ],
      [
        "pre_filter",
        "air_filter",
        "flow"
      ],
      [
        "air_filter",
        "activated_carbon_filter",
        "flow"
      ],
      [
        "activated_carbon_filter",
        "fan_blades",
        "flow"
      ],
      [
        "fan_blades",
        "air_outlet_vents",
        "flow"
      ],
      [
        "ionizer",
        "air_outlet_vents",
        "mount"
      ],
      [
        "uv_lamp",
        "air_filter",
        "mount"
      ],
      [
        "electric_motor",
        "fan_blades",
        "motion"
      ],
      [
        "esc",
        "electric_motor",
        "power"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "esc",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "microcontroller",
        "esc",
        "data"
      ],
      [
        "pm25_sensor",
        "microcontroller",
        "data"
      ],
      [
        "odour_gas_sensor",
        "microcontroller",
        "data"
      ],
      [
        "humidity_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "ionizer",
        "data"
      ],
      [
        "microcontroller",
        "uv_lamp",
        "data"
      ],
      [
        "touchscreen",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ]
    ],
    "references": [
      {
        "title": "How does an air purifier clean your air? (LG)",
        "url": "https://www.lg.com/sg/lg-experience/helpful-hints/how-does-an-air-purifier-clean-your-air/"
      },
      {
        "title": "What does an air purifier do and how does it work? (How-To Geek)",
        "url": "https://www.howtogeek.com/827046/what-does-an-air-purifier-do-and-how-do-they-work/"
      },
      {
        "title": "How an air purifier works (MediaMarkt)",
        "url": "https://www.mediamarkt.nl/en/content/household-living/climate-control/operation-air-purifier"
      }
    ]
  },
  {
    "domain": "water",
    "id": "rainwater_harvesting",
    "name": "Rainwater Harvesting System",
    "icon": "🌧️",
    "story": "Collects rain from roofs for later use.",
    "parts": [
      {
        "id": "catchment_roof",
        "role": "Collects the rain"
      },
      {
        "id": "gutter",
        "role": "Carries water along the roof edge"
      },
      {
        "id": "leaf_screen",
        "role": "Stops leaves"
      },
      {
        "id": "downpipe",
        "role": "Carries water down"
      },
      {
        "id": "first_flush_diverter",
        "role": "Throws away the dirtiest water"
      },
      {
        "id": "tank_strainer",
        "role": "Keeps insects out"
      },
      {
        "id": "water_tank",
        "role": "Stores the rainwater"
      },
      {
        "id": "concrete",
        "role": "Tank base"
      },
      {
        "id": "overflow_pipe",
        "role": "Carries away extra water"
      },
      {
        "id": "floating_intake",
        "role": "Draws the cleanest water"
      },
      {
        "id": "water_pump",
        "role": "Sends water to the taps"
      },
      {
        "id": "water_filter",
        "role": "Cleans the water"
      },
      {
        "id": "uv_lamp",
        "role": "Kills germs for drinking water"
      },
      {
        "id": "pipe",
        "role": "Delivery pipes"
      },
      {
        "id": "faucet",
        "role": "Garden tap"
      },
      {
        "id": "drip_tubing",
        "role": "Garden irrigation"
      },
      {
        "id": "float_level_sensor",
        "role": "Measures the tank level"
      },
      {
        "id": "microcontroller",
        "role": "Controls the pump and top-up"
      },
      {
        "id": "auto_fill_valve",
        "role": "Tops up from mains water"
      },
      {
        "id": "backflow_preventer",
        "role": "Keeps the mains supply safe"
      }
    ],
    "connections": [
      [
        "catchment_roof",
        "gutter",
        "flow"
      ],
      [
        "gutter",
        "leaf_screen",
        "flow"
      ],
      [
        "leaf_screen",
        "downpipe",
        "flow"
      ],
      [
        "downpipe",
        "first_flush_diverter",
        "flow"
      ],
      [
        "first_flush_diverter",
        "tank_strainer",
        "flow"
      ],
      [
        "tank_strainer",
        "water_tank",
        "flow"
      ],
      [
        "water_tank",
        "overflow_pipe",
        "flow"
      ],
      [
        "water_tank",
        "floating_intake",
        "mount"
      ],
      [
        "floating_intake",
        "water_pump",
        "flow"
      ],
      [
        "water_pump",
        "water_filter",
        "flow"
      ],
      [
        "water_filter",
        "uv_lamp",
        "flow"
      ],
      [
        "uv_lamp",
        "pipe",
        "flow"
      ],
      [
        "pipe",
        "faucet",
        "flow"
      ],
      [
        "pipe",
        "drip_tubing",
        "flow"
      ],
      [
        "float_level_sensor",
        "water_tank",
        "mount"
      ],
      [
        "float_level_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "microcontroller",
        "auto_fill_valve",
        "data"
      ],
      [
        "auto_fill_valve",
        "backflow_preventer",
        "flow"
      ],
      [
        "backflow_preventer",
        "water_tank",
        "flow"
      ],
      [
        "concrete",
        "water_tank",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Rainwater harvesting systems technology review (US Department of Energy)",
        "url": "https://www.energy.gov/cmei/femp/rainwater-harvesting-systems-technology-review"
      },
      {
        "title": "Rainwater harvesting (Louisiana State University)",
        "url": "https://faculty.lsu.edu/hayes/files/rainwater_harvesting.pdf"
      },
      {
        "title": "Rainwater (YourHome, Australian Government)",
        "url": "https://www.yourhome.gov.au/water/rainwater"
      }
    ]
  },
  {
    "domain": "water",
    "id": "wastewater_plant",
    "name": "Wastewater Treatment Plant",
    "icon": "🏭",
    "story": "Cleans used water before it returns to rivers.",
    "parts": [
      {
        "id": "pipe",
        "role": "The incoming sewer"
      },
      {
        "id": "water_pump",
        "role": "Lifts incoming sewage"
      },
      {
        "id": "water_meter",
        "role": "Measures the flow"
      },
      {
        "id": "bar_screen",
        "role": "Removes large rubbish"
      },
      {
        "id": "odour_scrubber",
        "role": "Cleans smelly air"
      },
      {
        "id": "grit_chamber",
        "role": "Lets sand settle"
      },
      {
        "id": "settling_tank",
        "role": "Primary clarifier"
      },
      {
        "id": "aeration_tank",
        "role": "Where bacteria eat the waste"
      },
      {
        "id": "aerator",
        "role": "Diffusers make fine bubbles"
      },
      {
        "id": "air_blower",
        "role": "Supplies the air"
      },
      {
        "id": "dissolved_oxygen_sensor",
        "role": "Measures oxygen"
      },
      {
        "id": "secondary_clarifier",
        "role": "Lets bacteria settle"
      },
      {
        "id": "sludge_pump",
        "role": "Returns bacteria to aeration"
      },
      {
        "id": "uv_lamp",
        "role": "Disinfects the clean water"
      },
      {
        "id": "effluent_outfall",
        "role": "Releases clean water"
      },
      {
        "id": "sludge_thickener",
        "role": "Thickens the sludge"
      },
      {
        "id": "anaerobic_digester",
        "role": "Makes biogas from sludge"
      },
      {
        "id": "electric_generator",
        "role": "Biogas engine-generator"
      },
      {
        "id": "sludge_centrifuge",
        "role": "Dries the sludge"
      },
      {
        "id": "microcontroller",
        "role": "The plant control system"
      },
      {
        "id": "concrete",
        "role": "Tank structures"
      }
    ],
    "connections": [
      [
        "pipe",
        "water_pump",
        "flow"
      ],
      [
        "water_pump",
        "water_meter",
        "flow"
      ],
      [
        "water_meter",
        "bar_screen",
        "flow"
      ],
      [
        "bar_screen",
        "odour_scrubber",
        "flow"
      ],
      [
        "bar_screen",
        "grit_chamber",
        "flow"
      ],
      [
        "grit_chamber",
        "settling_tank",
        "flow"
      ],
      [
        "settling_tank",
        "aeration_tank",
        "flow"
      ],
      [
        "air_blower",
        "aerator",
        "flow"
      ],
      [
        "aerator",
        "aeration_tank",
        "flow"
      ],
      [
        "dissolved_oxygen_sensor",
        "aeration_tank",
        "mount"
      ],
      [
        "dissolved_oxygen_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "air_blower",
        "data"
      ],
      [
        "aeration_tank",
        "secondary_clarifier",
        "flow"
      ],
      [
        "secondary_clarifier",
        "sludge_pump",
        "flow"
      ],
      [
        "sludge_pump",
        "aeration_tank",
        "flow"
      ],
      [
        "secondary_clarifier",
        "uv_lamp",
        "flow"
      ],
      [
        "uv_lamp",
        "effluent_outfall",
        "flow"
      ],
      [
        "settling_tank",
        "sludge_thickener",
        "flow"
      ],
      [
        "sludge_thickener",
        "anaerobic_digester",
        "flow"
      ],
      [
        "anaerobic_digester",
        "electric_generator",
        "flow"
      ],
      [
        "anaerobic_digester",
        "sludge_centrifuge",
        "flow"
      ],
      [
        "electric_generator",
        "air_blower",
        "power"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "water_meter",
        "microcontroller",
        "data"
      ],
      [
        "concrete",
        "aeration_tank",
        "mount"
      ],
      [
        "concrete",
        "settling_tank",
        "mount"
      ],
      [
        "concrete",
        "secondary_clarifier",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "How wastewater treatment works: the basics (US EPA)",
        "url": "https://www3.epa.gov/npdes/pubs/bastre.pdf"
      },
      {
        "title": "Wastewater processing (City of West Linn)",
        "url": "https://westlinnoregon.gov/publicworks/waste-water-processing"
      },
      {
        "title": "Water reclamation (City of Avondale)",
        "url": "https://www.avondaleaz.gov/government/departments/public-works/water/water-reclamation"
      }
    ]
  },
  {
    "domain": "construction",
    "id": "tower_crane",
    "name": "Tower Crane",
    "icon": "🏗️",
    "story": "Lifts heavy loads high above a building site.",
    "parts": [
      {
        "id": "concrete",
        "role": "The foundation base"
      },
      {
        "id": "crane_mast",
        "role": "The tall tower"
      },
      {
        "id": "climbing_frame",
        "role": "Adds new mast sections"
      },
      {
        "id": "slewing_unit",
        "role": "Turns the crane"
      },
      {
        "id": "tower_peak",
        "role": "Holds the support ties"
      },
      {
        "id": "crane_jib",
        "role": "The long working arm"
      },
      {
        "id": "counter_jib",
        "role": "The balancing arm"
      },
      {
        "id": "pendant_ties",
        "role": "Hold up the jibs"
      },
      {
        "id": "counterweight",
        "role": "Balances the load"
      },
      {
        "id": "hoist_winch",
        "role": "Winds the rope"
      },
      {
        "id": "electric_motor",
        "role": "Drives the winch"
      },
      {
        "id": "brakes",
        "role": "Hold the load"
      },
      {
        "id": "steel_cable",
        "role": "The hoist rope"
      },
      {
        "id": "hook_block",
        "role": "Pulleys for the hook"
      },
      {
        "id": "hook",
        "role": "Holds the load"
      },
      {
        "id": "crane_trolley",
        "role": "Moves the load in and out"
      },
      {
        "id": "trolley_drive",
        "role": "Pulls the trolley"
      },
      {
        "id": "transformer",
        "role": "Site power supply"
      },
      {
        "id": "copper_wire",
        "role": "Power cable"
      },
      {
        "id": "variable_frequency_drive",
        "role": "Controls motor speed"
      },
      {
        "id": "operator_cab",
        "role": "Where the operator sits"
      },
      {
        "id": "joystick",
        "role": "The operator's controls"
      },
      {
        "id": "microcontroller",
        "role": "Crane control computer"
      },
      {
        "id": "load_moment_indicator",
        "role": "Stops overloading"
      },
      {
        "id": "anemometer",
        "role": "Measures wind speed"
      },
      {
        "id": "led",
        "role": "Aircraft warning light"
      },
      {
        "id": "camera",
        "role": "Hook camera"
      }
    ],
    "connections": [
      [
        "concrete",
        "crane_mast",
        "mount"
      ],
      [
        "crane_mast",
        "climbing_frame",
        "mount"
      ],
      [
        "climbing_frame",
        "slewing_unit",
        "mount"
      ],
      [
        "slewing_unit",
        "operator_cab",
        "mount"
      ],
      [
        "slewing_unit",
        "tower_peak",
        "mount"
      ],
      [
        "slewing_unit",
        "crane_jib",
        "mount"
      ],
      [
        "slewing_unit",
        "counter_jib",
        "mount"
      ],
      [
        "tower_peak",
        "pendant_ties",
        "mount"
      ],
      [
        "pendant_ties",
        "crane_jib",
        "mount"
      ],
      [
        "counter_jib",
        "counterweight",
        "mount"
      ],
      [
        "counter_jib",
        "hoist_winch",
        "mount"
      ],
      [
        "electric_motor",
        "hoist_winch",
        "motion"
      ],
      [
        "brakes",
        "hoist_winch",
        "motion"
      ],
      [
        "hoist_winch",
        "steel_cable",
        "motion"
      ],
      [
        "steel_cable",
        "crane_trolley",
        "mount"
      ],
      [
        "steel_cable",
        "hook_block",
        "motion"
      ],
      [
        "hook_block",
        "hook",
        "mount"
      ],
      [
        "crane_jib",
        "crane_trolley",
        "mount"
      ],
      [
        "trolley_drive",
        "crane_trolley",
        "motion"
      ],
      [
        "transformer",
        "copper_wire",
        "power"
      ],
      [
        "copper_wire",
        "variable_frequency_drive",
        "power"
      ],
      [
        "variable_frequency_drive",
        "electric_motor",
        "power"
      ],
      [
        "variable_frequency_drive",
        "trolley_drive",
        "power"
      ],
      [
        "operator_cab",
        "joystick",
        "mount"
      ],
      [
        "joystick",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "variable_frequency_drive",
        "data"
      ],
      [
        "microcontroller",
        "slewing_unit",
        "data"
      ],
      [
        "hoist_winch",
        "load_moment_indicator",
        "mount"
      ],
      [
        "load_moment_indicator",
        "microcontroller",
        "data"
      ],
      [
        "tower_peak",
        "anemometer",
        "mount"
      ],
      [
        "anemometer",
        "microcontroller",
        "data"
      ],
      [
        "tower_peak",
        "led",
        "mount"
      ],
      [
        "camera",
        "crane_trolley",
        "mount"
      ],
      [
        "camera",
        "microcontroller",
        "data"
      ]
    ],
    "references": [
      {
        "title": "How tower cranes work (HowStuffWorks)",
        "url": "https://science.howstuffworks.com/transport/engines-equipment/tower-crane1.htm"
      },
      {
        "title": "Tower cranes: types, parts, and how they work (Maxim Crane)",
        "url": "https://www.maximcrane.com/blog/all-about-tower-cranes/"
      },
      {
        "title": "Parts of a crane (BigRentz)",
        "url": "https://www.bigrentz.com/blog/parts-of-a-crane"
      }
    ]
  },
  {
    "domain": "construction",
    "id": "excavator",
    "name": "Excavator",
    "icon": "🚧",
    "story": "Digs earth using a powerful arm and bucket.",
    "parts": [
      {
        "id": "undercarriage",
        "role": "Carries the tracks"
      },
      {
        "id": "tracks",
        "role": "Spread the weight"
      },
      {
        "id": "travel_motor",
        "role": "Drives the tracks"
      },
      {
        "id": "dozer_blade",
        "role": "Pushes soil and steadies"
      },
      {
        "id": "swing_bearing",
        "role": "Lets the house turn"
      },
      {
        "id": "swing_motor",
        "role": "Turns the house"
      },
      {
        "id": "chassisframe",
        "role": "The upper house frame"
      },
      {
        "id": "operator_cab",
        "role": "The cab"
      },
      {
        "id": "joystick",
        "role": "The operator's levers"
      },
      {
        "id": "counterweight",
        "role": "Stops it tipping"
      },
      {
        "id": "diesel_engine",
        "role": "Makes the power"
      },
      {
        "id": "fuel_tank",
        "role": "Stores diesel"
      },
      {
        "id": "air_filter",
        "role": "Cleans the air"
      },
      {
        "id": "radiator",
        "role": "Cools the engine"
      },
      {
        "id": "battery",
        "role": "Starts the engine"
      },
      {
        "id": "starter_motor",
        "role": "Turns the engine to start"
      },
      {
        "id": "engine_control_unit",
        "role": "Controls the engine"
      },
      {
        "id": "hydraulic_oil_tank",
        "role": "Holds the oil"
      },
      {
        "id": "hydraulic_pump",
        "role": "Pushes the oil"
      },
      {
        "id": "control_valve",
        "role": "Sends oil where needed"
      },
      {
        "id": "boom_arm",
        "role": "The boom"
      },
      {
        "id": "boom_cylinder",
        "role": "Lifts the boom"
      },
      {
        "id": "dipper_arm",
        "role": "The stick"
      },
      {
        "id": "arm_cylinder",
        "role": "Moves the stick"
      },
      {
        "id": "bucket",
        "role": "Digs the soil"
      },
      {
        "id": "bucket_cylinder",
        "role": "Curls the bucket"
      },
      {
        "id": "instrument_cluster",
        "role": "Gauges and warnings"
      },
      {
        "id": "headlights",
        "role": "Work lights"
      }
    ],
    "connections": [
      [
        "undercarriage",
        "tracks",
        "mount"
      ],
      [
        "undercarriage",
        "travel_motor",
        "mount"
      ],
      [
        "travel_motor",
        "tracks",
        "motion"
      ],
      [
        "undercarriage",
        "dozer_blade",
        "mount"
      ],
      [
        "undercarriage",
        "swing_bearing",
        "mount"
      ],
      [
        "swing_bearing",
        "chassisframe",
        "mount"
      ],
      [
        "swing_motor",
        "swing_bearing",
        "motion"
      ],
      [
        "chassisframe",
        "operator_cab",
        "mount"
      ],
      [
        "chassisframe",
        "counterweight",
        "mount"
      ],
      [
        "chassisframe",
        "diesel_engine",
        "mount"
      ],
      [
        "chassisframe",
        "boom_arm",
        "mount"
      ],
      [
        "fuel_tank",
        "diesel_engine",
        "flow"
      ],
      [
        "air_filter",
        "diesel_engine",
        "flow"
      ],
      [
        "diesel_engine",
        "radiator",
        "flow"
      ],
      [
        "battery",
        "starter_motor",
        "power"
      ],
      [
        "starter_motor",
        "diesel_engine",
        "motion"
      ],
      [
        "engine_control_unit",
        "diesel_engine",
        "data"
      ],
      [
        "battery",
        "engine_control_unit",
        "power"
      ],
      [
        "diesel_engine",
        "hydraulic_pump",
        "motion"
      ],
      [
        "hydraulic_oil_tank",
        "hydraulic_pump",
        "flow"
      ],
      [
        "hydraulic_pump",
        "control_valve",
        "flow"
      ],
      [
        "control_valve",
        "boom_cylinder",
        "flow"
      ],
      [
        "control_valve",
        "arm_cylinder",
        "flow"
      ],
      [
        "control_valve",
        "bucket_cylinder",
        "flow"
      ],
      [
        "control_valve",
        "swing_motor",
        "flow"
      ],
      [
        "control_valve",
        "travel_motor",
        "flow"
      ],
      [
        "boom_cylinder",
        "boom_arm",
        "motion"
      ],
      [
        "boom_arm",
        "dipper_arm",
        "mount"
      ],
      [
        "arm_cylinder",
        "dipper_arm",
        "motion"
      ],
      [
        "dipper_arm",
        "bucket",
        "mount"
      ],
      [
        "bucket_cylinder",
        "bucket",
        "motion"
      ],
      [
        "operator_cab",
        "joystick",
        "mount"
      ],
      [
        "joystick",
        "control_valve",
        "data"
      ],
      [
        "engine_control_unit",
        "instrument_cluster",
        "data"
      ],
      [
        "battery",
        "headlights",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Excavator (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Excavator"
      },
      {
        "title": "Hydraulic excavator and control method (US patent 8,612,102)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8612102"
      },
      {
        "title": "Excavator hydraulic drive system (US patent 11,634,882)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11634882"
      }
    ]
  },
  {
    "domain": "construction",
    "id": "concrete_mixer",
    "name": "Concrete Mixer",
    "icon": "🧱",
    "story": "Mixes sand, stone, cement and water into concrete.",
    "parts": [
      {
        "id": "chassisframe",
        "role": "The truck frame"
      },
      {
        "id": "operator_cab",
        "role": "The driver's cab"
      },
      {
        "id": "diesel_engine",
        "role": "Makes the power"
      },
      {
        "id": "fuel_tank",
        "role": "Stores diesel"
      },
      {
        "id": "gearbox",
        "role": "Chooses the speed"
      },
      {
        "id": "driveshaft",
        "role": "Carries power to the axle"
      },
      {
        "id": "differential",
        "role": "Splits power to the wheels"
      },
      {
        "id": "wheels",
        "role": "Carry the truck"
      },
      {
        "id": "tyres",
        "role": "Grip the road"
      },
      {
        "id": "steering",
        "role": "Steers the truck"
      },
      {
        "id": "brakes",
        "role": "Stop the truck"
      },
      {
        "id": "battery",
        "role": "Powers the controls"
      },
      {
        "id": "pto_shaft",
        "role": "Takes power for the drum"
      },
      {
        "id": "hydraulic_pump",
        "role": "Pushes oil"
      },
      {
        "id": "hydraulic_motor",
        "role": "Turns the drum drive"
      },
      {
        "id": "planetary_gearbox",
        "role": "Slows and strengthens the turn"
      },
      {
        "id": "mixer_drum",
        "role": "Mixes and carries concrete"
      },
      {
        "id": "mixing_blades",
        "role": "Fold the concrete"
      },
      {
        "id": "drum_rollers",
        "role": "Support the drum"
      },
      {
        "id": "hopper",
        "role": "Loading funnel"
      },
      {
        "id": "discharge_chute",
        "role": "Pours the concrete"
      },
      {
        "id": "water_tank",
        "role": "Stores water"
      },
      {
        "id": "water_pump",
        "role": "Pumps water"
      },
      {
        "id": "pipe",
        "role": "Water pipe to the drum"
      },
      {
        "id": "joystick",
        "role": "Drum controls"
      },
      {
        "id": "microcontroller",
        "role": "Drum controller"
      }
    ],
    "connections": [
      [
        "chassisframe",
        "operator_cab",
        "mount"
      ],
      [
        "chassisframe",
        "diesel_engine",
        "mount"
      ],
      [
        "chassisframe",
        "fuel_tank",
        "mount"
      ],
      [
        "chassisframe",
        "drum_rollers",
        "mount"
      ],
      [
        "chassisframe",
        "water_tank",
        "mount"
      ],
      [
        "fuel_tank",
        "diesel_engine",
        "flow"
      ],
      [
        "diesel_engine",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "driveshaft",
        "motion"
      ],
      [
        "driveshaft",
        "differential",
        "motion"
      ],
      [
        "differential",
        "wheels",
        "motion"
      ],
      [
        "wheels",
        "tyres",
        "mount"
      ],
      [
        "steering",
        "wheels",
        "motion"
      ],
      [
        "brakes",
        "wheels",
        "motion"
      ],
      [
        "diesel_engine",
        "pto_shaft",
        "motion"
      ],
      [
        "pto_shaft",
        "hydraulic_pump",
        "motion"
      ],
      [
        "hydraulic_pump",
        "hydraulic_motor",
        "flow"
      ],
      [
        "hydraulic_motor",
        "planetary_gearbox",
        "motion"
      ],
      [
        "planetary_gearbox",
        "mixer_drum",
        "motion"
      ],
      [
        "drum_rollers",
        "mixer_drum",
        "mount"
      ],
      [
        "mixer_drum",
        "mixing_blades",
        "mount"
      ],
      [
        "hopper",
        "mixer_drum",
        "flow"
      ],
      [
        "mixer_drum",
        "discharge_chute",
        "flow"
      ],
      [
        "water_tank",
        "water_pump",
        "flow"
      ],
      [
        "water_pump",
        "pipe",
        "flow"
      ],
      [
        "pipe",
        "mixer_drum",
        "flow"
      ],
      [
        "operator_cab",
        "joystick",
        "mount"
      ],
      [
        "joystick",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "hydraulic_pump",
        "data"
      ],
      [
        "microcontroller",
        "water_pump",
        "data"
      ],
      [
        "battery",
        "microcontroller",
        "power"
      ],
      [
        "battery",
        "water_pump",
        "power"
      ]
    ],
    "references": [
      {
        "title": "How does a concrete mixer truck work? (SANY)",
        "url": "https://www.sanyglobal.com/blog/how-does-concrete-mixer-truck-work/"
      },
      {
        "title": "Concrete mixer (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Concrete_mixer"
      },
      {
        "title": "Hydraulic and cooling systems for a concrete mixer vehicle (US patent 11,186,008)",
        "url": "https://patents.google.com/patent/US11186008"
      }
    ]
  },
  {
    "domain": "construction",
    "id": "elevator",
    "name": "Elevator",
    "icon": "🛗",
    "story": "Carries people between floors of a building.",
    "parts": [
      {
        "id": "concrete",
        "role": "The lift shaft and pit"
      },
      {
        "id": "guide_rails",
        "role": "Keep the car in line"
      },
      {
        "id": "elevator_car",
        "role": "Carries the passengers"
      },
      {
        "id": "guide_shoes",
        "role": "Slide along the rails"
      },
      {
        "id": "sliding_door",
        "role": "The car door"
      },
      {
        "id": "door_operator",
        "role": "Opens and closes the doors"
      },
      {
        "id": "infrared_sensor",
        "role": "Door light curtain"
      },
      {
        "id": "landing_door",
        "role": "The door on each floor"
      },
      {
        "id": "door_lock",
        "role": "Locks the landing door"
      },
      {
        "id": "counterweight",
        "role": "Balances the car"
      },
      {
        "id": "steel_cable",
        "role": "The hoist ropes"
      },
      {
        "id": "traction_sheave",
        "role": "Moves the ropes"
      },
      {
        "id": "electric_motor",
        "role": "Turns the sheave"
      },
      {
        "id": "brakes",
        "role": "Hold the car at a floor"
      },
      {
        "id": "variable_frequency_drive",
        "role": "Smooth starts and stops"
      },
      {
        "id": "microcontroller",
        "role": "The lift controller"
      },
      {
        "id": "overspeed_governor",
        "role": "Senses overspeed"
      },
      {
        "id": "safety_gear",
        "role": "Grips the rails in an emergency"
      },
      {
        "id": "buffers",
        "role": "Cushion the car in the pit"
      },
      {
        "id": "push_button",
        "role": "Call buttons on each floor"
      },
      {
        "id": "car_operating_panel",
        "role": "Buttons inside the car"
      },
      {
        "id": "oled",
        "role": "Floor display"
      },
      {
        "id": "load_weighing_sensor",
        "role": "Stops overloading"
      },
      {
        "id": "hall_sensor",
        "role": "Senses the floor position"
      },
      {
        "id": "speaker",
        "role": "Alarm and intercom"
      },
      {
        "id": "copper_wire",
        "role": "Mains power"
      }
    ],
    "connections": [
      [
        "concrete",
        "guide_rails",
        "mount"
      ],
      [
        "concrete",
        "buffers",
        "mount"
      ],
      [
        "guide_rails",
        "guide_shoes",
        "mount"
      ],
      [
        "guide_shoes",
        "elevator_car",
        "mount"
      ],
      [
        "elevator_car",
        "sliding_door",
        "mount"
      ],
      [
        "door_operator",
        "sliding_door",
        "motion"
      ],
      [
        "infrared_sensor",
        "sliding_door",
        "mount"
      ],
      [
        "infrared_sensor",
        "microcontroller",
        "data"
      ],
      [
        "sliding_door",
        "landing_door",
        "motion"
      ],
      [
        "landing_door",
        "door_lock",
        "mount"
      ],
      [
        "door_lock",
        "microcontroller",
        "data"
      ],
      [
        "elevator_car",
        "steel_cable",
        "mount"
      ],
      [
        "steel_cable",
        "traction_sheave",
        "motion"
      ],
      [
        "steel_cable",
        "counterweight",
        "mount"
      ],
      [
        "counterweight",
        "guide_rails",
        "mount"
      ],
      [
        "electric_motor",
        "traction_sheave",
        "motion"
      ],
      [
        "brakes",
        "traction_sheave",
        "motion"
      ],
      [
        "copper_wire",
        "variable_frequency_drive",
        "power"
      ],
      [
        "copper_wire",
        "microcontroller",
        "power"
      ],
      [
        "variable_frequency_drive",
        "electric_motor",
        "power"
      ],
      [
        "microcontroller",
        "variable_frequency_drive",
        "data"
      ],
      [
        "microcontroller",
        "brakes",
        "data"
      ],
      [
        "microcontroller",
        "door_operator",
        "data"
      ],
      [
        "overspeed_governor",
        "safety_gear",
        "motion"
      ],
      [
        "overspeed_governor",
        "microcontroller",
        "data"
      ],
      [
        "safety_gear",
        "elevator_car",
        "mount"
      ],
      [
        "safety_gear",
        "guide_rails",
        "mount"
      ],
      [
        "elevator_car",
        "car_operating_panel",
        "mount"
      ],
      [
        "car_operating_panel",
        "microcontroller",
        "data"
      ],
      [
        "speaker",
        "car_operating_panel",
        "mount"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "load_weighing_sensor",
        "elevator_car",
        "mount"
      ],
      [
        "load_weighing_sensor",
        "microcontroller",
        "data"
      ],
      [
        "hall_sensor",
        "elevator_car",
        "mount"
      ],
      [
        "hall_sensor",
        "microcontroller",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Elevator 101: introduction to elevator technology (Massachusetts government)",
        "url": "https://www.mass.gov/files/documents/2016/07/qw/elevator-101.pdf"
      },
      {
        "title": "Elevator machine module (TK Elevator classroom)",
        "url": "https://www.tkelevator.com/us-en/tools/classroom-on-demand/machine-module.html"
      },
      {
        "title": "Mounting for an elevator traction machine (US patent 5,899,300)",
        "url": "https://patents.google.com/patent/US5899300A/en"
      }
    ]
  },
  {
    "domain": "manufacturing",
    "id": "lathe",
    "name": "Lathe",
    "icon": "🛠️",
    "story": "Spins metal or wood to shape it precisely.",
    "parts": [
      {
        "id": "steel",
        "role": "The stand and legs"
      },
      {
        "id": "lathe_bed",
        "role": "The rigid bed and ways"
      },
      {
        "id": "headstock",
        "role": "Holds the spindle gears"
      },
      {
        "id": "electric_motor",
        "role": "Main motor"
      },
      {
        "id": "rubber_belt",
        "role": "V-belt drive"
      },
      {
        "id": "gearbox",
        "role": "Spindle speed gears"
      },
      {
        "id": "spindle",
        "role": "Spins the work"
      },
      {
        "id": "chuck",
        "role": "Grips the work"
      },
      {
        "id": "chuck_guard",
        "role": "Covers the chuck"
      },
      {
        "id": "tailstock",
        "role": "Supports long work"
      },
      {
        "id": "tailstock_quill",
        "role": "Holds a centre or drill"
      },
      {
        "id": "quick_change_gearbox",
        "role": "Sets the feed speed"
      },
      {
        "id": "feed_rod",
        "role": "Drives normal cutting"
      },
      {
        "id": "lead_screw",
        "role": "Drives thread cutting"
      },
      {
        "id": "carriage_saddle",
        "role": "Carries the tool along"
      },
      {
        "id": "apron",
        "role": "Handwheel and feed levers"
      },
      {
        "id": "cross_slide",
        "role": "Moves the tool in and out"
      },
      {
        "id": "compound_rest",
        "role": "Angled top slide"
      },
      {
        "id": "tool_post",
        "role": "Clamps the tool"
      },
      {
        "id": "cutting_tool",
        "role": "Cuts the metal"
      },
      {
        "id": "coolant_pump",
        "role": "Cools the cut"
      },
      {
        "id": "emergency_stop",
        "role": "Stops everything"
      },
      {
        "id": "push_button",
        "role": "Start and stop buttons"
      },
      {
        "id": "circuit_breaker",
        "role": "Protects the wiring"
      },
      {
        "id": "copper_wire",
        "role": "Mains power"
      },
      {
        "id": "led",
        "role": "Work light"
      }
    ],
    "connections": [
      [
        "steel",
        "lathe_bed",
        "mount"
      ],
      [
        "lathe_bed",
        "headstock",
        "mount"
      ],
      [
        "lathe_bed",
        "tailstock",
        "mount"
      ],
      [
        "lathe_bed",
        "carriage_saddle",
        "mount"
      ],
      [
        "headstock",
        "electric_motor",
        "mount"
      ],
      [
        "electric_motor",
        "rubber_belt",
        "motion"
      ],
      [
        "rubber_belt",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "spindle",
        "motion"
      ],
      [
        "spindle",
        "chuck",
        "mount"
      ],
      [
        "chuck_guard",
        "chuck",
        "mount"
      ],
      [
        "tailstock",
        "tailstock_quill",
        "mount"
      ],
      [
        "gearbox",
        "quick_change_gearbox",
        "motion"
      ],
      [
        "quick_change_gearbox",
        "feed_rod",
        "motion"
      ],
      [
        "quick_change_gearbox",
        "lead_screw",
        "motion"
      ],
      [
        "feed_rod",
        "apron",
        "motion"
      ],
      [
        "lead_screw",
        "apron",
        "motion"
      ],
      [
        "carriage_saddle",
        "apron",
        "mount"
      ],
      [
        "carriage_saddle",
        "cross_slide",
        "mount"
      ],
      [
        "cross_slide",
        "compound_rest",
        "mount"
      ],
      [
        "compound_rest",
        "tool_post",
        "mount"
      ],
      [
        "tool_post",
        "cutting_tool",
        "mount"
      ],
      [
        "coolant_pump",
        "cutting_tool",
        "flow"
      ],
      [
        "copper_wire",
        "circuit_breaker",
        "power"
      ],
      [
        "circuit_breaker",
        "emergency_stop",
        "power"
      ],
      [
        "emergency_stop",
        "push_button",
        "power"
      ],
      [
        "push_button",
        "electric_motor",
        "power"
      ],
      [
        "circuit_breaker",
        "coolant_pump",
        "power"
      ],
      [
        "circuit_breaker",
        "led",
        "power"
      ],
      [
        "chuck_guard",
        "push_button",
        "data"
      ],
      [
        "headstock",
        "led",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Metal lathe (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Metal_lathe"
      },
      {
        "title": "Lathe machine components (Introduction to Machining, Open Washington)",
        "url": "https://openwa.pressbooks.pub/intromachining1/chapter/wa10-3/"
      },
      {
        "title": "Lathe parts: names and functions (lathes.co.uk)",
        "url": "https://lathes.co.uk/latheparts/index.html"
      }
    ]
  },
  {
    "domain": "manufacturing",
    "id": "cnc_machine",
    "name": "CNC Machine",
    "icon": "🤖",
    "story": "Cuts parts from a plan using a computer.",
    "parts": [
      {
        "id": "machine_bed",
        "role": "The heavy base"
      },
      {
        "id": "machine_column",
        "role": "Holds the spindle head"
      },
      {
        "id": "worktable",
        "role": "Holds the workpiece"
      },
      {
        "id": "machine_vise",
        "role": "Clamps the part"
      },
      {
        "id": "linear_guides",
        "role": "Keep each axis straight"
      },
      {
        "id": "ball_screw",
        "role": "Drive each axis"
      },
      {
        "id": "servo_motor",
        "role": "Turn the ball screws"
      },
      {
        "id": "servo_drive",
        "role": "Power the servo motors"
      },
      {
        "id": "encoder",
        "role": "Measure each axis position"
      },
      {
        "id": "electric_motor",
        "role": "Spindle motor"
      },
      {
        "id": "spindle",
        "role": "Spins the cutter"
      },
      {
        "id": "tool_holder",
        "role": "Holds the cutter"
      },
      {
        "id": "cutting_tool",
        "role": "The milling cutter"
      },
      {
        "id": "tool_changer",
        "role": "Swaps tools"
      },
      {
        "id": "coolant_pump",
        "role": "Sprays coolant"
      },
      {
        "id": "chip_conveyor",
        "role": "Removes chips"
      },
      {
        "id": "lubrication_pump",
        "role": "Oils guides and screws"
      },
      {
        "id": "machine_enclosure",
        "role": "Keeps chips inside"
      },
      {
        "id": "sliding_door",
        "role": "Operator door"
      },
      {
        "id": "door_lock",
        "role": "Door safety interlock"
      },
      {
        "id": "microcontroller",
        "role": "The CNC controller"
      },
      {
        "id": "touchscreen",
        "role": "Control panel"
      },
      {
        "id": "usb_port",
        "role": "Loads the program"
      },
      {
        "id": "emergency_stop",
        "role": "Stops everything"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the electronics"
      },
      {
        "id": "led",
        "role": "Work light"
      }
    ],
    "connections": [
      [
        "machine_bed",
        "machine_column",
        "mount"
      ],
      [
        "machine_bed",
        "linear_guides",
        "mount"
      ],
      [
        "linear_guides",
        "worktable",
        "mount"
      ],
      [
        "worktable",
        "machine_vise",
        "mount"
      ],
      [
        "servo_motor",
        "ball_screw",
        "motion"
      ],
      [
        "ball_screw",
        "worktable",
        "motion"
      ],
      [
        "servo_drive",
        "servo_motor",
        "power"
      ],
      [
        "encoder",
        "servo_motor",
        "mount"
      ],
      [
        "encoder",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "servo_drive",
        "data"
      ],
      [
        "machine_column",
        "spindle",
        "mount"
      ],
      [
        "electric_motor",
        "spindle",
        "motion"
      ],
      [
        "spindle",
        "tool_holder",
        "mount"
      ],
      [
        "tool_holder",
        "cutting_tool",
        "mount"
      ],
      [
        "tool_changer",
        "tool_holder",
        "motion"
      ],
      [
        "machine_column",
        "tool_changer",
        "mount"
      ],
      [
        "microcontroller",
        "tool_changer",
        "data"
      ],
      [
        "coolant_pump",
        "cutting_tool",
        "flow"
      ],
      [
        "machine_bed",
        "chip_conveyor",
        "mount"
      ],
      [
        "lubrication_pump",
        "linear_guides",
        "flow"
      ],
      [
        "lubrication_pump",
        "ball_screw",
        "flow"
      ],
      [
        "machine_bed",
        "machine_enclosure",
        "mount"
      ],
      [
        "machine_enclosure",
        "sliding_door",
        "mount"
      ],
      [
        "sliding_door",
        "door_lock",
        "mount"
      ],
      [
        "door_lock",
        "microcontroller",
        "data"
      ],
      [
        "touchscreen",
        "microcontroller",
        "data"
      ],
      [
        "usb_port",
        "microcontroller",
        "data"
      ],
      [
        "emergency_stop",
        "microcontroller",
        "data"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "power_supply_unit",
        "servo_drive",
        "power"
      ],
      [
        "microcontroller",
        "electric_motor",
        "data"
      ],
      [
        "microcontroller",
        "coolant_pump",
        "data"
      ],
      [
        "machine_enclosure",
        "led",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "CNC milling machine setup and components (DMG MORI)",
        "url": "https://en.dmgmori.com/news-and-media/blog-and-stories/blog/blg2511-cnc-milling-machine-setup"
      },
      {
        "title": "CNC milling explained (Fictiv)",
        "url": "https://www.fictiv.com/articles/cnc-milling-explained"
      },
      {
        "title": "Parts of a CNC machine (Xometry)",
        "url": "https://www.xometry.com/resources/machining/parts-of-a-cnc-machine"
      }
    ]
  },
  {
    "domain": "manufacturing",
    "id": "conveyor_line",
    "name": "Conveyor Belt Line",
    "icon": "📦",
    "story": "Moves goods along a factory line.",
    "parts": [
      {
        "id": "steel",
        "role": "The conveyor frame"
      },
      {
        "id": "conveyor_belt",
        "role": "Carries the products"
      },
      {
        "id": "head_pulley",
        "role": "Drives the belt"
      },
      {
        "id": "tail_pulley",
        "role": "Turns the belt at the far end"
      },
      {
        "id": "carrying_idlers",
        "role": "Support the loaded belt"
      },
      {
        "id": "return_idlers",
        "role": "Support the empty belt"
      },
      {
        "id": "belt_take_up",
        "role": "Keeps the belt tight"
      },
      {
        "id": "belt_scraper",
        "role": "Cleans the belt"
      },
      {
        "id": "electric_motor",
        "role": "Drive motor"
      },
      {
        "id": "gearbox",
        "role": "Slows the motor"
      },
      {
        "id": "variable_frequency_drive",
        "role": "Controls belt speed"
      },
      {
        "id": "plc",
        "role": "Controls the line"
      },
      {
        "id": "loading_chute",
        "role": "Puts items on the belt"
      },
      {
        "id": "discharge_chute",
        "role": "Sends items off the end"
      },
      {
        "id": "proximity_sensor",
        "role": "Detects products"
      },
      {
        "id": "camera",
        "role": "Checks products"
      },
      {
        "id": "hall_sensor",
        "role": "Measures belt speed"
      },
      {
        "id": "belt_misalignment_switch",
        "role": "Detects belt drift"
      },
      {
        "id": "robotic_arm",
        "role": "Picks products"
      },
      {
        "id": "pull_cord_switch",
        "role": "Stops the belt from anywhere"
      },
      {
        "id": "emergency_stop",
        "role": "Stop button"
      },
      {
        "id": "safety_guard",
        "role": "Covers pinch points"
      },
      {
        "id": "touchscreen",
        "role": "Operator screen"
      },
      {
        "id": "copper_wire",
        "role": "Power supply"
      }
    ],
    "connections": [
      [
        "steel",
        "head_pulley",
        "mount"
      ],
      [
        "steel",
        "tail_pulley",
        "mount"
      ],
      [
        "steel",
        "carrying_idlers",
        "mount"
      ],
      [
        "steel",
        "return_idlers",
        "mount"
      ],
      [
        "steel",
        "belt_take_up",
        "mount"
      ],
      [
        "head_pulley",
        "conveyor_belt",
        "motion"
      ],
      [
        "tail_pulley",
        "conveyor_belt",
        "motion"
      ],
      [
        "carrying_idlers",
        "conveyor_belt",
        "mount"
      ],
      [
        "return_idlers",
        "conveyor_belt",
        "mount"
      ],
      [
        "belt_take_up",
        "conveyor_belt",
        "motion"
      ],
      [
        "belt_scraper",
        "conveyor_belt",
        "mount"
      ],
      [
        "electric_motor",
        "gearbox",
        "motion"
      ],
      [
        "gearbox",
        "head_pulley",
        "motion"
      ],
      [
        "variable_frequency_drive",
        "electric_motor",
        "power"
      ],
      [
        "copper_wire",
        "variable_frequency_drive",
        "power"
      ],
      [
        "copper_wire",
        "plc",
        "power"
      ],
      [
        "plc",
        "variable_frequency_drive",
        "data"
      ],
      [
        "loading_chute",
        "conveyor_belt",
        "flow"
      ],
      [
        "conveyor_belt",
        "discharge_chute",
        "flow"
      ],
      [
        "proximity_sensor",
        "plc",
        "data"
      ],
      [
        "camera",
        "plc",
        "data"
      ],
      [
        "hall_sensor",
        "tail_pulley",
        "mount"
      ],
      [
        "hall_sensor",
        "plc",
        "data"
      ],
      [
        "belt_misalignment_switch",
        "plc",
        "data"
      ],
      [
        "plc",
        "robotic_arm",
        "data"
      ],
      [
        "pull_cord_switch",
        "plc",
        "data"
      ],
      [
        "emergency_stop",
        "plc",
        "data"
      ],
      [
        "safety_guard",
        "head_pulley",
        "mount"
      ],
      [
        "touchscreen",
        "plc",
        "data"
      ],
      [
        "steel",
        "proximity_sensor",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Components of a standard belt conveyor (Martin Engineering)",
        "url": "https://foundations.martin-eng.com/knowledge/components-of-a-standard-belt-conveyor"
      },
      {
        "title": "Conveyor belt (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Conveyor_belt"
      },
      {
        "title": "Belt conveyors for bulk materials (National Safety Council)",
        "url": "https://www.nsc.org/getmedia/a422295b-a2a0-4332-9a1c-622feee9ab20/data-belt-conveyors-bulk-materials.pdf.aspx"
      }
    ]
  },
  {
    "domain": "manufacturing",
    "id": "three_d_printer",
    "name": "3D Printer",
    "icon": "🖨️",
    "story": "Builds objects one thin layer at a time.",
    "parts": [
      {
        "id": "aluminum",
        "role": "The printer frame"
      },
      {
        "id": "linear_guides",
        "role": "Guide each axis"
      },
      {
        "id": "stepper_motor",
        "role": "Move the X, Y and Z axes"
      },
      {
        "id": "stepper_driver",
        "role": "Power the motors"
      },
      {
        "id": "rubber_belt",
        "role": "Timing belts for X and Y"
      },
      {
        "id": "lead_screw",
        "role": "Lifts the Z axis"
      },
      {
        "id": "limit_switch",
        "role": "End stops for homing"
      },
      {
        "id": "heating_plate",
        "role": "The heated bed"
      },
      {
        "id": "temperature_sensor",
        "role": "Measures bed temperature"
      },
      {
        "id": "build_surface",
        "role": "The print sheet"
      },
      {
        "id": "bed_level_probe",
        "role": "Measures bed flatness"
      },
      {
        "id": "filament_spool",
        "role": "Holds the plastic"
      },
      {
        "id": "filament_runout_sensor",
        "role": "Detects empty spool"
      },
      {
        "id": "extruder",
        "role": "Pushes the filament"
      },
      {
        "id": "bowden_tube",
        "role": "Guides the filament"
      },
      {
        "id": "hotend",
        "role": "Melts the plastic"
      },
      {
        "id": "heater_cartridge",
        "role": "Heats the hotend"
      },
      {
        "id": "thermistor",
        "role": "Measures hotend temperature"
      },
      {
        "id": "nozzle",
        "role": "Squeezes out the plastic"
      },
      {
        "id": "fan_blades",
        "role": "Cools each layer"
      },
      {
        "id": "microcontroller",
        "role": "The mainboard"
      },
      {
        "id": "firmware_standard",
        "role": "Printer firmware"
      },
      {
        "id": "touchscreen",
        "role": "Control screen"
      },
      {
        "id": "sd_card_slot",
        "role": "Loads print files"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the printer"
      },
      {
        "id": "copper_wire",
        "role": "Mains cable"
      }
    ],
    "connections": [
      [
        "aluminum",
        "linear_guides",
        "mount"
      ],
      [
        "aluminum",
        "stepper_motor",
        "mount"
      ],
      [
        "aluminum",
        "filament_spool",
        "mount"
      ],
      [
        "stepper_driver",
        "stepper_motor",
        "power"
      ],
      [
        "stepper_motor",
        "rubber_belt",
        "motion"
      ],
      [
        "stepper_motor",
        "lead_screw",
        "motion"
      ],
      [
        "rubber_belt",
        "hotend",
        "motion"
      ],
      [
        "lead_screw",
        "linear_guides",
        "motion"
      ],
      [
        "linear_guides",
        "hotend",
        "mount"
      ],
      [
        "linear_guides",
        "heating_plate",
        "mount"
      ],
      [
        "limit_switch",
        "microcontroller",
        "data"
      ],
      [
        "aluminum",
        "limit_switch",
        "mount"
      ],
      [
        "heating_plate",
        "build_surface",
        "mount"
      ],
      [
        "temperature_sensor",
        "heating_plate",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "bed_level_probe",
        "hotend",
        "mount"
      ],
      [
        "bed_level_probe",
        "microcontroller",
        "data"
      ],
      [
        "filament_spool",
        "filament_runout_sensor",
        "flow"
      ],
      [
        "filament_runout_sensor",
        "microcontroller",
        "data"
      ],
      [
        "filament_runout_sensor",
        "extruder",
        "flow"
      ],
      [
        "extruder",
        "bowden_tube",
        "flow"
      ],
      [
        "bowden_tube",
        "hotend",
        "flow"
      ],
      [
        "heater_cartridge",
        "hotend",
        "mount"
      ],
      [
        "thermistor",
        "hotend",
        "mount"
      ],
      [
        "thermistor",
        "microcontroller",
        "data"
      ],
      [
        "hotend",
        "nozzle",
        "flow"
      ],
      [
        "fan_blades",
        "nozzle",
        "flow"
      ],
      [
        "microcontroller",
        "stepper_driver",
        "data"
      ],
      [
        "microcontroller",
        "heater_cartridge",
        "power"
      ],
      [
        "microcontroller",
        "heating_plate",
        "power"
      ],
      [
        "microcontroller",
        "extruder",
        "data"
      ],
      [
        "microcontroller",
        "fan_blades",
        "data"
      ],
      [
        "firmware_standard",
        "microcontroller",
        "command"
      ],
      [
        "touchscreen",
        "microcontroller",
        "data"
      ],
      [
        "sd_card_slot",
        "microcontroller",
        "data"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "power_supply_unit",
        "stepper_driver",
        "power"
      ]
    ],
    "references": [
      {
        "title": "RepRap hardware overview (RepRap wiki)",
        "url": "https://reprap.org/wiki/Hardware"
      },
      {
        "title": "Anatomy of a 3D printer (MatterHackers)",
        "url": "https://www.matterhackers.com/articles/anatomy-of-a-3d-printer"
      },
      {
        "title": "3D printing machine parts and their functions (Xometry)",
        "url": "https://www.xometry.com/resources/3d-printing/3d-printer-parts/"
      }
    ]
  },
  {
    "domain": "safety",
    "id": "fire_extinguisher",
    "name": "Fire Extinguisher",
    "icon": "🧯",
    "story": "Puts out small fires quickly.",
    "parts": [
      {
        "id": "steel",
        "role": "The steel cylinder"
      },
      {
        "id": "fire_suppressant",
        "role": "The powder or foam"
      },
      {
        "id": "nitrogen_charge",
        "role": "Pushes the agent out"
      },
      {
        "id": "siphon_tube",
        "role": "Lifts the agent to the valve"
      },
      {
        "id": "collar_o_ring",
        "role": "Seals the valve to the neck"
      },
      {
        "id": "valve_body",
        "role": "The metal valve head"
      },
      {
        "id": "valve_stem",
        "role": "Opens the flow"
      },
      {
        "id": "o_ring_seal",
        "role": "Seals the valve stem"
      },
      {
        "id": "return_spring",
        "role": "Closes the valve"
      },
      {
        "id": "operating_lever",
        "role": "Squeeze to spray"
      },
      {
        "id": "carry_handle",
        "role": "Hold it here"
      },
      {
        "id": "safety_pin",
        "role": "Stops accidents"
      },
      {
        "id": "tamper_seal",
        "role": "Shows it has been used"
      },
      {
        "id": "pressure_gauge",
        "role": "Shows if it is ready"
      },
      {
        "id": "discharge_hose",
        "role": "Aims the spray"
      },
      {
        "id": "nozzle",
        "role": "Shapes the spray"
      },
      {
        "id": "hose_strap",
        "role": "Holds the hose"
      },
      {
        "id": "wall_bracket",
        "role": "Holds it on the wall"
      },
      {
        "id": "instruction_label",
        "role": "How to use it"
      },
      {
        "id": "inspection_tag",
        "role": "Records each check"
      }
    ],
    "connections": [
      [
        "steel",
        "fire_suppressant",
        "mount"
      ],
      [
        "steel",
        "nitrogen_charge",
        "mount"
      ],
      [
        "nitrogen_charge",
        "fire_suppressant",
        "flow"
      ],
      [
        "fire_suppressant",
        "siphon_tube",
        "flow"
      ],
      [
        "siphon_tube",
        "valve_body",
        "flow"
      ],
      [
        "steel",
        "collar_o_ring",
        "mount"
      ],
      [
        "collar_o_ring",
        "valve_body",
        "mount"
      ],
      [
        "valve_body",
        "valve_stem",
        "mount"
      ],
      [
        "valve_stem",
        "o_ring_seal",
        "mount"
      ],
      [
        "return_spring",
        "valve_stem",
        "motion"
      ],
      [
        "operating_lever",
        "valve_stem",
        "motion"
      ],
      [
        "valve_body",
        "operating_lever",
        "mount"
      ],
      [
        "valve_body",
        "carry_handle",
        "mount"
      ],
      [
        "safety_pin",
        "operating_lever",
        "mount"
      ],
      [
        "tamper_seal",
        "safety_pin",
        "mount"
      ],
      [
        "valve_body",
        "pressure_gauge",
        "flow"
      ],
      [
        "valve_body",
        "discharge_hose",
        "flow"
      ],
      [
        "discharge_hose",
        "nozzle",
        "flow"
      ],
      [
        "hose_strap",
        "discharge_hose",
        "mount"
      ],
      [
        "steel",
        "hose_strap",
        "mount"
      ],
      [
        "wall_bracket",
        "steel",
        "mount"
      ],
      [
        "instruction_label",
        "steel",
        "mount"
      ],
      [
        "inspection_tag",
        "carry_handle",
        "mount"
      ]
    ],
    "references": [
      {
        "title": "Kidde Pro Line extinguisher parts diagram (service manual)",
        "url": "https://www.manualslib.com/manual/87199/Kidde-Pro-Line.html?page=13"
      },
      {
        "title": "Fire extinguisher parts book (Amerex)",
        "url": "https://amerex-fire.com/upl/downloads/library/parts-book.pdf"
      },
      {
        "title": "Technical description of a fire extinguisher (CUNY)",
        "url": "https://kenglish21007.commons.gc.cuny.edu/technical-description/"
      }
    ]
  },
  {
    "domain": "safety",
    "id": "smoke_detector",
    "name": "Smoke Detector",
    "icon": "🚨",
    "story": "Warns people when smoke is in the air.",
    "parts": [
      {
        "id": "mounting_plate",
        "role": "Fixes it to the ceiling"
      },
      {
        "id": "detector_housing",
        "role": "The case"
      },
      {
        "id": "insect_screen",
        "role": "Keeps insects out"
      },
      {
        "id": "smoke_sensor",
        "role": "The dark smoke chamber"
      },
      {
        "id": "ir_led",
        "role": "Flashes the light beam"
      },
      {
        "id": "lens",
        "role": "Focuses the beam"
      },
      {
        "id": "photodiode",
        "role": "Catches scattered light"
      },
      {
        "id": "detector_ic",
        "role": "Measures the signal"
      },
      {
        "id": "pcb",
        "role": "The circuit board"
      },
      {
        "id": "microcontroller",
        "role": "Decides when to alarm"
      },
      {
        "id": "temperature_sensor",
        "role": "Senses heat"
      },
      {
        "id": "co_sensor",
        "role": "Senses carbon monoxide"
      },
      {
        "id": "piezo_buzzer",
        "role": "The loud horn"
      },
      {
        "id": "speaker",
        "role": "Spoken warnings"
      },
      {
        "id": "led",
        "role": "Status light"
      },
      {
        "id": "push_button",
        "role": "Test and hush button"
      },
      {
        "id": "battery",
        "role": "Backup power"
      },
      {
        "id": "copper_wire",
        "role": "Mains wiring"
      },
      {
        "id": "power_supply_unit",
        "role": "Mains power supply"
      },
      {
        "id": "wifi",
        "role": "Links to other alarms"
      }
    ],
    "connections": [
      [
        "mounting_plate",
        "detector_housing",
        "mount"
      ],
      [
        "detector_housing",
        "insect_screen",
        "mount"
      ],
      [
        "insect_screen",
        "smoke_sensor",
        "flow"
      ],
      [
        "detector_housing",
        "pcb",
        "mount"
      ],
      [
        "pcb",
        "smoke_sensor",
        "mount"
      ],
      [
        "ir_led",
        "smoke_sensor",
        "mount"
      ],
      [
        "photodiode",
        "smoke_sensor",
        "mount"
      ],
      [
        "lens",
        "ir_led",
        "mount"
      ],
      [
        "photodiode",
        "detector_ic",
        "data"
      ],
      [
        "detector_ic",
        "ir_led",
        "power"
      ],
      [
        "detector_ic",
        "microcontroller",
        "data"
      ],
      [
        "pcb",
        "microcontroller",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "co_sensor",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "piezo_buzzer",
        "data"
      ],
      [
        "microcontroller",
        "speaker",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "detector_housing",
        "push_button",
        "mount"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "battery",
        "pcb",
        "power"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "pcb",
        "power"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ]
    ],
    "references": [
      {
        "title": "How smoke detectors work (Explain that Stuff)",
        "url": "https://www.explainthatstuff.com/smokedetector.html"
      },
      {
        "title": "Smoke detector (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Smoke_detector"
      },
      {
        "title": "How smoke alarms work (Chatham County Fire Marshal)",
        "url": "https://www.chathamcountync.gov/government/departments-programs-a-h/fire-marshal-s-office/smoke-alarms-smoke-detectors/how-smoke-alarms-work"
      }
    ]
  },
  {
    "domain": "safety",
    "id": "earthquake_alarm",
    "name": "Earthquake Alarm",
    "icon": "📳",
    "story": "Warns when the ground starts shaking.",
    "parts": [
      {
        "id": "concrete",
        "role": "The sensor pier"
      },
      {
        "id": "seismometer",
        "role": "Feels small ground movements"
      },
      {
        "id": "accelerometer",
        "role": "Measures strong shaking"
      },
      {
        "id": "gps",
        "role": "Exact time and position"
      },
      {
        "id": "data_acquisition_system",
        "role": "The station data logger"
      },
      {
        "id": "solar_panels",
        "role": "Power the station"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "microwave_transmitter",
        "role": "Sends data from the station"
      },
      {
        "id": "antenna",
        "role": "Radio link"
      },
      {
        "id": "server_cluster",
        "role": "Alert centre computers"
      },
      {
        "id": "eew_algorithm",
        "role": "Detection software"
      },
      {
        "id": "alert_receiver",
        "role": "Receives the warning"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the receiver"
      },
      {
        "id": "siren",
        "role": "Loud warning"
      },
      {
        "id": "speaker",
        "role": "Drop, Cover, Hold On message"
      },
      {
        "id": "led",
        "role": "Flashing warning light"
      },
      {
        "id": "oled",
        "role": "Seconds-until-shaking display"
      },
      {
        "id": "safety_relay",
        "role": "Triggers safety actions"
      },
      {
        "id": "gas_shutoff_valve",
        "role": "Closes the gas supply"
      },
      {
        "id": "wifi",
        "role": "Sends alerts to phones"
      }
    ],
    "connections": [
      [
        "concrete",
        "seismometer",
        "mount"
      ],
      [
        "concrete",
        "accelerometer",
        "mount"
      ],
      [
        "seismometer",
        "data_acquisition_system",
        "data"
      ],
      [
        "accelerometer",
        "data_acquisition_system",
        "data"
      ],
      [
        "gps",
        "data_acquisition_system",
        "data"
      ],
      [
        "solar_panels",
        "battery",
        "power"
      ],
      [
        "battery",
        "data_acquisition_system",
        "power"
      ],
      [
        "data_acquisition_system",
        "microwave_transmitter",
        "data"
      ],
      [
        "microwave_transmitter",
        "antenna",
        "data"
      ],
      [
        "antenna",
        "server_cluster",
        "data"
      ],
      [
        "eew_algorithm",
        "server_cluster",
        "command"
      ],
      [
        "server_cluster",
        "alert_receiver",
        "data"
      ],
      [
        "power_supply_unit",
        "alert_receiver",
        "power"
      ],
      [
        "alert_receiver",
        "siren",
        "data"
      ],
      [
        "alert_receiver",
        "speaker",
        "data"
      ],
      [
        "alert_receiver",
        "led",
        "data"
      ],
      [
        "alert_receiver",
        "oled",
        "data"
      ],
      [
        "alert_receiver",
        "safety_relay",
        "data"
      ],
      [
        "safety_relay",
        "gas_shutoff_valve",
        "power"
      ],
      [
        "alert_receiver",
        "wifi",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Earthquake early warning: how it works (California Governor's Office of Emergency Services)",
        "url": "https://earthquake.ca.gov/how-it-works/"
      },
      {
        "title": "Earthquake early warning overview (USGS)",
        "url": "https://www.usgs.gov/programs/earthquake-hazards/science/earthquake-early-warning-overview"
      },
      {
        "title": "Earthquake early warning basics (USGS)",
        "url": "https://www.usgs.gov/media/images/earthquake-early-warning-basics-0"
      }
    ]
  },
  {
    "domain": "science",
    "id": "microscope",
    "name": "Microscope",
    "icon": "🔬",
    "story": "Makes tiny things look large and clear.",
    "parts": [
      {
        "id": "microscope_base",
        "role": "The heavy base"
      },
      {
        "id": "microscope_arm",
        "role": "The arm"
      },
      {
        "id": "copper_wire",
        "role": "Power cord"
      },
      {
        "id": "power_supply_unit",
        "role": "Powers the lamp"
      },
      {
        "id": "push_button",
        "role": "Light switch"
      },
      {
        "id": "led",
        "role": "The lamp"
      },
      {
        "id": "lens",
        "role": "Collector lens"
      },
      {
        "id": "light_filter",
        "role": "Colour filter"
      },
      {
        "id": "microscope_condenser",
        "role": "Focuses light on the sample"
      },
      {
        "id": "iris_diaphragm",
        "role": "Controls the light"
      },
      {
        "id": "microscope_stage",
        "role": "Holds the slide"
      },
      {
        "id": "mechanical_stage",
        "role": "Moves the slide"
      },
      {
        "id": "coarse_focus",
        "role": "Quick focusing"
      },
      {
        "id": "fine_focus",
        "role": "Sharp focusing"
      },
      {
        "id": "revolving_nosepiece",
        "role": "Swaps the lenses"
      },
      {
        "id": "objective_lens",
        "role": "Enlarges the sample"
      },
      {
        "id": "binocular_head",
        "role": "Carries the image up"
      },
      {
        "id": "prism",
        "role": "Splits light to the eyepieces"
      },
      {
        "id": "eyepiece",
        "role": "Where you look"
      },
      {
        "id": "camera",
        "role": "Records the image"
      }
    ],
    "connections": [
      [
        "microscope_base",
        "microscope_arm",
        "mount"
      ],
      [
        "microscope_base",
        "led",
        "mount"
      ],
      [
        "microscope_base",
        "power_supply_unit",
        "mount"
      ],
      [
        "copper_wire",
        "power_supply_unit",
        "power"
      ],
      [
        "power_supply_unit",
        "push_button",
        "power"
      ],
      [
        "push_button",
        "led",
        "power"
      ],
      [
        "led",
        "lens",
        "flow"
      ],
      [
        "lens",
        "light_filter",
        "flow"
      ],
      [
        "light_filter",
        "microscope_condenser",
        "flow"
      ],
      [
        "microscope_condenser",
        "iris_diaphragm",
        "mount"
      ],
      [
        "microscope_condenser",
        "microscope_stage",
        "flow"
      ],
      [
        "microscope_arm",
        "microscope_stage",
        "mount"
      ],
      [
        "microscope_stage",
        "mechanical_stage",
        "mount"
      ],
      [
        "microscope_arm",
        "coarse_focus",
        "mount"
      ],
      [
        "coarse_focus",
        "microscope_stage",
        "motion"
      ],
      [
        "fine_focus",
        "coarse_focus",
        "motion"
      ],
      [
        "microscope_arm",
        "revolving_nosepiece",
        "mount"
      ],
      [
        "revolving_nosepiece",
        "objective_lens",
        "mount"
      ],
      [
        "microscope_stage",
        "objective_lens",
        "flow"
      ],
      [
        "objective_lens",
        "binocular_head",
        "flow"
      ],
      [
        "microscope_arm",
        "binocular_head",
        "mount"
      ],
      [
        "binocular_head",
        "prism",
        "mount"
      ],
      [
        "prism",
        "eyepiece",
        "flow"
      ],
      [
        "prism",
        "camera",
        "flow"
      ]
    ],
    "references": [
      {
        "title": "The light microscope (Columbia University histology lab)",
        "url": "https://www.columbia.edu/itc/hs/medical/pathologylab_2009/microscope.html"
      },
      {
        "title": "The microscope (Anatomy and Physiology histology atlas, Pressbooks)",
        "url": "https://pressbooks.pub/aandp2histologyatlas/chapter/the-microscope/"
      },
      {
        "title": "Compound microscopes (MRC Laboratory of Molecular Biology)",
        "url": "https://www2.mrc-lmb.cam.ac.uk/groups/M4S/microscopes1.php"
      }
    ]
  },
  {
    "domain": "science",
    "id": "geiger_counter",
    "name": "Geiger Counter",
    "icon": "☢️",
    "story": "Detects and counts radiation.",
    "parts": [
      {
        "id": "instrument_case",
        "role": "The tough case"
      },
      {
        "id": "geiger_tube",
        "role": "The Geiger–Müller tube"
      },
      {
        "id": "mica_window",
        "role": "Thin window for weak radiation"
      },
      {
        "id": "anode_wire",
        "role": "The high-voltage centre wire"
      },
      {
        "id": "cathode_cylinder",
        "role": "The metal tube wall"
      },
      {
        "id": "quench_gas",
        "role": "Gas that radiation ionises"
      },
      {
        "id": "battery",
        "role": "Powers the counter"
      },
      {
        "id": "transformer",
        "role": "Steps up the voltage"
      },
      {
        "id": "voltage_multiplier",
        "role": "Builds high voltage"
      },
      {
        "id": "load_resistor",
        "role": "Protects the tube"
      },
      {
        "id": "pulse_detector",
        "role": "Cleans up each pulse"
      },
      {
        "id": "pcb",
        "role": "The circuit board"
      },
      {
        "id": "microcontroller",
        "role": "Counts the pulses"
      },
      {
        "id": "firmware_standard",
        "role": "Counting program"
      },
      {
        "id": "oled",
        "role": "Shows the count rate"
      },
      {
        "id": "piezo_buzzer",
        "role": "Makes the clicks"
      },
      {
        "id": "led",
        "role": "Flashes with each count"
      },
      {
        "id": "push_button",
        "role": "Mode buttons"
      },
      {
        "id": "usb_port",
        "role": "Downloads readings"
      },
      {
        "id": "sd_card_slot",
        "role": "Logs readings"
      }
    ],
    "connections": [
      [
        "instrument_case",
        "geiger_tube",
        "mount"
      ],
      [
        "instrument_case",
        "pcb",
        "mount"
      ],
      [
        "instrument_case",
        "push_button",
        "mount"
      ],
      [
        "geiger_tube",
        "mica_window",
        "mount"
      ],
      [
        "geiger_tube",
        "anode_wire",
        "mount"
      ],
      [
        "geiger_tube",
        "cathode_cylinder",
        "mount"
      ],
      [
        "geiger_tube",
        "quench_gas",
        "mount"
      ],
      [
        "battery",
        "pcb",
        "power"
      ],
      [
        "battery",
        "transformer",
        "power"
      ],
      [
        "transformer",
        "voltage_multiplier",
        "power"
      ],
      [
        "voltage_multiplier",
        "load_resistor",
        "power"
      ],
      [
        "load_resistor",
        "anode_wire",
        "power"
      ],
      [
        "cathode_cylinder",
        "pcb",
        "power"
      ],
      [
        "anode_wire",
        "pulse_detector",
        "data"
      ],
      [
        "pulse_detector",
        "microcontroller",
        "data"
      ],
      [
        "pcb",
        "microcontroller",
        "mount"
      ],
      [
        "firmware_standard",
        "microcontroller",
        "command"
      ],
      [
        "microcontroller",
        "oled",
        "data"
      ],
      [
        "microcontroller",
        "piezo_buzzer",
        "data"
      ],
      [
        "microcontroller",
        "led",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "usb_port",
        "microcontroller",
        "data"
      ],
      [
        "sd_card_slot",
        "microcontroller",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Geiger counter (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Geiger_counter"
      },
      {
        "title": "How Geiger counters work (Explain that Stuff)",
        "url": "https://explainthatstuff.com/how-geiger-counters-work.html"
      },
      {
        "title": "Geiger-Mueller tubes (ORAU Health Physics Museum)",
        "url": "https://orau.org/health-physics-museum/collection/geiger-mueller-tubes/index.html"
      }
    ]
  },
  {
    "domain": "science",
    "id": "spectrometer",
    "name": "Spectrometer",
    "icon": "🌈",
    "story": "Shows the colours of light from a substance.",
    "parts": [
      {
        "id": "power_supply_unit",
        "role": "Powers lamp and electronics"
      },
      {
        "id": "broadband_lamp",
        "role": "The light source"
      },
      {
        "id": "cuvette_holder",
        "role": "Holds the sample"
      },
      {
        "id": "lens",
        "role": "Focuses light into the fibre"
      },
      {
        "id": "optical_fiber",
        "role": "Carries the light"
      },
      {
        "id": "sma_connector",
        "role": "Joins the fibre"
      },
      {
        "id": "entrance_slit",
        "role": "Lets in a thin strip of light"
      },
      {
        "id": "order_sorting_filter",
        "role": "Blocks overlapping colours"
      },
      {
        "id": "optical_mirror",
        "role": "Collimating mirror"
      },
      {
        "id": "diffraction_grating",
        "role": "Spreads out the colours"
      },
      {
        "id": "focusing_mirror",
        "role": "Focuses each colour"
      },
      {
        "id": "ccd_detector",
        "role": "Measures each colour"
      },
      {
        "id": "light_baffle",
        "role": "Blocks stray light"
      },
      {
        "id": "aluminum",
        "role": "The optical bench"
      },
      {
        "id": "temperature_sensor",
        "role": "Watches the bench temperature"
      },
      {
        "id": "data_acquisition_system",
        "role": "Reads the detector"
      },
      {
        "id": "microcontroller",
        "role": "Controls the spectrometer"
      },
      {
        "id": "usb_port",
        "role": "Links to the computer"
      },
      {
        "id": "spectrum_software",
        "role": "Draws the spectrum"
      },
      {
        "id": "touchscreen",
        "role": "Shows the graph"
      }
    ],
    "connections": [
      [
        "power_supply_unit",
        "broadband_lamp",
        "power"
      ],
      [
        "power_supply_unit",
        "microcontroller",
        "power"
      ],
      [
        "broadband_lamp",
        "cuvette_holder",
        "flow"
      ],
      [
        "cuvette_holder",
        "lens",
        "flow"
      ],
      [
        "lens",
        "optical_fiber",
        "flow"
      ],
      [
        "optical_fiber",
        "sma_connector",
        "flow"
      ],
      [
        "sma_connector",
        "entrance_slit",
        "flow"
      ],
      [
        "entrance_slit",
        "order_sorting_filter",
        "flow"
      ],
      [
        "order_sorting_filter",
        "optical_mirror",
        "flow"
      ],
      [
        "optical_mirror",
        "diffraction_grating",
        "flow"
      ],
      [
        "diffraction_grating",
        "focusing_mirror",
        "flow"
      ],
      [
        "focusing_mirror",
        "ccd_detector",
        "flow"
      ],
      [
        "aluminum",
        "sma_connector",
        "mount"
      ],
      [
        "aluminum",
        "optical_mirror",
        "mount"
      ],
      [
        "aluminum",
        "diffraction_grating",
        "mount"
      ],
      [
        "aluminum",
        "focusing_mirror",
        "mount"
      ],
      [
        "aluminum",
        "ccd_detector",
        "mount"
      ],
      [
        "aluminum",
        "light_baffle",
        "mount"
      ],
      [
        "temperature_sensor",
        "aluminum",
        "mount"
      ],
      [
        "temperature_sensor",
        "microcontroller",
        "data"
      ],
      [
        "ccd_detector",
        "data_acquisition_system",
        "data"
      ],
      [
        "data_acquisition_system",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "usb_port",
        "data"
      ],
      [
        "usb_port",
        "spectrum_software",
        "data"
      ],
      [
        "spectrum_software",
        "touchscreen",
        "data"
      ]
    ],
    "references": [
      {
        "title": "Czerny–Turner monochromator model (COMSOL)",
        "url": "https://doc.comsol.com/6.1/doc/com.comsol.help.models.roptics.czerny_turner_monochromator/czerny_turner_monochromator.html"
      },
      {
        "title": "Monochromator (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Monochromator"
      },
      {
        "title": "Scanning multichannel spectrometry using a CCD (US patent 5,173,748)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5173748"
      }
    ]
  },
  {
    "domain": "science",
    "id": "weather_station",
    "name": "Weather Station",
    "icon": "⛅",
    "story": "Measures the weather at one place.",
    "parts": [
      {
        "id": "concrete",
        "role": "Foundation"
      },
      {
        "id": "weather_mast",
        "role": "Holds the sensors"
      },
      {
        "id": "steel",
        "role": "The crossarm"
      },
      {
        "id": "anemometer",
        "role": "Measures wind speed"
      },
      {
        "id": "wind_vane",
        "role": "Shows wind direction"
      },
      {
        "id": "radiation_shield",
        "role": "Shades the sensors"
      },
      {
        "id": "temperature_sensor",
        "role": "Measures air temperature"
      },
      {
        "id": "humidity_sensor",
        "role": "Measures humidity"
      },
      {
        "id": "barometer",
        "role": "Measures air pressure"
      },
      {
        "id": "tipping_bucket_rain_gauge",
        "role": "Measures rainfall"
      },
      {
        "id": "rain_sensor",
        "role": "Detects when it is raining"
      },
      {
        "id": "pyranometer",
        "role": "Measures sunlight"
      },
      {
        "id": "soil_sensor",
        "role": "Measures soil moisture"
      },
      {
        "id": "weatherproof_enclosure",
        "role": "Protects the electronics"
      },
      {
        "id": "data_acquisition_system",
        "role": "The data logger"
      },
      {
        "id": "gps",
        "role": "Time and location"
      },
      {
        "id": "solar_panels",
        "role": "Make power"
      },
      {
        "id": "charge_controller",
        "role": "Charges the battery safely"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "wifi",
        "role": "Sends the data"
      },
      {
        "id": "antenna",
        "role": "Radio link"
      },
      {
        "id": "lightning_protection",
        "role": "Protects from lightning"
      }
    ],
    "connections": [
      [
        "concrete",
        "weather_mast",
        "mount"
      ],
      [
        "concrete",
        "tipping_bucket_rain_gauge",
        "mount"
      ],
      [
        "weather_mast",
        "steel",
        "mount"
      ],
      [
        "steel",
        "anemometer",
        "mount"
      ],
      [
        "steel",
        "wind_vane",
        "mount"
      ],
      [
        "steel",
        "rain_sensor",
        "mount"
      ],
      [
        "weather_mast",
        "radiation_shield",
        "mount"
      ],
      [
        "radiation_shield",
        "temperature_sensor",
        "mount"
      ],
      [
        "radiation_shield",
        "humidity_sensor",
        "mount"
      ],
      [
        "weather_mast",
        "pyranometer",
        "mount"
      ],
      [
        "weather_mast",
        "weatherproof_enclosure",
        "mount"
      ],
      [
        "weather_mast",
        "solar_panels",
        "mount"
      ],
      [
        "weather_mast",
        "lightning_protection",
        "mount"
      ],
      [
        "weatherproof_enclosure",
        "data_acquisition_system",
        "mount"
      ],
      [
        "weatherproof_enclosure",
        "barometer",
        "mount"
      ],
      [
        "anemometer",
        "data_acquisition_system",
        "data"
      ],
      [
        "wind_vane",
        "data_acquisition_system",
        "data"
      ],
      [
        "temperature_sensor",
        "data_acquisition_system",
        "data"
      ],
      [
        "humidity_sensor",
        "data_acquisition_system",
        "data"
      ],
      [
        "barometer",
        "data_acquisition_system",
        "data"
      ],
      [
        "tipping_bucket_rain_gauge",
        "data_acquisition_system",
        "data"
      ],
      [
        "rain_sensor",
        "data_acquisition_system",
        "data"
      ],
      [
        "pyranometer",
        "data_acquisition_system",
        "data"
      ],
      [
        "soil_sensor",
        "data_acquisition_system",
        "data"
      ],
      [
        "gps",
        "data_acquisition_system",
        "data"
      ],
      [
        "solar_panels",
        "charge_controller",
        "power"
      ],
      [
        "charge_controller",
        "battery",
        "power"
      ],
      [
        "battery",
        "data_acquisition_system",
        "power"
      ],
      [
        "data_acquisition_system",
        "wifi",
        "data"
      ],
      [
        "data_acquisition_system",
        "antenna",
        "data"
      ]
    ],
    "references": [
      {
        "title": "U.S. Climate Reference Network instruments (NOAA NCEI)",
        "url": "https://www.ncei.noaa.gov/access/crn/instruments.html"
      },
      {
        "title": "Weather station instruments (UMass Lowell)",
        "url": "https://www.uml.edu/sciences/eeas/weather-station/instruments/instruments.aspx"
      },
      {
        "title": "Automatic weather station (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Automatic_weather_station"
      }
    ]
  },
  {
    "domain": "science",
    "id": "seismograph",
    "name": "Seismograph",
    "icon": "📈",
    "story": "Records the movement of the ground over time.",
    "parts": [
      {
        "id": "concrete",
        "role": "The pier on solid ground"
      },
      {
        "id": "leveling_feet",
        "role": "Level the sensor"
      },
      {
        "id": "sensor_case",
        "role": "Sealed case"
      },
      {
        "id": "heat_insulation",
        "role": "Keeps temperature steady"
      },
      {
        "id": "seismometer",
        "role": "The seismometer"
      },
      {
        "id": "suspension_spring",
        "role": "Holds the mass"
      },
      {
        "id": "seismic_mass",
        "role": "Stays still as the ground moves"
      },
      {
        "id": "pickup_coil",
        "role": "Makes the signal"
      },
      {
        "id": "permanent_magnet",
        "role": "Magnetic field for the coil"
      },
      {
        "id": "feedback_electronics",
        "role": "Hold the mass still"
      },
      {
        "id": "accelerometer",
        "role": "Measures strong shaking"
      },
      {
        "id": "gps",
        "role": "Exact time"
      },
      {
        "id": "data_acquisition_system",
        "role": "The digitizer"
      },
      {
        "id": "sd_card_slot",
        "role": "Stores the data"
      },
      {
        "id": "microcontroller",
        "role": "Station computer"
      },
      {
        "id": "wifi",
        "role": "Network link"
      },
      {
        "id": "antenna",
        "role": "Radio link"
      },
      {
        "id": "solar_panels",
        "role": "Make power"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "touchscreen",
        "role": "Shows the seismogram"
      }
    ],
    "connections": [
      [
        "concrete",
        "leveling_feet",
        "mount"
      ],
      [
        "leveling_feet",
        "sensor_case",
        "mount"
      ],
      [
        "heat_insulation",
        "sensor_case",
        "mount"
      ],
      [
        "sensor_case",
        "seismometer",
        "mount"
      ],
      [
        "seismometer",
        "suspension_spring",
        "mount"
      ],
      [
        "suspension_spring",
        "seismic_mass",
        "mount"
      ],
      [
        "seismic_mass",
        "pickup_coil",
        "mount"
      ],
      [
        "seismometer",
        "permanent_magnet",
        "mount"
      ],
      [
        "permanent_magnet",
        "pickup_coil",
        "motion"
      ],
      [
        "pickup_coil",
        "feedback_electronics",
        "data"
      ],
      [
        "feedback_electronics",
        "seismic_mass",
        "motion"
      ],
      [
        "feedback_electronics",
        "data_acquisition_system",
        "data"
      ],
      [
        "concrete",
        "accelerometer",
        "mount"
      ],
      [
        "accelerometer",
        "data_acquisition_system",
        "data"
      ],
      [
        "gps",
        "data_acquisition_system",
        "data"
      ],
      [
        "data_acquisition_system",
        "sd_card_slot",
        "data"
      ],
      [
        "data_acquisition_system",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ],
      [
        "wifi",
        "antenna",
        "data"
      ],
      [
        "solar_panels",
        "battery",
        "power"
      ],
      [
        "battery",
        "data_acquisition_system",
        "power"
      ],
      [
        "battery",
        "feedback_electronics",
        "power"
      ],
      [
        "microcontroller",
        "touchscreen",
        "data"
      ]
    ],
    "references": [
      {
        "title": "How we record earthquakes (Earthquakes Canada)",
        "url": "https://earthquakescanada.nrcan.gc.ca/info-gen/smeters-smetres/seismograph-en.php"
      },
      {
        "title": "Seismographs: keeping track of earthquakes (USGS)",
        "url": "https://www.usgs.gov/programs/earthquake-hazards/seismographs-keeping-track-earthquakes"
      },
      {
        "title": "Seismometer (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Seismometer"
      }
    ]
  },
  {
    "domain": "entertainment",
    "id": "digital_camera",
    "name": "Digital Camera",
    "icon": "📷",
    "story": "Takes photos and videos without film.",
    "parts": [
      {
        "id": "camera_body",
        "role": "The camera body"
      },
      {
        "id": "lens",
        "role": "Lens elements"
      },
      {
        "id": "focus_motor",
        "role": "Moves the focus lenses"
      },
      {
        "id": "iris_diaphragm",
        "role": "The aperture"
      },
      {
        "id": "stabilizer_unit",
        "role": "Cancels shake"
      },
      {
        "id": "gyroscope",
        "role": "Senses shake"
      },
      {
        "id": "focal_plane_shutter",
        "role": "Times the exposure"
      },
      {
        "id": "image_sensor",
        "role": "Captures the light"
      },
      {
        "id": "image_processor",
        "role": "Makes the photo"
      },
      {
        "id": "microcontroller",
        "role": "Camera control"
      },
      {
        "id": "firmware_standard",
        "role": "Camera software"
      },
      {
        "id": "sd_card_slot",
        "role": "Memory card"
      },
      {
        "id": "battery",
        "role": "Powers the camera"
      },
      {
        "id": "power_management",
        "role": "Shares out power"
      },
      {
        "id": "touchscreen",
        "role": "Rear screen"
      },
      {
        "id": "electronic_viewfinder",
        "role": "Eye-level screen"
      },
      {
        "id": "push_button",
        "role": "Shutter button"
      },
      {
        "id": "mode_dial",
        "role": "Chooses the mode"
      },
      {
        "id": "flash_unit",
        "role": "Adds light"
      },
      {
        "id": "ambient_light_sensor",
        "role": "Measures brightness"
      },
      {
        "id": "autofocus_sensor",
        "role": "Checks focus"
      },
      {
        "id": "microphone",
        "role": "Records sound for video"
      },
      {
        "id": "wifi",
        "role": "Sends photos"
      },
      {
        "id": "usb_port",
        "role": "Charges and transfers"
      }
    ],
    "connections": [
      [
        "camera_body",
        "lens",
        "mount"
      ],
      [
        "camera_body",
        "image_sensor",
        "mount"
      ],
      [
        "camera_body",
        "battery",
        "mount"
      ],
      [
        "camera_body",
        "flash_unit",
        "mount"
      ],
      [
        "focus_motor",
        "lens",
        "motion"
      ],
      [
        "lens",
        "iris_diaphragm",
        "mount"
      ],
      [
        "lens",
        "stabilizer_unit",
        "mount"
      ],
      [
        "gyroscope",
        "stabilizer_unit",
        "data"
      ],
      [
        "lens",
        "focal_plane_shutter",
        "flow"
      ],
      [
        "focal_plane_shutter",
        "image_sensor",
        "flow"
      ],
      [
        "image_sensor",
        "image_processor",
        "data"
      ],
      [
        "image_processor",
        "microcontroller",
        "data"
      ],
      [
        "firmware_standard",
        "microcontroller",
        "command"
      ],
      [
        "image_processor",
        "sd_card_slot",
        "data"
      ],
      [
        "image_processor",
        "touchscreen",
        "data"
      ],
      [
        "image_processor",
        "electronic_viewfinder",
        "data"
      ],
      [
        "microphone",
        "image_processor",
        "data"
      ],
      [
        "microcontroller",
        "focus_motor",
        "data"
      ],
      [
        "microcontroller",
        "iris_diaphragm",
        "data"
      ],
      [
        "microcontroller",
        "focal_plane_shutter",
        "data"
      ],
      [
        "microcontroller",
        "flash_unit",
        "data"
      ],
      [
        "autofocus_sensor",
        "microcontroller",
        "data"
      ],
      [
        "ambient_light_sensor",
        "microcontroller",
        "data"
      ],
      [
        "push_button",
        "microcontroller",
        "data"
      ],
      [
        "mode_dial",
        "microcontroller",
        "data"
      ],
      [
        "microcontroller",
        "wifi",
        "data"
      ],
      [
        "battery",
        "power_management",
        "power"
      ],
      [
        "usb_port",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "microcontroller",
        "power"
      ],
      [
        "power_management",
        "image_processor",
        "power"
      ]
    ],
    "references": [
      {
        "title": "Digital camera (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Digital_camera"
      },
      {
        "title": "Digital camera with lens, aperture, shutter and image sensor (US patent 7,265,786)",
        "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7265786"
      },
      {
        "title": "Parts of a camera (Adorama)",
        "url": "https://adorama.com/alc/parts-of-a-camera"
      }
    ]
  },
  {
    "domain": "entertainment",
    "id": "gramophone",
    "name": "Gramophone",
    "icon": "📯",
    "story": "Plays records with a horn and no electricity.",
    "parts": [
      {
        "id": "gramophone_cabinet",
        "role": "The wooden cabinet"
      },
      {
        "id": "motor_board",
        "role": "Holds turntable and arm"
      },
      {
        "id": "winding_crank",
        "role": "Winds the spring"
      },
      {
        "id": "winding_ratchet",
        "role": "Stops the spring slipping back"
      },
      {
        "id": "mainspring",
        "role": "Stores the energy"
      },
      {
        "id": "gear_train",
        "role": "Passes on the power"
      },
      {
        "id": "centrifugal_governor",
        "role": "Keeps the speed steady"
      },
      {
        "id": "speed_control",
        "role": "Adjusts the speed"
      },
      {
        "id": "turntable_brake",
        "role": "Stops the turntable"
      },
      {
        "id": "turntable_spindle",
        "role": "Turns the turntable"
      },
      {
        "id": "turntable",
        "role": "Spins the record"
      },
      {
        "id": "turntable_felt",
        "role": "Protects the record"
      },
      {
        "id": "record_disc",
        "role": "Stores the sound"
      },
      {
        "id": "tonearm_base",
        "role": "Lets the arm swing"
      },
      {
        "id": "tonearm",
        "role": "Carries soundbox and sound"
      },
      {
        "id": "soundbox",
        "role": "Turns wiggles into sound"
      },
      {
        "id": "diaphragm_gasket",
        "role": "Hold the diaphragm"
      },
      {
        "id": "mica_diaphragm",
        "role": "Vibrates to make sound"
      },
      {
        "id": "stylus_bar",
        "role": "Links needle and diaphragm"
      },
      {
        "id": "steel_needle",
        "role": "Follows the groove"
      },
      {
        "id": "speaker_horn",
        "role": "Makes the sound louder"
      }
    ],
    "connections": [
      [
        "gramophone_cabinet",
        "motor_board",
        "mount"
      ],
      [
        "gramophone_cabinet",
        "winding_crank",
        "mount"
      ],
      [
        "gramophone_cabinet",
        "speaker_horn",
        "mount"
      ],
      [
        "winding_crank",
        "winding_ratchet",
        "motion"
      ],
      [
        "winding_ratchet",
        "mainspring",
        "motion"
      ],
      [
        "motor_board",
        "mainspring",
        "mount"
      ],
      [
        "mainspring",
        "gear_train",
        "motion"
      ],
      [
        "gear_train",
        "centrifugal_governor",
        "motion"
      ],
      [
        "speed_control",
        "centrifugal_governor",
        "motion"
      ],
      [
        "motor_board",
        "speed_control",
        "mount"
      ],
      [
        "gear_train",
        "turntable_spindle",
        "motion"
      ],
      [
        "turntable_spindle",
        "turntable",
        "mount"
      ],
      [
        "turntable",
        "turntable_felt",
        "mount"
      ],
      [
        "turntable_felt",
        "record_disc",
        "mount"
      ],
      [
        "motor_board",
        "turntable_brake",
        "mount"
      ],
      [
        "turntable_brake",
        "turntable",
        "motion"
      ],
      [
        "motor_board",
        "tonearm_base",
        "mount"
      ],
      [
        "tonearm_base",
        "tonearm",
        "mount"
      ],
      [
        "tonearm",
        "soundbox",
        "mount"
      ],
      [
        "soundbox",
        "diaphragm_gasket",
        "mount"
      ],
      [
        "diaphragm_gasket",
        "mica_diaphragm",
        "mount"
      ],
      [
        "soundbox",
        "stylus_bar",
        "mount"
      ],
      [
        "stylus_bar",
        "mica_diaphragm",
        "motion"
      ],
      [
        "stylus_bar",
        "steel_needle",
        "mount"
      ],
      [
        "record_disc",
        "steel_needle",
        "motion"
      ],
      [
        "mica_diaphragm",
        "tonearm",
        "flow"
      ],
      [
        "tonearm",
        "speaker_horn",
        "flow"
      ]
    ],
    "references": [
      {
        "title": "The spring motor (City of London Phonograph and Gramophone Society)",
        "url": "https://clpgs.org.uk/the-spring-motor.html"
      },
      {
        "title": "Victor sound boxes / reproducers (Tim Gracyk)",
        "url": "https://gracyk.com/reproducer.shtml"
      },
      {
        "title": "Victrola repair guide (victor-victrola.com)",
        "url": "https://victor-victrola.com/repair.htm"
      }
    ]
  },
  {
    "domain": "entertainment",
    "id": "headphones",
    "name": "Headphones",
    "icon": "🎧",
    "story": "Play sound close to your ears.",
    "parts": [
      {
        "id": "headband",
        "role": "Holds the cups on"
      },
      {
        "id": "ear_cup_yoke",
        "role": "Lets the cups swivel"
      },
      {
        "id": "ear_cup",
        "role": "Holds the driver"
      },
      {
        "id": "ear_cushion",
        "role": "Soft seal around the ear"
      },
      {
        "id": "speaker",
        "role": "The driver"
      },
      {
        "id": "permanent_magnet",
        "role": "Driver magnet"
      },
      {
        "id": "voice_coil",
        "role": "Moves the diaphragm"
      },
      {
        "id": "speaker_diaphragm",
        "role": "Makes the sound"
      },
      {
        "id": "microphone",
        "role": "Outside noise microphone"
      },
      {
        "id": "feedback_microphone",
        "role": "Inside noise microphone"
      },
      {
        "id": "directional_microphone",
        "role": "Voice microphone for calls"
      },
      {
        "id": "anc_processor",
        "role": "Cancels noise"
      },
      {
        "id": "antenna",
        "role": "Bluetooth antenna"
      },
      {
        "id": "bluetooth",
        "role": "Wireless link"
      },
      {
        "id": "audio_chip",
        "role": "Decodes the music"
      },
      {
        "id": "firmware_standard",
        "role": "Headphone software"
      },
      {
        "id": "dac",
        "role": "Digital to analogue"
      },
      {
        "id": "amplifier",
        "role": "Drives the speaker"
      },
      {
        "id": "pcb",
        "role": "The circuit board"
      },
      {
        "id": "wiringharness",
        "role": "Wires to the other cup"
      },
      {
        "id": "battery",
        "role": "Stores power"
      },
      {
        "id": "power_management",
        "role": "Charges the battery"
      },
      {
        "id": "usb_port",
        "role": "Charging port"
      },
      {
        "id": "push_button",
        "role": "Power and controls"
      },
      {
        "id": "proximity_sensor",
        "role": "Pauses when removed"
      },
      {
        "id": "audio_jack",
        "role": "Cable socket"
      }
    ],
    "connections": [
      [
        "headband",
        "ear_cup_yoke",
        "mount"
      ],
      [
        "ear_cup_yoke",
        "ear_cup",
        "mount"
      ],
      [
        "ear_cup",
        "ear_cushion",
        "mount"
      ],
      [
        "ear_cup",
        "speaker",
        "mount"
      ],
      [
        "ear_cup",
        "pcb",
        "mount"
      ],
      [
        "ear_cup",
        "microphone",
        "mount"
      ],
      [
        "speaker",
        "permanent_magnet",
        "mount"
      ],
      [
        "speaker",
        "voice_coil",
        "mount"
      ],
      [
        "permanent_magnet",
        "voice_coil",
        "motion"
      ],
      [
        "voice_coil",
        "speaker_diaphragm",
        "motion"
      ],
      [
        "speaker",
        "feedback_microphone",
        "mount"
      ],
      [
        "headband",
        "wiringharness",
        "mount"
      ],
      [
        "pcb",
        "wiringharness",
        "data"
      ],
      [
        "wiringharness",
        "speaker",
        "data"
      ],
      [
        "microphone",
        "anc_processor",
        "data"
      ],
      [
        "feedback_microphone",
        "anc_processor",
        "data"
      ],
      [
        "antenna",
        "bluetooth",
        "data"
      ],
      [
        "bluetooth",
        "audio_chip",
        "data"
      ],
      [
        "firmware_standard",
        "audio_chip",
        "command"
      ],
      [
        "pcb",
        "audio_chip",
        "mount"
      ],
      [
        "audio_chip",
        "anc_processor",
        "data"
      ],
      [
        "anc_processor",
        "dac",
        "data"
      ],
      [
        "dac",
        "amplifier",
        "data"
      ],
      [
        "amplifier",
        "speaker",
        "power"
      ],
      [
        "directional_microphone",
        "audio_chip",
        "data"
      ],
      [
        "audio_jack",
        "amplifier",
        "data"
      ],
      [
        "push_button",
        "audio_chip",
        "data"
      ],
      [
        "proximity_sensor",
        "audio_chip",
        "data"
      ],
      [
        "usb_port",
        "power_management",
        "power"
      ],
      [
        "power_management",
        "battery",
        "power"
      ],
      [
        "battery",
        "pcb",
        "power"
      ]
    ],
    "references": [
      {
        "title": "What are the components of headphones? (Focal)",
        "url": "https://www.focal.com/assistance/what-are-the-components-of-headphones"
      },
      {
        "title": "WH-1000XM4 specifications (Sony)",
        "url": "https://www.sony.co.in/electronics/support/wireless-headphones-bluetooth-headphones/wh-1000xm4/specifications"
      },
      {
        "title": "Bluetooth ANC headphone teardown (Igor's Lab)",
        "url": "https://www.igorslab.de/en/edifier-wh950nb-rev-2-review-revised-evergreen-as-a-long-term-performer-among-bluetooth-headphones/3/"
      }
    ]
  }
];

export function getDevicesByDomain(domainId) {
  return DEVICES.filter(d => d.domain === domainId);
}
