// Physical layouts for the assembled device pictures (generated from a layout list).
// Each layout: h = picture height (width is always 100),
// zones = [id, label, shape, x, y, w, h] (shape: rect, round, ellipse, arc, wheel, none),
// parts = which zone each part sits in.
export const LAYOUTS = {
 "headphones": {
  "h": 78,
  "zones": [
   [
    "band",
    "Headband",
    "arc",
    14.0,
    1.0,
    72.0,
    22.0
   ],
   [
    "left",
    "Left ear cup: the driver",
    "round",
    2.0,
    26.0,
    40.0,
    50.0
   ],
   [
    "right",
    "Right ear cup: the electronics",
    "round",
    46.0,
    26.0,
    52.0,
    50.0
   ]
  ],
  "parts": {
   "headband": "band",
   "wiringharness": "band",
   "ear_cup_yoke": "band",
   "ear_cup": "left",
   "ear_cushion": "left",
   "speaker": "left",
   "permanent_magnet": "left",
   "voice_coil": "left",
   "speaker_diaphragm": "left",
   "feedback_microphone": "left",
   "microphone": "left",
   "pcb": "right",
   "audio_chip": "right",
   "firmware_standard": "right",
   "bluetooth": "right",
   "antenna": "right",
   "anc_processor": "right",
   "dac": "right",
   "amplifier": "right",
   "battery": "right",
   "power_management": "right",
   "usb_port": "right",
   "push_button": "right",
   "proximity_sensor": "right",
   "audio_jack": "right",
   "directional_microphone": "right"
  }
 },
 "mri_scanner": {
  "h": 80,
  "zones": [
   [
    "magnet",
    "Magnet (the big ring)",
    "round",
    2.0,
    2.0,
    56.0,
    46.0
   ],
   [
    "table",
    "Patient table",
    "rect",
    2.0,
    50.0,
    56.0,
    12.0
   ],
   [
    "room",
    "Scan room",
    "rect",
    2.0,
    64.0,
    56.0,
    14.0
   ],
   [
    "equip",
    "Equipment room",
    "rect",
    61.0,
    2.0,
    37.0,
    44.0
   ],
   [
    "console",
    "Control room console",
    "rect",
    61.0,
    48.0,
    37.0,
    30.0
   ]
  ],
  "parts": {
   "mri_magnet": "magnet",
   "cryostat": "magnet",
   "shim_coils": "magnet",
   "gradient_coil": "magnet",
   "mri_rf_coil": "magnet",
   "quench_vent": "magnet",
   "cryocooler": "magnet",
   "patient_table": "table",
   "receive_coil": "table",
   "rf_shielded_room": "room",
   "microphone": "room",
   "speaker": "room",
   "push_button": "room",
   "gradient_amplifier": "equip",
   "rf_power_amplifier": "equip",
   "data_acquisition_system": "equip",
   "power_supply_unit": "equip",
   "cooling_systems": "equip",
   "microcontroller": "console",
   "cpu": "console",
   "gpu": "console",
   "ssd": "console",
   "oled": "console",
   "keyboard": "console",
   "ethernet_port": "console"
  }
 },
 "xray_machine": {
  "h": 75,
  "zones": [
   [
    "tube",
    "X-ray tube head",
    "round",
    2.0,
    2.0,
    46.0,
    30.0
   ],
   [
    "column",
    "Tube stand and generator",
    "rect",
    2.0,
    34.0,
    46.0,
    12.0
   ],
   [
    "patient",
    "Patient table and detector",
    "rect",
    2.0,
    48.0,
    46.0,
    25.0
   ],
   [
    "console",
    "Control console",
    "rect",
    52.0,
    2.0,
    46.0,
    71.0
   ]
  ],
  "parts": {
   "xray_tube": "tube",
   "rotating_anode": "tube",
   "tube_housing": "tube",
   "fan_blades": "tube",
   "beam_filter": "tube",
   "collimator": "tube",
   "led": "tube",
   "dose_meter": "tube",
   "tube_column": "column",
   "high_voltage_generator": "column",
   "copper_wire": "column",
   "patient_table": "patient",
   "detector_panel": "patient",
   "anti_scatter_grid": "patient",
   "lead_shielding": "patient",
   "push_button": "console",
   "microcontroller": "console",
   "cpu": "console",
   "oled": "console",
   "keyboard": "console",
   "ssd": "console",
   "ethernet_port": "console"
  }
 },
 "ecg_machine": {
  "h": 70,
  "zones": [
   [
    "patient",
    "On the patient",
    "round",
    2.0,
    2.0,
    30.0,
    66.0
   ],
   [
    "front",
    "Input front end",
    "rect",
    35.0,
    2.0,
    30.0,
    44.0
   ],
   [
    "power",
    "Power",
    "rect",
    35.0,
    48.0,
    30.0,
    20.0
   ],
   [
    "main",
    "Main unit",
    "rect",
    68.0,
    2.0,
    30.0,
    66.0
   ]
  ],
  "parts": {
   "ecg_electrodes": "patient",
   "lead_wires": "patient",
   "right_leg_drive": "patient",
   "defib_protection": "front",
   "lead_selector": "front",
   "biopotential_amplifier": "front",
   "signal_filter": "front",
   "isolation_barrier": "front",
   "adc": "front",
   "battery": "power",
   "power_management": "power",
   "power_jack": "power",
   "microcontroller": "main",
   "ssd": "main",
   "oled": "main",
   "touchscreen": "main",
   "thermal_printer": "main",
   "speaker": "main",
   "push_button": "main",
   "wifi": "main"
  }
 },
 "ultrasound_scanner": {
  "h": 72,
  "zones": [
   [
    "probe",
    "Probe",
    "round",
    2.0,
    2.0,
    28.0,
    40.0
   ],
   [
    "cable",
    "Probe cable",
    "rect",
    2.0,
    44.0,
    28.0,
    10.0
   ],
   [
    "front",
    "Beamforming board",
    "rect",
    33.0,
    2.0,
    30.0,
    52.0
   ],
   [
    "comp",
    "Computer and screen",
    "rect",
    66.0,
    2.0,
    32.0,
    52.0
   ],
   [
    "base",
    "Cart base",
    "rect",
    2.0,
    56.0,
    96.0,
    14.0
   ]
  ],
  "parts": {
   "ultrasound_gel": "probe",
   "acoustic_lens": "probe",
   "matching_layer": "probe",
   "ultrasound_transducer": "probe",
   "wiringharness": "cable",
   "transmit_pulser": "front",
   "tx_rx_switch": "front",
   "lna": "front",
   "adc": "front",
   "beamformer": "front",
   "cpu": "comp",
   "gpu": "comp",
   "ssd": "comp",
   "oled": "comp",
   "touchscreen": "comp",
   "keyboard": "comp",
   "trackpad": "comp",
   "thermal_printer": "base",
   "ethernet_port": "base",
   "battery": "base",
   "power_management": "base",
   "power_supply_unit": "base"
  }
 },
 "insulin_pump": {
  "h": 70,
  "zones": [
   [
    "pump",
    "Pump body",
    "round",
    2.0,
    2.0,
    62.0,
    50.0
   ],
   [
    "radio",
    "Wireless",
    "rect",
    66.0,
    2.0,
    32.0,
    50.0
   ],
   [
    "body",
    "On the body",
    "round",
    2.0,
    54.0,
    96.0,
    14.0
   ]
  ],
  "parts": {
   "insulin_reservoir": "pump",
   "lead_screw": "pump",
   "electric_motor": "pump",
   "gearbox": "pump",
   "pressure_sensor": "pump",
   "microcontroller": "pump",
   "firmware_basic": "pump",
   "oled": "pump",
   "push_button": "pump",
   "vibration_motor": "pump",
   "speaker": "pump",
   "battery": "pump",
   "power_management": "pump",
   "waterproofing": "pump",
   "bluetooth": "radio",
   "antenna": "radio",
   "infusion_tubing": "body",
   "infusion_cannula": "body",
   "adhesives": "body",
   "glucose_sensor": "body"
  }
 },
 "hearing_aid": {
  "h": 70,
  "zones": [
   [
    "shell",
    "Behind-the-ear shell",
    "round",
    2.0,
    2.0,
    64.0,
    66.0
   ],
   [
    "ear",
    "In the ear",
    "round",
    69.0,
    2.0,
    29.0,
    66.0
   ]
  ],
  "parts": {
   "hearing_aid_shell": "shell",
   "microphone": "shell",
   "directional_microphone": "shell",
   "telecoil": "shell",
   "adc": "shell",
   "digital_signal_processor": "shell",
   "firmware_basic": "shell",
   "dac": "shell",
   "amplifier": "shell",
   "push_button": "shell",
   "accelerometer": "shell",
   "battery": "shell",
   "wireless_charging_coil": "shell",
   "power_management": "shell",
   "waterproofing": "shell",
   "bluetooth": "shell",
   "antenna": "shell",
   "speaker": "ear",
   "wax_guard": "ear",
   "ear_dome": "ear"
  }
 },
 "satellite": {
  "h": 80,
  "zones": [
   [
    "solar",
    "Solar wing",
    "rect",
    2.0,
    25.0,
    20.0,
    30.0
   ],
   [
    "bus",
    "Satellite body (bus)",
    "rect",
    24.0,
    2.0,
    52.0,
    76.0
   ],
   [
    "comms",
    "Antennas",
    "round",
    78.0,
    2.0,
    20.0,
    76.0
   ]
  ],
  "parts": {
   "solar_panels": "solar",
   "solar_array_drive": "solar",
   "satellite_bus": "bus",
   "battery": "bus",
   "power_management": "bus",
   "cpu": "bus",
   "star_tracker": "bus",
   "sun_sensor": "bus",
   "gyroscope": "bus",
   "reaction_wheel": "bus",
   "magnetorquer": "bus",
   "attitude_thrusters": "bus",
   "propellant_tank": "bus",
   "telemetry_radio": "bus",
   "transponder": "bus",
   "ssd": "bus",
   "heat_pipe": "bus",
   "space_radiator": "bus",
   "mli_blanket": "bus",
   "wiringharness": "bus",
   "antenna": "comms",
   "parabolic_dish": "comms"
  }
 },
 "rocket": {
  "h": 100,
  "zones": [
   [
    "nose",
    "Nose cone and payload",
    "round",
    25.0,
    1.0,
    50.0,
    22.0
   ],
   [
    "avionics",
    "Avionics bay",
    "rect",
    20.0,
    24.0,
    60.0,
    24.0
   ],
   [
    "tanks",
    "Propellant tanks",
    "rect",
    25.0,
    49.0,
    50.0,
    24.0
   ],
   [
    "engine",
    "Engine section",
    "rect",
    15.0,
    74.0,
    70.0,
    24.0
   ]
  ],
  "parts": {
   "nose_cone": "nose",
   "payload_bay": "nose",
   "payload_adapter": "nose",
   "separation_system": "nose",
   "cpu": "avionics",
   "gyroscope": "avionics",
   "accelerometer": "avionics",
   "gps": "avionics",
   "telemetry_radio": "avionics",
   "antenna": "avionics",
   "battery": "avionics",
   "wiringharness": "avionics",
   "airframe_tube": "tanks",
   "interstage": "tanks",
   "fuel_tank": "tanks",
   "oxidizer_tank": "tanks",
   "pressurant_tank": "tanks",
   "turbopump": "engine",
   "rocket_engines": "engine",
   "igniter": "engine",
   "rocket_nozzle": "engine",
   "gimbal": "engine",
   "thrust_vector_actuator": "engine",
   "fins": "engine"
  }
 },
 "space_rover": {
  "h": 80,
  "zones": [
   [
    "mast",
    "Remote sensing mast",
    "rect",
    2.0,
    2.0,
    26.0,
    40.0
   ],
   [
    "body",
    "Rover body",
    "round",
    30.0,
    2.0,
    50.0,
    46.0
   ],
   [
    "comms",
    "Antennas",
    "rect",
    82.0,
    2.0,
    16.0,
    46.0
   ],
   [
    "arm",
    "Robotic arm",
    "rect",
    2.0,
    44.0,
    26.0,
    34.0
   ],
   [
    "wheels",
    "Wheels and suspension",
    "rect",
    30.0,
    50.0,
    68.0,
    28.0
   ]
  ],
  "parts": {
   "remote_sensing_mast": "mast",
   "camera": "mast",
   "laser_spectrometer": "mast",
   "microphone": "mast",
   "rover_body": "body",
   "nuclear_battery": "body",
   "battery": "body",
   "power_management": "body",
   "cpu": "body",
   "cooling_systems": "body",
   "temperature_sensor": "body",
   "accelerometer": "body",
   "autonomous_navigation": "body",
   "telemetry_radio": "body",
   "antenna": "comms",
   "parabolic_dish": "comms",
   "robotic_arm": "arm",
   "rock_drill": "arm",
   "sample_cache": "arm",
   "rocker_bogie": "wheels",
   "wheels": "wheels",
   "electric_motor": "wheels",
   "steering": "wheels"
  }
 },
 "space_telescope": {
  "h": 88,
  "zones": [
   [
    "door",
    "Aperture door and baffle",
    "rect",
    20.0,
    1.0,
    60.0,
    12.0
   ],
   [
    "tube",
    "Optical tube",
    "rect",
    20.0,
    15.0,
    60.0,
    32.0
   ],
   [
    "inst",
    "Science instruments",
    "rect",
    20.0,
    48.0,
    60.0,
    14.0
   ],
   [
    "bus",
    "Spacecraft bus",
    "rect",
    2.0,
    64.0,
    74.0,
    22.0
   ],
   [
    "solar",
    "Solar array and antenna",
    "rect",
    78.0,
    64.0,
    20.0,
    22.0
   ]
  ],
  "parts": {
   "aperture_door": "door",
   "light_baffle": "door",
   "aluminum": "tube",
   "metering_truss": "tube",
   "optical_mirror": "tube",
   "secondary_mirror": "tube",
   "camera": "inst",
   "spectrograph": "inst",
   "fine_guidance_sensor": "inst",
   "gyroscope": "bus",
   "star_tracker": "bus",
   "reaction_wheel": "bus",
   "magnetorquer": "bus",
   "cpu": "bus",
   "ssd": "bus",
   "telemetry_radio": "bus",
   "battery": "bus",
   "power_management": "bus",
   "mli_blanket": "bus",
   "solar_panels": "solar",
   "antenna": "solar"
  }
 },
 "space_station": {
  "h": 80,
  "zones": [
   [
    "truss",
    "Main truss",
    "rect",
    2.0,
    2.0,
    96.0,
    14.0
   ],
   [
    "solar",
    "Solar arrays",
    "rect",
    2.0,
    18.0,
    20.0,
    40.0
   ],
   [
    "mod",
    "Pressurised modules",
    "round",
    24.0,
    18.0,
    52.0,
    40.0
   ],
   [
    "ext",
    "Outside equipment",
    "rect",
    78.0,
    18.0,
    20.0,
    40.0
   ],
   [
    "dock",
    "Docking and shielding",
    "rect",
    24.0,
    60.0,
    52.0,
    18.0
   ]
  ],
  "parts": {
   "integrated_truss": "truss",
   "solar_array_drive": "truss",
   "space_radiator": "truss",
   "robotic_arm": "truss",
   "camera": "truss",
   "solar_panels": "solar",
   "battery": "solar",
   "power_management": "solar",
   "pressurized_module": "mod",
   "crew_quarters": "mod",
   "life_support": "mod",
   "water_recovery_system": "mod",
   "co2_scrubber": "mod",
   "cooling_systems": "mod",
   "cpu": "mod",
   "control_moment_gyroscope": "mod",
   "attitude_thrusters": "ext",
   "propellant_tank": "ext",
   "telemetry_radio": "ext",
   "parabolic_dish": "ext",
   "docking_port": "dock",
   "airlock": "dock",
   "debris_shield": "dock",
   "mli_blanket": "dock"
  }
 },
 "weather_satellite": {
  "h": 80,
  "zones": [
   [
    "solar",
    "Solar wing",
    "rect",
    2.0,
    20.0,
    18.0,
    30.0
   ],
   [
    "bus",
    "Satellite body",
    "rect",
    22.0,
    2.0,
    52.0,
    52.0
   ],
   [
    "comms",
    "Antennas",
    "rect",
    76.0,
    2.0,
    22.0,
    52.0
   ],
   [
    "inst",
    "Earth-pointing instruments",
    "rect",
    2.0,
    56.0,
    48.0,
    22.0
   ],
   [
    "space",
    "Sun and space sensors",
    "rect",
    52.0,
    56.0,
    46.0,
    22.0
   ]
  ],
  "parts": {
   "solar_panels": "solar",
   "solar_array_drive": "solar",
   "satellite_bus": "bus",
   "battery": "bus",
   "power_management": "bus",
   "cpu": "bus",
   "star_tracker": "bus",
   "gyroscope": "bus",
   "reaction_wheel": "bus",
   "attitude_thrusters": "bus",
   "propellant_tank": "bus",
   "telemetry_radio": "bus",
   "mli_blanket": "bus",
   "antenna": "comms",
   "parabolic_dish": "comms",
   "stable_pointing_platform": "inst",
   "weather_imager": "inst",
   "cryocooler": "inst",
   "lightning_mapper": "inst",
   "solar_imager": "space",
   "magnetometer_boom": "space",
   "magnetometer": "space",
   "particle_sensor": "space"
  }
 },
 "solar_home": {
  "h": 80,
  "zones": [
   [
    "roof",
    "Roof",
    "round",
    2.0,
    2.0,
    60.0,
    26.0
   ],
   [
    "wire",
    "DC wiring",
    "rect",
    2.0,
    30.0,
    60.0,
    22.0
   ],
   [
    "garage",
    "Power room",
    "rect",
    2.0,
    54.0,
    60.0,
    24.0
   ],
   [
    "house",
    "House supply",
    "rect",
    65.0,
    2.0,
    33.0,
    76.0
   ]
  ],
  "parts": {
   "solar_panels": "roof",
   "glass_panel": "roof",
   "solar_racking": "roof",
   "power_optimizer": "roof",
   "copper_wire": "wire",
   "combiner_box": "wire",
   "surge_protector": "wire",
   "rapid_shutdown_switch": "wire",
   "dc_disconnect": "wire",
   "charge_controller": "garage",
   "battery": "garage",
   "bms": "garage",
   "inverter": "garage",
   "ac_disconnect": "house",
   "circuit_breaker": "house",
   "breaker_panel": "house",
   "smart_meter": "house",
   "microcontroller": "house",
   "wifi": "house",
   "ground_rod": "house"
  }
 },
 "wind_turbine_plant": {
  "h": 90,
  "zones": [
   [
    "rotor",
    "Rotor",
    "round",
    2.0,
    2.0,
    34.0,
    40.0
   ],
   [
    "nacelle",
    "Nacelle",
    "round",
    38.0,
    2.0,
    60.0,
    40.0
   ],
   [
    "base",
    "Tower base and grid",
    "rect",
    2.0,
    44.0,
    34.0,
    44.0
   ],
   [
    "tower",
    "Tower",
    "rect",
    38.0,
    44.0,
    60.0,
    44.0
   ]
  ],
  "parts": {
   "turbine_blades": "rotor",
   "rotor_hub": "rotor",
   "pitch_system": "rotor",
   "nacelle": "nacelle",
   "main_shaft": "nacelle",
   "gearbox": "nacelle",
   "brakes": "nacelle",
   "electric_generator": "nacelle",
   "yaw_drive": "nacelle",
   "anemometer": "nacelle",
   "wind_vane": "nacelle",
   "cooling_systems": "nacelle",
   "lightning_protection": "nacelle",
   "microcontroller": "nacelle",
   "concrete": "base",
   "power_converter": "base",
   "transformer": "base",
   "circuit_breaker": "base",
   "steel": "tower",
   "optical_fiber": "tower",
   "copper_wire": "tower"
  }
 },
 "hydro_dam": {
  "h": 80,
  "zones": [
   [
    "res",
    "Reservoir and dam",
    "rect",
    2.0,
    2.0,
    40.0,
    76.0
   ],
   [
    "pen",
    "Penstock",
    "rect",
    44.0,
    2.0,
    20.0,
    40.0
   ],
   [
    "out",
    "Outflow",
    "rect",
    66.0,
    2.0,
    32.0,
    18.0
   ],
   [
    "grid",
    "Control and grid",
    "rect",
    66.0,
    22.0,
    32.0,
    20.0
   ],
   [
    "turb",
    "Turbine and generator",
    "round",
    44.0,
    44.0,
    54.0,
    34.0
   ]
  ],
  "parts": {
   "reservoir": "res",
   "concrete": "res",
   "spillway": "res",
   "trash_rack": "res",
   "intake_gate": "res",
   "penstock": "pen",
   "main_inlet_valve": "pen",
   "pressure_sensor": "pen",
   "draft_tube": "out",
   "tailrace": "out",
   "transformer": "grid",
   "circuit_breaker": "grid",
   "copper_wire": "grid",
   "microcontroller": "grid",
   "scroll_case": "turb",
   "wicket_gates": "turb",
   "hydro_turbine": "turb",
   "main_shaft": "turb",
   "electric_generator": "turb",
   "exciter": "turb",
   "governor": "turb",
   "cooling_systems": "turb"
  }
 },
 "fuel_cell_car": {
  "h": 90,
  "zones": [
   [
    "front",
    "Front: fuel cell stack",
    "round",
    2.0,
    2.0,
    32.0,
    66.0
   ],
   [
    "cabin",
    "Cabin",
    "rect",
    36.0,
    2.0,
    30.0,
    66.0
   ],
   [
    "rear",
    "Rear: hydrogen tanks",
    "round",
    68.0,
    2.0,
    30.0,
    66.0
   ],
   [
    "drive",
    "Drivetrain and wheels",
    "rect",
    2.0,
    70.0,
    96.0,
    18.0
   ]
  ],
  "parts": {
   "fuel_cells": "front",
   "air_compressor": "front",
   "water_outlet": "front",
   "cooling_systems": "front",
   "radiator": "front",
   "hydrogen_leak_sensor": "front",
   "steering": "cabin",
   "instrument_cluster": "cabin",
   "microcontroller": "cabin",
   "dc_dc_converter": "cabin",
   "traction_inverter": "cabin",
   "hydrogen_filler": "rear",
   "hydrogen_tanks": "rear",
   "pressure_regulator": "rear",
   "battery": "rear",
   "bms": "rear",
   "aux_battery": "rear",
   "chassisframe": "drive",
   "electric_motor": "drive",
   "gearbox": "drive",
   "differential": "drive",
   "wheels": "drive",
   "tyres": "drive",
   "brakes": "drive"
  }
 },
 "ev_charger": {
  "h": 75,
  "zones": [
   [
    "grid",
    "Grid input",
    "rect",
    2.0,
    2.0,
    30.0,
    50.0
   ],
   [
    "power",
    "Power stage",
    "rect",
    34.0,
    2.0,
    32.0,
    50.0
   ],
   [
    "ctrl",
    "Controller and screen",
    "rect",
    68.0,
    2.0,
    30.0,
    50.0
   ],
   [
    "cable",
    "Enclosure and cable to the car",
    "rect",
    2.0,
    54.0,
    96.0,
    19.0
   ]
  ],
  "parts": {
   "copper_wire": "grid",
   "circuit_breaker": "grid",
   "surge_protector": "grid",
   "emi_filter": "grid",
   "contactor": "power",
   "pfc_rectifier": "power",
   "dc_dc_converter": "power",
   "current_sensor": "power",
   "cooling_systems": "power",
   "fan_blades": "power",
   "microcontroller": "ctrl",
   "touchscreen": "ctrl",
   "nfc": "ctrl",
   "cellular_modem": "ctrl",
   "push_button": "ctrl",
   "charging_communication_module": "ctrl",
   "insulation_monitor": "ctrl",
   "smart_meter": "ctrl",
   "charger_enclosure": "cable",
   "charging_cable": "cable",
   "ev_connector": "cable"
  }
 },
 "nuclear_plant": {
  "h": 80,
  "zones": [
   [
    "cont",
    "Containment building",
    "round",
    2.0,
    2.0,
    48.0,
    76.0
   ],
   [
    "turb",
    "Turbine hall",
    "rect",
    52.0,
    2.0,
    46.0,
    36.0
   ],
   [
    "cool",
    "Cooling tower",
    "round",
    52.0,
    40.0,
    22.0,
    38.0
   ],
   [
    "grid",
    "Grid and control",
    "rect",
    76.0,
    40.0,
    22.0,
    38.0
   ]
  ],
  "parts": {
   "containment_building": "cont",
   "reactor_vessel": "cont",
   "reactor_core": "cont",
   "fuel_rods": "cont",
   "ceramics": "cont",
   "control_rods": "cont",
   "control_rod_drive": "cont",
   "pressurizer": "cont",
   "reactor_coolant_pump": "cont",
   "steam_generator": "cont",
   "geiger_tube": "cont",
   "emergency_core_cooling": "cont",
   "steam_turbine": "turb",
   "electric_generator": "turb",
   "condenser": "turb",
   "feedwater_pump": "turb",
   "water_pump": "turb",
   "cooling_tower": "cool",
   "transformer": "grid",
   "circuit_breaker": "grid",
   "microcontroller": "grid",
   "backup_diesel_generator": "grid"
  }
 },
 "bicycle": {
  "h": 70,
  "zones": [
   [
    "frame",
    "Frame and seat",
    "rect",
    2.0,
    2.0,
    56.0,
    30.0
   ],
   [
    "bars",
    "Handlebar and steering",
    "rect",
    60.0,
    2.0,
    38.0,
    30.0
   ],
   [
    "drive",
    "Drivetrain",
    "rect",
    2.0,
    34.0,
    56.0,
    34.0
   ],
   [
    "wheels",
    "Wheels",
    "wheel",
    60.0,
    34.0,
    38.0,
    34.0
   ]
  ],
  "parts": {
   "bike_frame": "frame",
   "seat": "frame",
   "seat_post": "frame",
   "control_cable": "frame",
   "reflector": "frame",
   "handlebar": "bars",
   "brake_lever": "bars",
   "gear_shifter": "bars",
   "bell": "bars",
   "headlights": "bars",
   "headset": "bars",
   "bottom_bracket": "drive",
   "pedals_crank": "drive",
   "chainring": "drive",
   "chain_drive": "drive",
   "cassette": "drive",
   "derailleur": "drive",
   "kickstand": "drive",
   "fork": "wheels",
   "wheel_hub": "wheels",
   "spokes": "wheels",
   "wheels": "wheels",
   "tyres": "wheels",
   "inner_tube": "wheels",
   "brakes": "wheels"
  }
 },
 "electric_scooter": {
  "h": 72,
  "zones": [
   [
    "deck",
    "Deck (battery inside)",
    "rect",
    2.0,
    2.0,
    56.0,
    40.0
   ],
   [
    "stem",
    "Handlebar and stem",
    "rect",
    60.0,
    2.0,
    38.0,
    40.0
   ],
   [
    "rear",
    "Rear wheel (hub motor)",
    "wheel",
    2.0,
    44.0,
    56.0,
    26.0
   ],
   [
    "front",
    "Front wheel",
    "wheel",
    60.0,
    44.0,
    38.0,
    26.0
   ]
  ],
  "parts": {
   "scooter_deck": "deck",
   "battery": "deck",
   "bms": "deck",
   "esc": "deck",
   "power_jack": "deck",
   "wiringharness": "deck",
   "led": "deck",
   "kickstand": "deck",
   "folding_stem": "stem",
   "handlebar": "stem",
   "throttle": "stem",
   "brake_lever": "stem",
   "control_cable": "stem",
   "instrument_cluster": "stem",
   "headlights": "stem",
   "bell": "stem",
   "bluetooth": "stem",
   "electric_motor": "rear",
   "brakes": "rear",
   "fork": "front",
   "shock_absorption": "front",
   "wheels": "front",
   "tyres": "front"
  }
 },
 "family_car": {
  "h": 90,
  "zones": [
   [
    "engine",
    "Engine bay (front)",
    "round",
    2.0,
    2.0,
    34.0,
    86.0
   ],
   [
    "cabin",
    "Cabin",
    "rect",
    38.0,
    2.0,
    32.0,
    60.0
   ],
   [
    "rear",
    "Rear",
    "round",
    72.0,
    2.0,
    26.0,
    60.0
   ],
   [
    "under",
    "Underneath: drivetrain",
    "rect",
    38.0,
    64.0,
    60.0,
    24.0
   ]
  ],
  "parts": {
   "petrol_engine": "engine",
   "fuel_injector": "engine",
   "air_filter": "engine",
   "spark_plug": "engine",
   "engine_control_unit": "engine",
   "radiator": "engine",
   "battery": "engine",
   "electric_generator": "engine",
   "starter_motor": "engine",
   "headlights": "engine",
   "seat": "cabin",
   "seatbelt": "cabin",
   "airbag": "cabin",
   "steering": "cabin",
   "instrument_cluster": "cabin",
   "infotainment_screen": "cabin",
   "air_conditioning": "cabin",
   "windscreen": "cabin",
   "wiringharness": "cabin",
   "fuel_tank": "rear",
   "fuel_pump": "rear",
   "exhaust_system": "rear",
   "catalytic_converter": "rear",
   "chassisframe": "under",
   "gearbox": "under",
   "driveshaft": "under",
   "differential": "under",
   "wheels": "under",
   "tyres": "under",
   "brakes": "under",
   "abs_system": "under",
   "shock_absorption": "under"
  }
 },
 "metro_train": {
  "h": 82,
  "zones": [
   [
    "roof",
    "Roof",
    "rect",
    2.0,
    2.0,
    96.0,
    14.0
   ],
   [
    "cab",
    "Driver's cab",
    "round",
    2.0,
    18.0,
    30.0,
    38.0
   ],
   [
    "saloon",
    "Passenger saloon",
    "rect",
    34.0,
    18.0,
    64.0,
    38.0
   ],
   [
    "under",
    "Underframe and bogies",
    "rect",
    2.0,
    58.0,
    96.0,
    22.0
   ]
  ],
  "parts": {
   "pantograph": "roof",
   "circuit_breaker": "roof",
   "air_conditioning": "roof",
   "telemetry_radio": "roof",
   "cockpit_panel": "cab",
   "microcontroller": "cab",
   "camera": "cab",
   "sliding_door": "saloon",
   "proximity_sensor": "saloon",
   "seat": "saloon",
   "led": "saloon",
   "oled": "saloon",
   "speaker": "saloon",
   "chassisframe": "under",
   "coupler": "under",
   "traction_inverter": "under",
   "electric_motor": "under",
   "gearbox": "under",
   "bogie": "under",
   "wheels": "under",
   "brakes": "under",
   "air_compressor": "under",
   "shock_absorption": "under",
   "battery": "under"
  }
 },
 "cargo_ship": {
  "h": 70,
  "zones": [
   [
    "deck",
    "Deck and cargo",
    "rect",
    2.0,
    2.0,
    68.0,
    30.0
   ],
   [
    "bridge",
    "Bridge",
    "rect",
    72.0,
    2.0,
    26.0,
    30.0
   ],
   [
    "hull",
    "Hull",
    "round",
    2.0,
    34.0,
    40.0,
    34.0
   ],
   [
    "engine",
    "Engine room and stern",
    "rect",
    44.0,
    34.0,
    54.0,
    34.0
   ]
  ],
  "parts": {
   "cargo_hold": "deck",
   "shipping_container": "deck",
   "anchor_windlass": "deck",
   "lifeboat": "deck",
   "navigation_bridge": "bridge",
   "radar": "bridge",
   "gps": "bridge",
   "autonomous_navigation": "bridge",
   "telemetry_radio": "bridge",
   "ship_hull": "hull",
   "bulbous_bow": "hull",
   "ballast_tank": "hull",
   "waterproofing": "hull",
   "water_pump": "hull",
   "marine_diesel_engine": "engine",
   "fuel_tank": "engine",
   "propeller_shaft": "engine",
   "propellers": "engine",
   "rudder": "engine",
   "steering_gear": "engine",
   "bow_thruster": "engine",
   "electric_generator": "engine",
   "cooling_systems": "engine",
   "exhaust_system": "engine"
  }
 },
 "traffic_signal": {
  "h": 80,
  "zones": [
   [
    "head",
    "Signal head",
    "round",
    2.0,
    2.0,
    30.0,
    50.0
   ],
   [
    "pole",
    "Pole and crossing button",
    "rect",
    2.0,
    54.0,
    30.0,
    24.0
   ],
   [
    "cab",
    "Signal cabinet",
    "rect",
    34.0,
    2.0,
    64.0,
    50.0
   ],
   [
    "road",
    "Road sensors",
    "rect",
    34.0,
    54.0,
    64.0,
    24.0
   ]
  ],
  "parts": {
   "signal_head": "head",
   "led": "head",
   "ambient_light_sensor": "head",
   "signal_pole": "pole",
   "concrete": "pole",
   "pedestrian_signal": "pole",
   "push_button": "pole",
   "speaker": "pole",
   "signal_cabinet": "cab",
   "microcontroller": "cab",
   "power_supply_unit": "cab",
   "copper_wire": "cab",
   "battery": "cab",
   "load_switch": "cab",
   "malfunction_monitor": "cab",
   "flasher": "cab",
   "wiringharness": "cab",
   "cellular_modem": "cab",
   "gps": "cab",
   "inductive_loop": "road",
   "camera": "road"
  }
 },
 "motorbike": {
  "h": 82,
  "zones": [
   [
    "tank",
    "Tank and seat",
    "rect",
    2.0,
    2.0,
    58.0,
    22.0
   ],
   [
    "engine",
    "Engine",
    "round",
    2.0,
    26.0,
    58.0,
    30.0
   ],
   [
    "chassis",
    "Frame and wheels",
    "rect",
    2.0,
    58.0,
    58.0,
    22.0
   ],
   [
    "front",
    "Front end",
    "rect",
    62.0,
    2.0,
    36.0,
    78.0
   ]
  ],
  "parts": {
   "fuel_tank": "tank",
   "seat": "tank",
   "battery": "tank",
   "engine_control_unit": "tank",
   "wiringharness": "tank",
   "petrol_engine": "engine",
   "fuel_injector": "engine",
   "air_filter": "engine",
   "spark_plug": "engine",
   "electric_generator": "engine",
   "starter_motor": "engine",
   "clutch": "engine",
   "gearbox": "engine",
   "radiator": "engine",
   "exhaust_system": "engine",
   "chassisframe": "chassis",
   "chain_drive": "chassis",
   "swingarm": "chassis",
   "shock_absorption": "chassis",
   "brakes": "chassis",
   "wheels": "chassis",
   "tyres": "chassis",
   "kickstand": "chassis",
   "handlebar": "front",
   "throttle": "front",
   "brake_lever": "front",
   "control_cable": "front",
   "instrument_cluster": "front",
   "headlights": "front",
   "fork": "front",
   "abs_system": "front"
  }
 },
 "telephone": {
  "h": 70,
  "zones": [
   [
    "handset",
    "Handset",
    "round",
    2.0,
    2.0,
    40.0,
    40.0
   ],
   [
    "line",
    "Phone line",
    "rect",
    2.0,
    44.0,
    40.0,
    24.0
   ],
   [
    "base",
    "Phone base",
    "round",
    44.0,
    2.0,
    54.0,
    66.0
   ]
  ],
  "parts": {
   "handset": "handset",
   "microphone": "handset",
   "speaker": "handset",
   "coiled_cord": "handset",
   "phone_line_jack": "line",
   "copper_wire": "line",
   "telephone_exchange": "line",
   "phone_base": "base",
   "hook_switch": "base",
   "dial_keypad": "base",
   "tone_dialer": "base",
   "anti_sidetone_circuit": "base",
   "amplifier": "base",
   "ringer": "base",
   "microcontroller": "base",
   "oled": "base",
   "led": "base",
   "push_button": "base",
   "adc": "base",
   "surge_protector": "base"
  }
 },
 "radio": {
  "h": 60,
  "zones": [
   [
    "ant",
    "Antennas",
    "rect",
    2.0,
    2.0,
    24.0,
    56.0
   ],
   [
    "rf",
    "Tuner board",
    "rect",
    28.0,
    2.0,
    44.0,
    36.0
   ],
   [
    "audio",
    "Sound and power",
    "rect",
    28.0,
    40.0,
    44.0,
    18.0
   ],
   [
    "front",
    "Front panel",
    "rect",
    74.0,
    2.0,
    24.0,
    56.0
   ]
  ],
  "parts": {
   "antenna": "ant",
   "ferrite_rod_antenna": "ant",
   "rf_bandpass_filter": "rf",
   "lna": "rf",
   "tuner": "rf",
   "local_oscillator": "rf",
   "frequency_mixer": "rf",
   "if_filter": "rf",
   "if_amplifier": "rf",
   "detector_demodulator": "rf",
   "stereo_decoder": "rf",
   "amplifier": "audio",
   "speaker": "audio",
   "battery": "audio",
   "power_management": "audio",
   "volume_knob": "front",
   "microcontroller": "front",
   "oled": "front",
   "push_button": "front",
   "audio_jack": "front"
  }
 },
 "mobile_tower": {
  "h": 90,
  "zones": [
   [
    "top",
    "Antenna platform",
    "rect",
    2.0,
    2.0,
    96.0,
    24.0
   ],
   [
    "mast",
    "Tower",
    "rect",
    2.0,
    28.0,
    30.0,
    60.0
   ],
   [
    "cab",
    "Equipment cabinet",
    "rect",
    34.0,
    28.0,
    64.0,
    40.0
   ],
   [
    "ground",
    "Ground",
    "rect",
    34.0,
    70.0,
    64.0,
    18.0
   ]
  ],
  "parts": {
   "antenna": "top",
   "remote_electrical_tilt": "top",
   "remote_radio_head": "top",
   "rf_jumper_cable": "top",
   "parabolic_dish": "top",
   "microwave_transmitter": "top",
   "led": "top",
   "lightning_protection": "top",
   "steel": "mast",
   "optical_fiber": "mast",
   "copper_wire": "mast",
   "telecom_cabinet": "cab",
   "baseband_unit": "cab",
   "cell_site_router": "cab",
   "gps": "cab",
   "surge_protector": "cab",
   "pfc_rectifier": "cab",
   "battery": "cab",
   "air_conditioning": "cab",
   "concrete": "ground",
   "backup_diesel_generator": "ground",
   "ground_rod": "ground"
  }
 },
 "fibre_optic_link": {
  "h": 60,
  "zones": [
   [
    "tx",
    "Transmitter",
    "rect",
    2.0,
    2.0,
    30.0,
    56.0
   ],
   [
    "line",
    "The fibre line",
    "rect",
    34.0,
    2.0,
    32.0,
    56.0
   ],
   [
    "rx",
    "Receiver",
    "rect",
    68.0,
    2.0,
    30.0,
    56.0
   ]
  ],
  "parts": {
   "ethernet_port": "tx",
   "laser_driver": "tx",
   "laser_diode": "tx",
   "laser_cooler": "tx",
   "temperature_sensor": "tx",
   "optical_isolator": "tx",
   "optical_modulator": "tx",
   "wdm_multiplexer": "tx",
   "fiber_connector": "line",
   "optical_fiber": "line",
   "fiber_cable_jacket": "line",
   "fiber_splice": "line",
   "fiber_amplifier": "line",
   "wdm_demultiplexer": "rx",
   "photodiode": "rx",
   "tia_amplifier": "rx",
   "clock_data_recovery": "rx",
   "cell_site_router": "rx",
   "microcontroller": "rx",
   "power_supply_unit": "rx"
  }
 },
 "satellite_tv_dish": {
  "h": 70,
  "zones": [
   [
    "dish",
    "Dish on the roof",
    "round",
    2.0,
    2.0,
    40.0,
    66.0
   ],
   [
    "cable",
    "Cable",
    "rect",
    44.0,
    2.0,
    20.0,
    66.0
   ],
   [
    "box",
    "Set-top box",
    "rect",
    66.0,
    2.0,
    32.0,
    66.0
   ]
  ],
  "parts": {
   "dish_mount": "dish",
   "parabolic_dish": "dish",
   "feed_arm": "dish",
   "feedhorn": "dish",
   "lnb_receiver": "dish",
   "ground_rod": "dish",
   "f_connector": "cable",
   "coaxial_cable": "cable",
   "satellite_receiver": "box",
   "power_supply_unit": "box",
   "tuner": "box",
   "detector_demodulator": "box",
   "smart_card": "box",
   "video_decoder": "box",
   "cpu": "box",
   "ssd": "box",
   "hdmi_port": "box",
   "oled": "box",
   "infrared_sensor": "box",
   "remote_control": "box"
  }
 },
 "home_router": {
  "h": 60,
  "zones": [
   [
    "board",
    "Main board",
    "rect",
    2.0,
    2.0,
    62.0,
    56.0
   ],
   [
    "radio",
    "Wi-Fi radios, antennas and case",
    "rect",
    66.0,
    2.0,
    32.0,
    56.0
   ]
  ],
  "parts": {
   "broadband_modem": "board",
   "wan_port": "board",
   "cpu": "board",
   "ram": "board",
   "ssd": "board",
   "firmware_standard": "board",
   "os_lite": "board",
   "ethernet_switch_chip": "board",
   "ethernet_port": "board",
   "usb_port": "board",
   "push_button": "board",
   "led": "board",
   "power_jack": "board",
   "power_management": "board",
   "cooling_systems": "board",
   "wifi": "radio",
   "wifi_radio_5ghz": "radio",
   "rf_front_end": "radio",
   "antenna": "radio",
   "router_case": "radio"
  }
 },
 "iron_box": {
  "h": 60,
  "zones": [
   [
    "top",
    "Handle and controls",
    "rect",
    2.0,
    2.0,
    96.0,
    18.0
   ],
   [
    "water",
    "Water tank and steam",
    "rect",
    2.0,
    22.0,
    46.0,
    36.0
   ],
   [
    "heat",
    "Heating base",
    "round",
    50.0,
    22.0,
    48.0,
    36.0
   ]
  ],
  "parts": {
   "iron_housing": "top",
   "temperature_dial": "top",
   "push_button": "top",
   "led": "top",
   "tilt_switch": "top",
   "microcontroller": "top",
   "water_tank": "water",
   "anti_calc_valve": "water",
   "drip_stop_valve": "water",
   "steam_valve": "water",
   "spray_nozzle": "water",
   "steam_chamber": "water",
   "silicone_gasket": "water",
   "soleplate": "heat",
   "ceramics": "heat",
   "heating_plate": "heat",
   "bimetal_thermostat": "heat",
   "thermal_fuse": "heat",
   "heat_insulation": "heat",
   "copper_wire": "heat"
  }
 },
 "remote_fan": {
  "h": 80,
  "zones": [
   [
    "mount",
    "Ceiling mount",
    "rect",
    30.0,
    1.0,
    40.0,
    20.0
   ],
   [
    "motor",
    "Motor housing",
    "round",
    20.0,
    23.0,
    60.0,
    30.0
   ],
   [
    "blades",
    "Blades and light",
    "rect",
    2.0,
    55.0,
    60.0,
    23.0
   ],
   [
    "remote",
    "Remote control",
    "round",
    64.0,
    55.0,
    34.0,
    23.0
   ]
  ],
  "parts": {
   "ceiling_bracket": "mount",
   "fan_canopy": "mount",
   "downrod": "mount",
   "motor_housing": "motor",
   "electric_motor": "motor",
   "fan_bearings": "motor",
   "hall_sensor": "motor",
   "esc": "motor",
   "microcontroller": "motor",
   "power_supply_unit": "motor",
   "infrared_sensor": "motor",
   "wiringharness": "motor",
   "copper_wire": "motor",
   "blade_irons": "blades",
   "fan_blades": "blades",
   "glass_panel": "blades",
   "led": "blades",
   "remote_control": "remote",
   "battery": "remote",
   "push_button": "remote"
  }
 },
 "speaker_box": {
  "h": 65,
  "zones": [
   [
    "front",
    "Front: drivers",
    "round",
    2.0,
    2.0,
    40.0,
    61.0
   ],
   [
    "inside",
    "Inside the cabinet",
    "rect",
    44.0,
    2.0,
    54.0,
    40.0
   ],
   [
    "back",
    "Back panel and battery",
    "rect",
    44.0,
    44.0,
    54.0,
    19.0
   ]
  ],
  "parts": {
   "speaker_grille": "front",
   "speaker": "front",
   "tweeter": "front",
   "passive_radiator": "front",
   "wood_panels": "front",
   "waterproofing": "front",
   "crossover": "inside",
   "amplifier": "inside",
   "dac": "inside",
   "digital_signal_processor": "inside",
   "firmware_basic": "inside",
   "bluetooth": "inside",
   "antenna": "inside",
   "microphone": "inside",
   "push_button": "back",
   "led": "back",
   "usb_port": "back",
   "power_management": "back",
   "battery": "back",
   "bms": "back"
  }
 },
 "television": {
  "h": 72,
  "zones": [
   [
    "screen",
    "Screen (front)",
    "rect",
    2.0,
    2.0,
    60.0,
    50.0
   ],
   [
    "main",
    "Main board (back)",
    "rect",
    64.0,
    2.0,
    34.0,
    32.0
   ],
   [
    "stand",
    "Stand and remote",
    "rect",
    64.0,
    36.0,
    34.0,
    16.0
   ],
   [
    "io",
    "Ports, sound and power",
    "rect",
    2.0,
    54.0,
    96.0,
    18.0
   ]
  ],
  "parts": {
   "lcd_panel": "screen",
   "light_diffuser": "screen",
   "backlight": "screen",
   "led_driver": "screen",
   "tcon_board": "screen",
   "cpu": "main",
   "ram": "main",
   "ssd": "main",
   "os_standard": "main",
   "video_decoder": "main",
   "tuner": "main",
   "tv_stand": "stand",
   "remote_control": "stand",
   "hdmi_port": "io",
   "usb_port": "io",
   "wifi": "io",
   "ethernet_port": "io",
   "amplifier": "io",
   "speaker": "io",
   "power_supply_unit": "io",
   "push_button": "io",
   "infrared_sensor": "io"
  }
 },
 "electric_kettle": {
  "h": 75,
  "zones": [
   [
    "lid",
    "Lid and spout",
    "rect",
    2.0,
    2.0,
    96.0,
    14.0
   ],
   [
    "jug",
    "Jug",
    "round",
    2.0,
    18.0,
    62.0,
    40.0
   ],
   [
    "ctrl",
    "Controls",
    "rect",
    66.0,
    18.0,
    32.0,
    40.0
   ],
   [
    "base",
    "Heater and power base",
    "rect",
    2.0,
    60.0,
    96.0,
    14.0
   ]
  ],
  "parts": {
   "kettle_lid": "lid",
   "spout": "lid",
   "limescale_filter": "lid",
   "steam_tube": "lid",
   "kettle_jug": "jug",
   "steel": "jug",
   "water_level_window": "jug",
   "heat_insulation": "jug",
   "silicone_gasket": "jug",
   "push_button": "jug",
   "led": "jug",
   "bimetal_thermostat": "ctrl",
   "temperature_sensor": "ctrl",
   "microcontroller": "ctrl",
   "boil_dry_protector": "ctrl",
   "thermal_fuse": "ctrl",
   "heating_plate": "base",
   "cordless_connector": "base",
   "kettle_power_base": "base",
   "copper_wire": "base"
  }
 },
 "washing_machine": {
  "h": 86,
  "zones": [
   [
    "top",
    "Top: water in and controls",
    "rect",
    2.0,
    2.0,
    96.0,
    18.0
   ],
   [
    "drum",
    "Drum and tub",
    "round",
    2.0,
    22.0,
    60.0,
    44.0
   ],
   [
    "susp",
    "Cabinet and suspension",
    "rect",
    64.0,
    22.0,
    34.0,
    44.0
   ],
   [
    "bottom",
    "Motor and drain",
    "rect",
    2.0,
    68.0,
    96.0,
    18.0
   ]
  ],
  "parts": {
   "water_inlet_valve": "top",
   "detergent_dispenser": "top",
   "pressure_sensor": "top",
   "microcontroller": "top",
   "oled": "top",
   "push_button": "top",
   "outer_tub": "drum",
   "drum": "drum",
   "drum_bearings": "drum",
   "washer_door": "drum",
   "door_boot_seal": "drum",
   "door_lock": "drum",
   "heating_plate": "drum",
   "temperature_sensor": "drum",
   "washer_cabinet": "susp",
   "suspension_springs": "susp",
   "shock_absorption": "susp",
   "counterweight": "susp",
   "electric_motor": "bottom",
   "rubber_belt": "bottom",
   "hall_sensor": "bottom",
   "pipe": "bottom",
   "drain_filter": "bottom",
   "water_pump": "bottom"
  }
 },
 "smartphone": {
  "h": 90,
  "zones": [
   [
    "front",
    "Front: screen and cameras",
    "rect",
    2.0,
    2.0,
    26.0,
    86.0
   ],
   [
    "board",
    "Logic board",
    "rect",
    30.0,
    2.0,
    40.0,
    60.0
   ],
   [
    "soft",
    "Software",
    "rect",
    30.0,
    64.0,
    40.0,
    24.0
   ],
   [
    "body",
    "Frame, battery and sensors",
    "rect",
    72.0,
    2.0,
    26.0,
    86.0
   ]
  ],
  "parts": {
   "cover_glass": "front",
   "touchscreen": "front",
   "oled": "front",
   "proximity_sensor": "front",
   "ambient_light_sensor": "front",
   "fingerprint_sensor": "front",
   "camera": "front",
   "lens": "front",
   "motherboard": "board",
   "cpu": "board",
   "gpu": "board",
   "ram": "board",
   "ssd": "board",
   "audio_chip": "board",
   "cellular_modem": "board",
   "sim_slot": "board",
   "wifi": "board",
   "bluetooth": "board",
   "nfc": "board",
   "gps": "board",
   "os_standard": "soft",
   "firmware_standard": "soft",
   "driver_full": "soft",
   "chassisframe": "body",
   "battery": "body",
   "power_management": "body",
   "usb_port": "body",
   "wireless_charging_coil": "body",
   "antenna": "body",
   "microphone": "body",
   "speaker": "body",
   "vibration_motor": "body",
   "accelerometer": "body",
   "gyroscope": "body",
   "push_button": "body"
  }
 },
 "laptop": {
  "h": 90,
  "zones": [
   [
    "lid",
    "Lid: screen",
    "rect",
    2.0,
    2.0,
    96.0,
    20.0
   ],
   [
    "deck",
    "Keyboard deck and software",
    "rect",
    2.0,
    24.0,
    30.0,
    64.0
   ],
   [
    "board",
    "Motherboard",
    "rect",
    34.0,
    24.0,
    40.0,
    64.0
   ],
   [
    "cool",
    "Cooling and battery",
    "rect",
    76.0,
    24.0,
    22.0,
    64.0
   ]
  ],
  "parts": {
   "oled": "lid",
   "camera": "lid",
   "microphone": "lid",
   "display_cable": "lid",
   "hinge": "lid",
   "keyboard": "deck",
   "trackpad": "deck",
   "speaker": "deck",
   "chassisframe": "deck",
   "os_standard": "deck",
   "driver_basic": "deck",
   "firmware_standard": "deck",
   "motherboard": "board",
   "cpu": "board",
   "gpu": "board",
   "ram": "board",
   "ssd": "board",
   "audio_chip": "board",
   "wifi": "board",
   "bluetooth": "board",
   "usb_port": "board",
   "sd_card_slot": "board",
   "power_jack": "board",
   "ribbon_cable": "board",
   "cooling_systems": "cool",
   "heat_pipe": "cool",
   "thermal_paste": "cool",
   "fan_blades": "cool",
   "battery": "cool",
   "power_management": "cool"
  }
 },
 "tablet": {
  "h": 80,
  "zones": [
   [
    "front",
    "Front: screen",
    "rect",
    2.0,
    2.0,
    30.0,
    76.0
   ],
   [
    "board",
    "Logic board",
    "rect",
    34.0,
    2.0,
    40.0,
    52.0
   ],
   [
    "soft",
    "Software",
    "rect",
    34.0,
    56.0,
    40.0,
    22.0
   ],
   [
    "body",
    "Body and battery",
    "rect",
    76.0,
    2.0,
    22.0,
    76.0
   ]
  ],
  "parts": {
   "cover_glass": "front",
   "touchscreen": "front",
   "oled": "front",
   "stylus": "front",
   "camera": "front",
   "lens": "front",
   "ambient_light_sensor": "front",
   "motherboard": "board",
   "cpu": "board",
   "gpu": "board",
   "ram": "board",
   "ssd": "board",
   "audio_chip": "board",
   "wifi": "board",
   "bluetooth": "board",
   "accelerometer": "board",
   "os_standard": "soft",
   "firmware_standard": "soft",
   "driver_basic": "soft",
   "chassisframe": "body",
   "battery": "body",
   "power_management": "body",
   "usb_port": "body",
   "speaker": "body",
   "microphone": "body",
   "push_button": "body"
  }
 },
 "smartwatch": {
  "h": 82,
  "zones": [
   [
    "face",
    "Watch face and strap",
    "round",
    20.0,
    2.0,
    60.0,
    22.0
   ],
   [
    "body",
    "Watch body",
    "round",
    2.0,
    26.0,
    64.0,
    40.0
   ],
   [
    "radio",
    "Radios",
    "rect",
    68.0,
    26.0,
    30.0,
    40.0
   ],
   [
    "back",
    "Back: health sensors",
    "round",
    2.0,
    68.0,
    64.0,
    12.0
   ],
   [
    "soft",
    "Software",
    "rect",
    68.0,
    68.0,
    30.0,
    12.0
   ]
  ],
  "parts": {
   "cover_glass": "face",
   "touchscreen": "face",
   "oled": "face",
   "push_button": "face",
   "watch_strap": "face",
   "chassisframe": "body",
   "motherboard": "body",
   "cpu": "body",
   "ram": "body",
   "ssd": "body",
   "battery": "body",
   "power_management": "body",
   "wireless_charging_coil": "body",
   "vibration_motor": "body",
   "microphone": "body",
   "speaker": "body",
   "accelerometer": "body",
   "gyroscope": "body",
   "bluetooth": "radio",
   "wifi": "radio",
   "gps": "radio",
   "antenna": "radio",
   "heart_rate_sensor": "back",
   "ecg_electrodes": "back",
   "os_lite": "soft",
   "firmware_basic": "soft"
  }
 },
 "desktop_computer": {
  "h": 85,
  "zones": [
   [
    "case",
    "Computer case",
    "rect",
    2.0,
    2.0,
    60.0,
    81.0
   ],
   [
    "soft",
    "Software",
    "rect",
    64.0,
    2.0,
    34.0,
    20.0
   ],
   [
    "desk",
    "On the desk",
    "rect",
    64.0,
    24.0,
    34.0,
    59.0
   ]
  ],
  "parts": {
   "computer_case": "case",
   "power_supply_unit": "case",
   "motherboard": "case",
   "cpu": "case",
   "thermal_paste": "case",
   "heat_pipe": "case",
   "cooling_systems": "case",
   "fan_blades": "case",
   "gpu": "case",
   "ram": "case",
   "ssd": "case",
   "hard_disks": "case",
   "cmos_battery": "case",
   "audio_chip": "case",
   "wifi": "case",
   "usb_port": "case",
   "ethernet_port": "case",
   "hdmi_port": "case",
   "firmware_advanced": "soft",
   "os_advanced": "soft",
   "driver_full": "soft",
   "oled": "desk",
   "keyboard": "desk",
   "mouse": "desk",
   "speaker": "desk",
   "microphone": "desk"
  }
 },
 "game_console": {
  "h": 75,
  "zones": [
   [
    "console",
    "Console",
    "rect",
    2.0,
    2.0,
    62.0,
    71.0
   ],
   [
    "soft",
    "Software",
    "rect",
    66.0,
    2.0,
    32.0,
    22.0
   ],
   [
    "pad",
    "Controller",
    "round",
    66.0,
    26.0,
    32.0,
    47.0
   ]
  ],
  "parts": {
   "computer_case": "console",
   "power_supply_unit": "console",
   "motherboard": "console",
   "cpu": "console",
   "gpu": "console",
   "ram": "console",
   "ssd": "console",
   "thermal_paste": "console",
   "heat_pipe": "console",
   "cooling_systems": "console",
   "fan_blades": "console",
   "hdmi_port": "console",
   "usb_port": "console",
   "ethernet_port": "console",
   "wifi": "console",
   "bluetooth": "console",
   "audio_chip": "console",
   "firmware_advanced": "soft",
   "os_advanced": "soft",
   "driver_full": "soft",
   "game_controller": "pad",
   "battery": "pad",
   "haptic_feedback": "pad",
   "push_button": "pad"
  }
 },
 "drone": {
  "h": 80,
  "zones": [
   [
    "arms",
    "Arms: motors and propellers",
    "rect",
    2.0,
    2.0,
    96.0,
    14.0
   ],
   [
    "ground",
    "Pilot's controller",
    "round",
    2.0,
    18.0,
    16.0,
    42.0
   ],
   [
    "body",
    "Centre body",
    "round",
    20.0,
    18.0,
    60.0,
    42.0
   ],
   [
    "radio",
    "Radios",
    "rect",
    82.0,
    18.0,
    16.0,
    42.0
   ],
   [
    "under",
    "Underneath",
    "rect",
    20.0,
    62.0,
    60.0,
    16.0
   ]
  ],
  "parts": {
   "electric_motor": "arms",
   "propellers": "arms",
   "esc": "arms",
   "led": "arms",
   "rc_controller": "ground",
   "drone_frame": "body",
   "power_distribution_board": "body",
   "battery": "body",
   "power_management": "body",
   "microcontroller": "body",
   "firmware_basic": "body",
   "gyroscope": "body",
   "accelerometer": "body",
   "barometer": "body",
   "compass_sensor": "body",
   "gps": "body",
   "rc_receiver": "radio",
   "telemetry_radio": "radio",
   "antenna": "radio",
   "video_transmitter": "radio",
   "camera": "under",
   "gimbal": "under",
   "landing_gear": "under"
  }
 },
 "aeroplane": {
  "h": 80,
  "zones": [
   [
    "wing",
    "Wings",
    "rect",
    24.0,
    2.0,
    50.0,
    22.0
   ],
   [
    "cock",
    "Cockpit",
    "round",
    2.0,
    26.0,
    20.0,
    30.0
   ],
   [
    "fus",
    "Fuselage",
    "rect",
    24.0,
    26.0,
    50.0,
    30.0
   ],
   [
    "eng",
    "Engines and landing gear",
    "rect",
    24.0,
    58.0,
    50.0,
    20.0
   ],
   [
    "tail",
    "Tail",
    "rect",
    76.0,
    2.0,
    22.0,
    76.0
   ]
  ],
  "parts": {
   "wing": "wing",
   "aileron": "wing",
   "wing_flaps": "wing",
   "slats": "wing",
   "spoilers": "wing",
   "winglet": "wing",
   "cockpit_panel": "cock",
   "windscreen": "cock",
   "cpu": "cock",
   "autonomous_navigation": "cock",
   "airframe_tube": "fus",
   "aluminum": "fus",
   "seat": "fus",
   "seatbelt": "fus",
   "fuel_tank": "fus",
   "telemetry_radio": "fus",
   "antenna": "fus",
   "gps": "fus",
   "pitot_tube": "fus",
   "jet_engines": "eng",
   "landing_gear": "eng",
   "brakes": "eng",
   "flight_control_actuator": "eng",
   "horizontal_stabilizer": "tail",
   "elevator_surface": "tail",
   "vertical_stabilizer": "tail",
   "tail_rudder": "tail"
  }
 },
 "helicopter": {
  "h": 80,
  "zones": [
   [
    "rotor",
    "Main rotor",
    "rect",
    2.0,
    2.0,
    62.0,
    22.0
   ],
   [
    "cabin",
    "Cockpit",
    "round",
    2.0,
    26.0,
    30.0,
    52.0
   ],
   [
    "engine",
    "Engine and gearbox",
    "rect",
    34.0,
    26.0,
    30.0,
    52.0
   ],
   [
    "tail",
    "Tail",
    "rect",
    66.0,
    2.0,
    32.0,
    76.0
   ]
  ],
  "parts": {
   "rotor_blades": "rotor",
   "rotor_hub": "rotor",
   "main_rotor_mast": "rotor",
   "swashplate": "rotor",
   "pitch_links": "rotor",
   "cockpit_panel": "cabin",
   "cyclic_stick": "cabin",
   "collective_lever": "cabin",
   "tail_rotor_pedals": "cabin",
   "gyroscope": "cabin",
   "gps": "cabin",
   "telemetry_radio": "cabin",
   "antenna": "cabin",
   "turboshaft_engine": "engine",
   "starter_motor": "engine",
   "battery": "engine",
   "fuel_tank": "engine",
   "clutch": "engine",
   "gearbox": "engine",
   "flight_control_actuator": "engine",
   "airframe_tube": "engine",
   "landing_gear": "engine",
   "tail_boom": "tail",
   "driveshaft": "tail",
   "tail_rotor": "tail"
  }
 },
 "tractor": {
  "h": 75,
  "zones": [
   [
    "hood",
    "Engine (under the hood)",
    "round",
    2.0,
    2.0,
    40.0,
    50.0
   ],
   [
    "cab",
    "Cab",
    "rect",
    44.0,
    2.0,
    26.0,
    50.0
   ],
   [
    "rear",
    "Rear: hydraulics and hitch",
    "rect",
    72.0,
    2.0,
    26.0,
    50.0
   ],
   [
    "under",
    "Frame, drivetrain and wheels",
    "rect",
    2.0,
    54.0,
    96.0,
    20.0
   ]
  ],
  "parts": {
   "diesel_engine": "hood",
   "fuel_injector": "hood",
   "air_filter": "hood",
   "radiator": "hood",
   "exhaust_system": "hood",
   "battery": "hood",
   "starter_motor": "hood",
   "electric_generator": "hood",
   "fuel_tank": "hood",
   "headlights": "hood",
   "seat": "cab",
   "rollover_frame": "cab",
   "steering": "cab",
   "instrument_cluster": "cab",
   "hydraulic_pump": "rear",
   "hydraulic_arm": "rear",
   "three_point_hitch": "rear",
   "pto_shaft": "rear",
   "chassisframe": "under",
   "clutch": "under",
   "gearbox": "under",
   "differential": "under",
   "wheels": "under",
   "tyres": "under",
   "brakes": "under"
  }
 },
 "drip_irrigation": {
  "h": 70,
  "zones": [
   [
    "head",
    "Pump and head works",
    "rect",
    2.0,
    2.0,
    56.0,
    40.0
   ],
   [
    "ctrl",
    "Controller",
    "rect",
    60.0,
    2.0,
    38.0,
    40.0
   ],
   [
    "field",
    "In the field",
    "rect",
    2.0,
    44.0,
    96.0,
    24.0
   ]
  ],
  "parts": {
   "water_pump": "head",
   "water_meter": "head",
   "backflow_preventer": "head",
   "irrigation_valve": "head",
   "water_filter": "head",
   "water_pressure_regulator": "head",
   "fertilizer_injector": "head",
   "microcontroller": "ctrl",
   "wiringharness": "ctrl",
   "wifi": "ctrl",
   "solar_panels": "ctrl",
   "battery": "ctrl",
   "pipe": "field",
   "vacuum_relief_valve": "field",
   "drip_tubing": "field",
   "drip_emitter": "field",
   "flush_valve": "field",
   "pressure_sensor": "field",
   "soil_sensor": "field",
   "rain_sensor": "field"
  }
 },
 "seed_drill": {
  "h": 70,
  "zones": [
   [
    "hitch",
    "Hitch, frame and monitor",
    "rect",
    2.0,
    2.0,
    30.0,
    40.0
   ],
   [
    "hop",
    "Hoppers and meter",
    "rect",
    34.0,
    2.0,
    64.0,
    22.0
   ],
   [
    "drive",
    "Ground drive",
    "rect",
    2.0,
    44.0,
    40.0,
    24.0
   ],
   [
    "row",
    "Row unit (in the soil)",
    "rect",
    44.0,
    26.0,
    54.0,
    42.0
   ]
  ],
  "parts": {
   "three_point_hitch": "hitch",
   "steel": "hitch",
   "row_marker": "hitch",
   "microcontroller": "hitch",
   "oled": "hitch",
   "gps": "hitch",
   "hopper": "hop",
   "fertilizer_hopper": "hop",
   "seed_metering": "hop",
   "seed_flow_sensor": "hop",
   "wheels": "drive",
   "tyres": "drive",
   "chain_drive": "drive",
   "gearbox": "drive",
   "electric_motor": "drive",
   "seed_tube": "row",
   "coulter_disc": "row",
   "furrow_opener": "row",
   "press_wheel": "row",
   "covering_harrow": "row"
  }
 },
 "combine_harvester": {
  "h": 80,
  "zones": [
   [
    "head",
    "Header (front)",
    "rect",
    2.0,
    2.0,
    30.0,
    76.0
   ],
   [
    "thresh",
    "Threshing and cleaning",
    "rect",
    34.0,
    2.0,
    40.0,
    50.0
   ],
   [
    "drive",
    "Engine and wheels",
    "rect",
    34.0,
    54.0,
    40.0,
    24.0
   ],
   [
    "tank",
    "Grain tank",
    "rect",
    76.0,
    2.0,
    22.0,
    36.0
   ],
   [
    "cab",
    "Cab",
    "rect",
    76.0,
    40.0,
    22.0,
    38.0
   ]
  ],
  "parts": {
   "grain_header": "head",
   "crop_reel": "head",
   "cutter_blade": "head",
   "header_auger": "head",
   "feederhouse": "head",
   "threshing_drum": "thresh",
   "concave": "thresh",
   "straw_walkers": "thresh",
   "straw_chopper": "thresh",
   "grain_sieves": "thresh",
   "fan_blades": "thresh",
   "grain_loss_sensor": "thresh",
   "diesel_engine": "drive",
   "fuel_tank": "drive",
   "rubber_belt": "drive",
   "gearbox": "drive",
   "wheels": "drive",
   "tyres": "drive",
   "hydraulic_pump": "drive",
   "hydraulic_arm": "drive",
   "clean_grain_elevator": "tank",
   "grain_tank": "tank",
   "unloading_auger": "tank",
   "cockpit_panel": "cab",
   "gps": "cab",
   "steering": "cab"
  }
 },
 "greenhouse": {
  "h": 75,
  "zones": [
   [
    "roof",
    "Roof",
    "round",
    2.0,
    2.0,
    96.0,
    20.0
   ],
   [
    "inside",
    "Inside: climate equipment",
    "rect",
    2.0,
    24.0,
    60.0,
    30.0
   ],
   [
    "frame",
    "Frame and foundation",
    "rect",
    2.0,
    56.0,
    60.0,
    17.0
   ],
   [
    "sense",
    "Sensors and controller",
    "rect",
    64.0,
    24.0,
    34.0,
    49.0
   ]
  ],
  "parts": {
   "glass_panel": "roof",
   "roof_vents": "roof",
   "electric_motor": "roof",
   "shade_screen": "roof",
   "led": "roof",
   "fan_blades": "inside",
   "evaporative_cooling_pad": "inside",
   "water_pump": "inside",
   "greenhouse_heater": "inside",
   "pipe": "inside",
   "drip_emitter": "inside",
   "concrete": "frame",
   "aluminum": "frame",
   "temperature_sensor": "sense",
   "humidity_sensor": "sense",
   "co2_sensor": "sense",
   "ambient_light_sensor": "sense",
   "soil_sensor": "sense",
   "microcontroller": "sense",
   "wifi": "sense",
   "copper_wire": "sense"
  }
 },
 "milking_machine": {
  "h": 70,
  "zones": [
   [
    "cow",
    "At the cow: milking unit",
    "round",
    2.0,
    2.0,
    46.0,
    40.0
   ],
   [
    "vac",
    "Vacuum system",
    "rect",
    50.0,
    2.0,
    48.0,
    40.0
   ],
   [
    "line",
    "Milk line",
    "rect",
    2.0,
    44.0,
    46.0,
    24.0
   ],
   [
    "tank",
    "Cooling tank",
    "rect",
    50.0,
    44.0,
    48.0,
    24.0
   ]
  ],
  "parts": {
   "milk_cup": "cow",
   "teat_liner": "cow",
   "milk_tubes": "cow",
   "milking_claw": "cow",
   "pulse_tubes": "cow",
   "cluster_remover": "cow",
   "electric_motor": "vac",
   "vacuum_pump": "vac",
   "vacuum_regulator": "vac",
   "pressure_sensor": "vac",
   "pulsator": "vac",
   "microcontroller": "vac",
   "milk_meter": "line",
   "milk_line": "line",
   "receiver_jar": "line",
   "milk_pump": "line",
   "steel": "line",
   "water_filter": "tank",
   "milk_cooling_tank": "tank",
   "cooling_systems": "tank"
  }
 },
 "water_purifier": {
  "h": 70,
  "zones": [
   [
    "in",
    "Water in and pre-filters",
    "rect",
    2.0,
    2.0,
    30.0,
    66.0
   ],
   [
    "ro",
    "RO stage",
    "rect",
    34.0,
    2.0,
    32.0,
    66.0
   ],
   [
    "out",
    "Storage and tap",
    "rect",
    68.0,
    2.0,
    30.0,
    40.0
   ],
   [
    "ctrl",
    "Controls and power",
    "rect",
    68.0,
    44.0,
    30.0,
    24.0
   ]
  ],
  "parts": {
   "inlet_solenoid_valve": "in",
   "low_pressure_switch": "in",
   "water_filter": "in",
   "activated_carbon_filter": "in",
   "water_pump": "ro",
   "membrane": "ro",
   "flow_restrictor": "ro",
   "pipe": "ro",
   "mineral_adjuster": "ro",
   "tds_sensor": "ro",
   "non_return_valve": "ro",
   "uv_lamp": "ro",
   "water_tank": "out",
   "float_level_sensor": "out",
   "post_carbon_filter": "out",
   "faucet": "out",
   "microcontroller": "ctrl",
   "oled": "ctrl",
   "power_supply_unit": "ctrl",
   "copper_wire": "ctrl"
  }
 },
 "desalination_plant": {
  "h": 70,
  "zones": [
   [
    "intake",
    "Sea intake",
    "rect",
    2.0,
    2.0,
    22.0,
    66.0
   ],
   [
    "pre",
    "Pretreatment",
    "rect",
    26.0,
    2.0,
    22.0,
    66.0
   ],
   [
    "ro",
    "RO hall",
    "rect",
    50.0,
    2.0,
    28.0,
    66.0
   ],
   [
    "out",
    "Water out and brine",
    "rect",
    80.0,
    2.0,
    18.0,
    66.0
   ]
  ],
  "parts": {
   "seawater_intake": "intake",
   "trash_rack": "intake",
   "water_pump": "intake",
   "chemical_dosing": "pre",
   "gravity_sand_filter": "pre",
   "micron_cartridge_filter": "pre",
   "concrete": "pre",
   "microcontroller": "pre",
   "transformer": "ro",
   "electric_motor": "ro",
   "high_pressure_pump": "ro",
   "energy_recovery_device": "ro",
   "pressure_vessel": "ro",
   "membrane": "ro",
   "pressure_sensor": "ro",
   "brine_outfall": "out",
   "remineralization_unit": "out",
   "chlorination_unit": "out",
   "water_tank": "out",
   "pipe": "out",
   "tds_sensor": "out"
  }
 },
 "air_purifier": {
  "h": 80,
  "zones": [
   [
    "top",
    "Top: outlet and controls",
    "rect",
    2.0,
    2.0,
    96.0,
    22.0
   ],
   [
    "fan",
    "Fan",
    "round",
    2.0,
    26.0,
    46.0,
    26.0
   ],
   [
    "base",
    "Sensors and power",
    "rect",
    2.0,
    54.0,
    46.0,
    24.0
   ],
   [
    "filters",
    "Filter stack",
    "rect",
    50.0,
    26.0,
    48.0,
    52.0
   ]
  ],
  "parts": {
   "air_outlet_vents": "top",
   "ionizer": "top",
   "touchscreen": "top",
   "led": "top",
   "wifi": "top",
   "fan_blades": "fan",
   "electric_motor": "fan",
   "esc": "fan",
   "pm25_sensor": "base",
   "odour_gas_sensor": "base",
   "humidity_sensor": "base",
   "microcontroller": "base",
   "power_supply_unit": "base",
   "copper_wire": "base",
   "air_inlet_grille": "filters",
   "pre_filter": "filters",
   "air_filter": "filters",
   "activated_carbon_filter": "filters",
   "uv_lamp": "filters",
   "purifier_housing": "filters"
  }
 },
 "rainwater_harvesting": {
  "h": 75,
  "zones": [
   [
    "roof",
    "Roof and gutter",
    "rect",
    2.0,
    2.0,
    96.0,
    16.0
   ],
   [
    "div",
    "First flush",
    "rect",
    2.0,
    20.0,
    26.0,
    53.0
   ],
   [
    "tank",
    "Tank",
    "round",
    30.0,
    20.0,
    36.0,
    53.0
   ],
   [
    "pump",
    "Pump and supply",
    "rect",
    68.0,
    20.0,
    30.0,
    53.0
   ]
  ],
  "parts": {
   "catchment_roof": "roof",
   "gutter": "roof",
   "leaf_screen": "roof",
   "downpipe": "roof",
   "first_flush_diverter": "div",
   "tank_strainer": "div",
   "water_tank": "tank",
   "concrete": "tank",
   "overflow_pipe": "tank",
   "floating_intake": "tank",
   "float_level_sensor": "tank",
   "water_pump": "pump",
   "water_filter": "pump",
   "uv_lamp": "pump",
   "pipe": "pump",
   "faucet": "pump",
   "drip_tubing": "pump",
   "microcontroller": "pump",
   "auto_fill_valve": "pump",
   "backflow_preventer": "pump"
  }
 },
 "wastewater_plant": {
  "h": 70,
  "zones": [
   [
    "inlet",
    "Inlet works",
    "rect",
    2.0,
    2.0,
    30.0,
    66.0
   ],
   [
    "prim",
    "Primary and secondary treatment",
    "rect",
    34.0,
    2.0,
    40.0,
    40.0
   ],
   [
    "out",
    "Disinfection and outfall",
    "rect",
    76.0,
    2.0,
    22.0,
    40.0
   ],
   [
    "sludge",
    "Sludge treatment",
    "rect",
    34.0,
    44.0,
    64.0,
    24.0
   ]
  ],
  "parts": {
   "pipe": "inlet",
   "water_pump": "inlet",
   "water_meter": "inlet",
   "bar_screen": "inlet",
   "odour_scrubber": "inlet",
   "grit_chamber": "inlet",
   "settling_tank": "prim",
   "aeration_tank": "prim",
   "aerator": "prim",
   "air_blower": "prim",
   "dissolved_oxygen_sensor": "prim",
   "secondary_clarifier": "prim",
   "sludge_pump": "prim",
   "uv_lamp": "out",
   "effluent_outfall": "out",
   "sludge_thickener": "sludge",
   "anaerobic_digester": "sludge",
   "electric_generator": "sludge",
   "sludge_centrifuge": "sludge",
   "microcontroller": "sludge",
   "concrete": "sludge"
  }
 },
 "tower_crane": {
  "h": 94,
  "zones": [
   [
    "counter",
    "Counter-jib",
    "rect",
    2.0,
    2.0,
    30.0,
    30.0
   ],
   [
    "top",
    "Top of tower",
    "rect",
    34.0,
    2.0,
    30.0,
    40.0
   ],
   [
    "jib",
    "Jib",
    "rect",
    66.0,
    2.0,
    32.0,
    40.0
   ],
   [
    "mast",
    "Mast",
    "rect",
    34.0,
    44.0,
    30.0,
    30.0
   ],
   [
    "base",
    "Base and power",
    "rect",
    2.0,
    76.0,
    96.0,
    16.0
   ]
  ],
  "parts": {
   "counter_jib": "counter",
   "counterweight": "counter",
   "hoist_winch": "counter",
   "electric_motor": "counter",
   "brakes": "counter",
   "tower_peak": "top",
   "slewing_unit": "top",
   "operator_cab": "top",
   "joystick": "top",
   "microcontroller": "top",
   "load_moment_indicator": "top",
   "anemometer": "top",
   "led": "top",
   "crane_jib": "jib",
   "crane_trolley": "jib",
   "trolley_drive": "jib",
   "pendant_ties": "jib",
   "hook_block": "jib",
   "hook": "jib",
   "steel_cable": "jib",
   "camera": "jib",
   "crane_mast": "mast",
   "climbing_frame": "mast",
   "concrete": "base",
   "transformer": "base",
   "copper_wire": "base",
   "variable_frequency_drive": "base"
  }
 },
 "excavator": {
  "h": 80,
  "zones": [
   [
    "cab",
    "Cab",
    "rect",
    2.0,
    2.0,
    24.0,
    30.0
   ],
   [
    "house",
    "Upper house: engine and hydraulics",
    "rect",
    28.0,
    2.0,
    36.0,
    56.0
   ],
   [
    "arm",
    "Digging arm",
    "rect",
    66.0,
    2.0,
    32.0,
    56.0
   ],
   [
    "under",
    "Undercarriage",
    "rect",
    2.0,
    60.0,
    96.0,
    18.0
   ]
  ],
  "parts": {
   "operator_cab": "cab",
   "joystick": "cab",
   "instrument_cluster": "cab",
   "headlights": "cab",
   "chassisframe": "house",
   "counterweight": "house",
   "diesel_engine": "house",
   "fuel_tank": "house",
   "air_filter": "house",
   "radiator": "house",
   "battery": "house",
   "starter_motor": "house",
   "engine_control_unit": "house",
   "hydraulic_oil_tank": "house",
   "hydraulic_pump": "house",
   "control_valve": "house",
   "swing_motor": "house",
   "boom_arm": "arm",
   "boom_cylinder": "arm",
   "dipper_arm": "arm",
   "arm_cylinder": "arm",
   "bucket": "arm",
   "bucket_cylinder": "arm",
   "undercarriage": "under",
   "tracks": "under",
   "travel_motor": "under",
   "dozer_blade": "under",
   "swing_bearing": "under"
  }
 },
 "concrete_mixer": {
  "h": 75,
  "zones": [
   [
    "cab",
    "Cab",
    "rect",
    2.0,
    2.0,
    22.0,
    50.0
   ],
   [
    "drum",
    "Mixing drum",
    "round",
    26.0,
    2.0,
    50.0,
    34.0
   ],
   [
    "water",
    "Water system",
    "rect",
    26.0,
    38.0,
    50.0,
    14.0
   ],
   [
    "drumdrive",
    "Drum drive",
    "rect",
    78.0,
    2.0,
    20.0,
    50.0
   ],
   [
    "chassis",
    "Chassis and drivetrain",
    "rect",
    2.0,
    54.0,
    96.0,
    19.0
   ]
  ],
  "parts": {
   "operator_cab": "cab",
   "joystick": "cab",
   "microcontroller": "cab",
   "steering": "cab",
   "mixer_drum": "drum",
   "mixing_blades": "drum",
   "drum_rollers": "drum",
   "hopper": "drum",
   "discharge_chute": "drum",
   "water_tank": "water",
   "water_pump": "water",
   "pipe": "water",
   "pto_shaft": "drumdrive",
   "hydraulic_pump": "drumdrive",
   "hydraulic_motor": "drumdrive",
   "planetary_gearbox": "drumdrive",
   "chassisframe": "chassis",
   "diesel_engine": "chassis",
   "fuel_tank": "chassis",
   "gearbox": "chassis",
   "driveshaft": "chassis",
   "differential": "chassis",
   "wheels": "chassis",
   "tyres": "chassis",
   "brakes": "chassis",
   "battery": "chassis"
  }
 },
 "elevator": {
  "h": 95,
  "zones": [
   [
    "machine",
    "Machine room",
    "rect",
    2.0,
    2.0,
    96.0,
    22.0
   ],
   [
    "car",
    "Lift car",
    "rect",
    2.0,
    26.0,
    56.0,
    44.0
   ],
   [
    "shaft",
    "Shaft",
    "rect",
    60.0,
    26.0,
    38.0,
    44.0
   ],
   [
    "landing",
    "Landing (each floor)",
    "rect",
    2.0,
    72.0,
    56.0,
    21.0
   ],
   [
    "pit",
    "Pit",
    "rect",
    60.0,
    72.0,
    38.0,
    21.0
   ]
  ],
  "parts": {
   "traction_sheave": "machine",
   "electric_motor": "machine",
   "brakes": "machine",
   "variable_frequency_drive": "machine",
   "microcontroller": "machine",
   "overspeed_governor": "machine",
   "copper_wire": "machine",
   "elevator_car": "car",
   "guide_shoes": "car",
   "sliding_door": "car",
   "door_operator": "car",
   "infrared_sensor": "car",
   "car_operating_panel": "car",
   "load_weighing_sensor": "car",
   "speaker": "car",
   "safety_gear": "car",
   "guide_rails": "shaft",
   "steel_cable": "shaft",
   "counterweight": "shaft",
   "hall_sensor": "shaft",
   "landing_door": "landing",
   "door_lock": "landing",
   "push_button": "landing",
   "oled": "landing",
   "concrete": "pit",
   "buffers": "pit"
  }
 },
 "lathe": {
  "h": 70,
  "zones": [
   [
    "head",
    "Headstock",
    "rect",
    2.0,
    2.0,
    30.0,
    46.0
   ],
   [
    "carriage",
    "Carriage (tool)",
    "rect",
    34.0,
    2.0,
    36.0,
    46.0
   ],
   [
    "tail",
    "Tailstock",
    "rect",
    72.0,
    2.0,
    26.0,
    46.0
   ],
   [
    "bed",
    "Bed and feed",
    "rect",
    2.0,
    50.0,
    64.0,
    18.0
   ],
   [
    "elec",
    "Electrics",
    "rect",
    68.0,
    50.0,
    30.0,
    18.0
   ]
  ],
  "parts": {
   "headstock": "head",
   "electric_motor": "head",
   "rubber_belt": "head",
   "gearbox": "head",
   "spindle": "head",
   "chuck": "head",
   "chuck_guard": "head",
   "carriage_saddle": "carriage",
   "apron": "carriage",
   "cross_slide": "carriage",
   "compound_rest": "carriage",
   "tool_post": "carriage",
   "cutting_tool": "carriage",
   "coolant_pump": "carriage",
   "tailstock": "tail",
   "tailstock_quill": "tail",
   "led": "tail",
   "lathe_bed": "bed",
   "steel": "bed",
   "quick_change_gearbox": "bed",
   "feed_rod": "bed",
   "lead_screw": "bed",
   "emergency_stop": "elec",
   "push_button": "elec",
   "circuit_breaker": "elec",
   "copper_wire": "elec"
  }
 },
 "cnc_machine": {
  "h": 80,
  "zones": [
   [
    "head",
    "Spindle head",
    "rect",
    2.0,
    2.0,
    34.0,
    40.0
   ],
   [
    "axes",
    "Axes",
    "rect",
    38.0,
    2.0,
    32.0,
    40.0
   ],
   [
    "table",
    "Table and base",
    "rect",
    2.0,
    44.0,
    68.0,
    34.0
   ],
   [
    "encl",
    "Enclosure and controls",
    "rect",
    72.0,
    2.0,
    26.0,
    76.0
   ]
  ],
  "parts": {
   "machine_column": "head",
   "electric_motor": "head",
   "spindle": "head",
   "tool_holder": "head",
   "cutting_tool": "head",
   "tool_changer": "head",
   "linear_guides": "axes",
   "ball_screw": "axes",
   "servo_motor": "axes",
   "servo_drive": "axes",
   "encoder": "axes",
   "machine_bed": "table",
   "worktable": "table",
   "machine_vise": "table",
   "coolant_pump": "table",
   "chip_conveyor": "table",
   "lubrication_pump": "table",
   "machine_enclosure": "encl",
   "sliding_door": "encl",
   "door_lock": "encl",
   "microcontroller": "encl",
   "touchscreen": "encl",
   "usb_port": "encl",
   "emergency_stop": "encl",
   "power_supply_unit": "encl",
   "led": "encl"
  }
 },
 "conveyor_line": {
  "h": 70,
  "zones": [
   [
    "belt",
    "Belt",
    "rect",
    2.0,
    2.0,
    62.0,
    40.0
   ],
   [
    "head",
    "Drive end",
    "rect",
    66.0,
    2.0,
    32.0,
    40.0
   ],
   [
    "sens",
    "Sensors and robot",
    "rect",
    2.0,
    44.0,
    62.0,
    24.0
   ],
   [
    "ctrl",
    "Control and safety",
    "rect",
    66.0,
    44.0,
    32.0,
    24.0
   ]
  ],
  "parts": {
   "conveyor_belt": "belt",
   "tail_pulley": "belt",
   "carrying_idlers": "belt",
   "return_idlers": "belt",
   "belt_take_up": "belt",
   "loading_chute": "belt",
   "discharge_chute": "belt",
   "steel": "belt",
   "head_pulley": "head",
   "electric_motor": "head",
   "gearbox": "head",
   "variable_frequency_drive": "head",
   "belt_scraper": "head",
   "safety_guard": "head",
   "proximity_sensor": "sens",
   "camera": "sens",
   "hall_sensor": "sens",
   "belt_misalignment_switch": "sens",
   "robotic_arm": "sens",
   "plc": "ctrl",
   "touchscreen": "ctrl",
   "pull_cord_switch": "ctrl",
   "emergency_stop": "ctrl",
   "copper_wire": "ctrl"
  }
 },
 "three_d_printer": {
  "h": 80,
  "zones": [
   [
    "gantry",
    "Print head",
    "rect",
    2.0,
    2.0,
    60.0,
    34.0
   ],
   [
    "frame",
    "Frame and motion",
    "rect",
    64.0,
    2.0,
    34.0,
    50.0
   ],
   [
    "bed",
    "Bed",
    "rect",
    2.0,
    38.0,
    60.0,
    14.0
   ],
   [
    "elec",
    "Electronics",
    "rect",
    2.0,
    54.0,
    60.0,
    24.0
   ],
   [
    "fil",
    "Filament",
    "rect",
    64.0,
    54.0,
    34.0,
    24.0
   ]
  ],
  "parts": {
   "extruder": "gantry",
   "bowden_tube": "gantry",
   "hotend": "gantry",
   "heater_cartridge": "gantry",
   "thermistor": "gantry",
   "nozzle": "gantry",
   "fan_blades": "gantry",
   "bed_level_probe": "gantry",
   "aluminum": "frame",
   "linear_guides": "frame",
   "stepper_motor": "frame",
   "rubber_belt": "frame",
   "lead_screw": "frame",
   "limit_switch": "frame",
   "heating_plate": "bed",
   "temperature_sensor": "bed",
   "build_surface": "bed",
   "microcontroller": "elec",
   "firmware_standard": "elec",
   "stepper_driver": "elec",
   "touchscreen": "elec",
   "sd_card_slot": "elec",
   "power_supply_unit": "elec",
   "copper_wire": "elec",
   "filament_spool": "fil",
   "filament_runout_sensor": "fil"
  }
 },
 "fire_extinguisher": {
  "h": 80,
  "zones": [
   [
    "head",
    "Valve head",
    "rect",
    2.0,
    2.0,
    60.0,
    36.0
   ],
   [
    "hose",
    "Hose",
    "rect",
    64.0,
    2.0,
    34.0,
    36.0
   ],
   [
    "cyl",
    "Cylinder",
    "round",
    2.0,
    40.0,
    60.0,
    38.0
   ],
   [
    "wall",
    "Wall",
    "rect",
    64.0,
    40.0,
    34.0,
    38.0
   ]
  ],
  "parts": {
   "valve_body": "head",
   "valve_stem": "head",
   "o_ring_seal": "head",
   "return_spring": "head",
   "operating_lever": "head",
   "carry_handle": "head",
   "safety_pin": "head",
   "tamper_seal": "head",
   "pressure_gauge": "head",
   "collar_o_ring": "head",
   "discharge_hose": "hose",
   "nozzle": "hose",
   "hose_strap": "hose",
   "steel": "cyl",
   "fire_suppressant": "cyl",
   "nitrogen_charge": "cyl",
   "siphon_tube": "cyl",
   "instruction_label": "cyl",
   "wall_bracket": "wall",
   "inspection_tag": "wall"
  }
 },
 "smoke_detector": {
  "h": 70,
  "zones": [
   [
    "case",
    "Housing",
    "round",
    2.0,
    2.0,
    36.0,
    66.0
   ],
   [
    "chamber",
    "Smoke chamber",
    "round",
    40.0,
    2.0,
    30.0,
    40.0
   ],
   [
    "sound",
    "Sound and power",
    "rect",
    40.0,
    44.0,
    30.0,
    24.0
   ],
   [
    "board",
    "Circuit board",
    "rect",
    72.0,
    2.0,
    26.0,
    66.0
   ]
  ],
  "parts": {
   "mounting_plate": "case",
   "detector_housing": "case",
   "insect_screen": "case",
   "push_button": "case",
   "led": "case",
   "smoke_sensor": "chamber",
   "ir_led": "chamber",
   "lens": "chamber",
   "photodiode": "chamber",
   "piezo_buzzer": "sound",
   "speaker": "sound",
   "battery": "sound",
   "copper_wire": "sound",
   "power_supply_unit": "sound",
   "pcb": "board",
   "detector_ic": "board",
   "microcontroller": "board",
   "temperature_sensor": "board",
   "co_sensor": "board",
   "wifi": "board"
  }
 },
 "earthquake_alarm": {
  "h": 70,
  "zones": [
   [
    "station",
    "Sensor station",
    "rect",
    2.0,
    2.0,
    40.0,
    66.0
   ],
   [
    "centre",
    "Alert centre",
    "rect",
    44.0,
    2.0,
    22.0,
    66.0
   ],
   [
    "build",
    "In the building",
    "rect",
    68.0,
    2.0,
    30.0,
    66.0
   ]
  ],
  "parts": {
   "concrete": "station",
   "seismometer": "station",
   "accelerometer": "station",
   "gps": "station",
   "data_acquisition_system": "station",
   "solar_panels": "station",
   "battery": "station",
   "microwave_transmitter": "station",
   "antenna": "station",
   "server_cluster": "centre",
   "eew_algorithm": "centre",
   "alert_receiver": "build",
   "power_supply_unit": "build",
   "siren": "build",
   "speaker": "build",
   "led": "build",
   "oled": "build",
   "safety_relay": "build",
   "gas_shutoff_valve": "build",
   "wifi": "build"
  }
 },
 "microscope": {
  "h": 86,
  "zones": [
   [
    "head",
    "Head and eyepieces",
    "rect",
    2.0,
    2.0,
    60.0,
    22.0
   ],
   [
    "obj",
    "Objectives and stage",
    "rect",
    2.0,
    26.0,
    60.0,
    22.0
   ],
   [
    "light",
    "Light path",
    "rect",
    2.0,
    50.0,
    60.0,
    20.0
   ],
   [
    "arm",
    "Arm and focus",
    "rect",
    64.0,
    2.0,
    34.0,
    68.0
   ],
   [
    "base",
    "Base",
    "rect",
    2.0,
    72.0,
    96.0,
    12.0
   ]
  ],
  "parts": {
   "eyepiece": "head",
   "binocular_head": "head",
   "prism": "head",
   "camera": "head",
   "objective_lens": "obj",
   "microscope_stage": "obj",
   "mechanical_stage": "obj",
   "microscope_condenser": "light",
   "iris_diaphragm": "light",
   "light_filter": "light",
   "lens": "light",
   "microscope_arm": "arm",
   "coarse_focus": "arm",
   "fine_focus": "arm",
   "revolving_nosepiece": "arm",
   "microscope_base": "base",
   "led": "base",
   "push_button": "base",
   "power_supply_unit": "base",
   "copper_wire": "base"
  }
 },
 "geiger_counter": {
  "h": 70,
  "zones": [
   [
    "tube",
    "Geiger–Müller tube",
    "round",
    2.0,
    2.0,
    46.0,
    40.0
   ],
   [
    "hv",
    "High voltage",
    "rect",
    2.0,
    44.0,
    46.0,
    24.0
   ],
   [
    "board",
    "Counter board",
    "rect",
    50.0,
    2.0,
    48.0,
    66.0
   ]
  ],
  "parts": {
   "geiger_tube": "tube",
   "mica_window": "tube",
   "anode_wire": "tube",
   "cathode_cylinder": "tube",
   "quench_gas": "tube",
   "battery": "hv",
   "transformer": "hv",
   "voltage_multiplier": "hv",
   "load_resistor": "hv",
   "instrument_case": "board",
   "pulse_detector": "board",
   "pcb": "board",
   "microcontroller": "board",
   "firmware_standard": "board",
   "oled": "board",
   "piezo_buzzer": "board",
   "led": "board",
   "push_button": "board",
   "usb_port": "board",
   "sd_card_slot": "board"
  }
 },
 "spectrometer": {
  "h": 70,
  "zones": [
   [
    "src",
    "Light source and sample",
    "rect",
    2.0,
    2.0,
    30.0,
    40.0
   ],
   [
    "fib",
    "Fibre",
    "rect",
    2.0,
    44.0,
    30.0,
    24.0
   ],
   [
    "bench",
    "Optical bench",
    "round",
    34.0,
    2.0,
    40.0,
    66.0
   ],
   [
    "elec",
    "Electronics and computer",
    "rect",
    76.0,
    2.0,
    22.0,
    66.0
   ]
  ],
  "parts": {
   "power_supply_unit": "src",
   "broadband_lamp": "src",
   "cuvette_holder": "src",
   "lens": "src",
   "optical_fiber": "fib",
   "sma_connector": "fib",
   "aluminum": "bench",
   "entrance_slit": "bench",
   "order_sorting_filter": "bench",
   "optical_mirror": "bench",
   "diffraction_grating": "bench",
   "focusing_mirror": "bench",
   "ccd_detector": "bench",
   "light_baffle": "bench",
   "temperature_sensor": "bench",
   "data_acquisition_system": "elec",
   "microcontroller": "elec",
   "usb_port": "elec",
   "spectrum_software": "elec",
   "touchscreen": "elec"
  }
 },
 "weather_station": {
  "h": 85,
  "zones": [
   [
    "top",
    "Top of mast",
    "rect",
    2.0,
    2.0,
    96.0,
    16.0
   ],
   [
    "mid",
    "Mast sensors",
    "rect",
    2.0,
    20.0,
    60.0,
    30.0
   ],
   [
    "solar",
    "Power",
    "rect",
    64.0,
    20.0,
    34.0,
    30.0
   ],
   [
    "box",
    "Logger box",
    "rect",
    2.0,
    52.0,
    60.0,
    31.0
   ],
   [
    "ground",
    "Ground",
    "rect",
    64.0,
    52.0,
    34.0,
    31.0
   ]
  ],
  "parts": {
   "anemometer": "top",
   "wind_vane": "top",
   "lightning_protection": "top",
   "steel": "top",
   "radiation_shield": "mid",
   "temperature_sensor": "mid",
   "humidity_sensor": "mid",
   "pyranometer": "mid",
   "rain_sensor": "mid",
   "solar_panels": "solar",
   "charge_controller": "solar",
   "battery": "solar",
   "weatherproof_enclosure": "box",
   "data_acquisition_system": "box",
   "barometer": "box",
   "gps": "box",
   "wifi": "box",
   "antenna": "box",
   "weather_mast": "ground",
   "concrete": "ground",
   "tipping_bucket_rain_gauge": "ground",
   "soil_sensor": "ground"
  }
 },
 "seismograph": {
  "h": 70,
  "zones": [
   [
    "sensor",
    "Seismometer",
    "round",
    2.0,
    2.0,
    46.0,
    66.0
   ],
   [
    "pier",
    "Pier",
    "rect",
    50.0,
    2.0,
    22.0,
    32.0
   ],
   [
    "power",
    "Power",
    "rect",
    50.0,
    36.0,
    22.0,
    32.0
   ],
   [
    "logger",
    "Data logger",
    "rect",
    74.0,
    2.0,
    24.0,
    66.0
   ]
  ],
  "parts": {
   "sensor_case": "sensor",
   "heat_insulation": "sensor",
   "seismometer": "sensor",
   "suspension_spring": "sensor",
   "seismic_mass": "sensor",
   "pickup_coil": "sensor",
   "permanent_magnet": "sensor",
   "feedback_electronics": "sensor",
   "concrete": "pier",
   "leveling_feet": "pier",
   "accelerometer": "pier",
   "solar_panels": "power",
   "battery": "power",
   "data_acquisition_system": "logger",
   "gps": "logger",
   "sd_card_slot": "logger",
   "microcontroller": "logger",
   "wifi": "logger",
   "antenna": "logger",
   "touchscreen": "logger"
  }
 },
 "digital_camera": {
  "h": 75,
  "zones": [
   [
    "lens",
    "Lens",
    "round",
    2.0,
    2.0,
    34.0,
    71.0
   ],
   [
    "body",
    "Camera body",
    "rect",
    38.0,
    2.0,
    60.0,
    40.0
   ],
   [
    "top",
    "Top and back controls",
    "rect",
    38.0,
    44.0,
    60.0,
    29.0
   ]
  ],
  "parts": {
   "lens": "lens",
   "focus_motor": "lens",
   "iris_diaphragm": "lens",
   "stabilizer_unit": "lens",
   "gyroscope": "lens",
   "autofocus_sensor": "lens",
   "camera_body": "body",
   "focal_plane_shutter": "body",
   "image_sensor": "body",
   "image_processor": "body",
   "microcontroller": "body",
   "firmware_standard": "body",
   "sd_card_slot": "body",
   "battery": "body",
   "power_management": "body",
   "touchscreen": "top",
   "electronic_viewfinder": "top",
   "push_button": "top",
   "mode_dial": "top",
   "flash_unit": "top",
   "ambient_light_sensor": "top",
   "microphone": "top",
   "wifi": "top",
   "usb_port": "top"
  }
 },
 "gramophone": {
  "h": 75,
  "zones": [
   [
    "top",
    "Turntable and arm",
    "rect",
    2.0,
    2.0,
    62.0,
    40.0
   ],
   [
    "sound",
    "Soundbox",
    "round",
    66.0,
    2.0,
    32.0,
    40.0
   ],
   [
    "motor",
    "Spring motor",
    "rect",
    2.0,
    44.0,
    62.0,
    29.0
   ],
   [
    "cab",
    "Cabinet and horn",
    "rect",
    66.0,
    44.0,
    32.0,
    29.0
   ]
  ],
  "parts": {
   "turntable": "top",
   "turntable_felt": "top",
   "record_disc": "top",
   "turntable_spindle": "top",
   "tonearm_base": "top",
   "tonearm": "top",
   "soundbox": "sound",
   "diaphragm_gasket": "sound",
   "mica_diaphragm": "sound",
   "stylus_bar": "sound",
   "steel_needle": "sound",
   "motor_board": "motor",
   "winding_crank": "motor",
   "winding_ratchet": "motor",
   "mainspring": "motor",
   "gear_train": "motor",
   "centrifugal_governor": "motor",
   "speed_control": "motor",
   "turntable_brake": "motor",
   "gramophone_cabinet": "cab",
   "speaker_horn": "cab"
  }
 }
};
