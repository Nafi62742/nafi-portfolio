# Career Switch Plan: Software Developer → IoT & Cloud Engineer

**Duration:** 12 weeks, from Monday 4 January 2027 to Sunday 28 March 2027
**Time budget:** about 10 hours a week: 1 hour each weekday and a 5-hour weekend block
**Goal:** a product-quality IoT system (firmware, cloud and phone app), an updated CV and portfolio, and active applications

- **Weeks 1–4, test month:** build an ESP32 sensor station and refresh your C
- **End of week 4:** decide whether to continue. If not, switch to the Data Engineering plan
- **Weeks 5–12:** turn the station into a product, then apply

---

## Why IoT & Cloud

- **Your degree covered microcontrollers and digital logic, and you enjoy electronics.** That is the hard part of embedded, and you already have it.
- **You already know two of the three layers.** IoT is device + phone app + cloud. You know Flutter (the app) and AWS (the cloud), so you only need to learn the firmware layer.
- **AI is replacing less of it, and fewer people compete for it.** Firmware runs on real hardware, and most developers avoid hardware.
- **Health tech fits.** Wearables and patient monitoring match your work on Mamorun 99, Medishop and Koyama Shokai.

---

## Before 4 January: setup

- [ ] Create a personal AWS account. Set a **budget alert at $10** before doing anything else.
- [ ] Create a public GitHub repo called sensor-station.
- [ ] Put a recurring 1-hour slot in your calendar for weekdays, plus one weekend block.

**Shopping list (roughly $20–35 in total):**

- [ ] ESP32 dev board (ESP32-DevKitC or ESP32-S3)
- [ ] BME280 sensor (temperature, humidity and pressure, on I2C)
- [ ] Capacitive soil moisture sensor (not the resistive type, which corrodes)
- [ ] Rain sensor module
- [ ] Breadboard and jumper wires
- [ ] 18650 battery, holder and TP4056 charging board
- [ ] Multimeter (if you don't have one)
- [ ] 8-channel USB logic analyser (cheap clones are fine; needed from week 6)

---

## Weeks 1–4: test month

| Week | Weekdays (5 × 1h): C refresher | Weekend (5h): build | Done when |
|---|---|---|---|
| 1 (4 Jan) | Pointers, arrays, structs, memory (stack vs heap) | Set up the ESP32, blink an LED, print to serial, read the BME280 over I2C | Temperature prints to serial every 5 seconds |
| 2 (11 Jan) | Bit manipulation, volatile, fixed-width types (uint8_t etc.) | Add soil moisture and rain sensors, calibrate them dry and wet | All 3 sensors give sensible readings |
| 3 (18 Jan) | Interrupts, timers, how I2C, SPI and UART work | Connect to Wi-Fi and send readings to API Gateway → Lambda → DynamoDB (as on Ginsen) | Readings appear in DynamoDB |
| 4 (25 Jan) | Read the ESP32 datasheet's power section, deep sleep | Put it on battery with deep sleep, run it outdoors for several days, fix what breaks | 3+ days of real data in the cloud |

**Week 2, outside the plan:** tell your lead at XORGeek that you want more backend or device work, and point to Ginsen as proof. A paid internal move is the fastest way to switch.

### Decision at the end of week 4

Answer honestly:

- [ ] I looked forward to the weekend build sessions
- [ ] Debugging the hardware felt like a puzzle, not a chore
- [ ] I want to know how to make it better (lower power, a proper case, a PCB)

**Three ticks → continue with weeks 5–12 below.** One or none → switch to the Data Engineering plan, starting 1 February. Two ticks: pick the one you'd rather explain in an interview.

---

## Weeks 5–12: build the product

Turn the test-month station into a product-quality IoT system.

```
ESP32 (ESP-IDF + FreeRTOS, C)
  ├─ BLE ──→ Flutter app: Wi-Fi setup + live readings
  └─ MQTT/TLS ──→ AWS IoT Core ──→ IoT rule ──→ S3 / DynamoDB ──→ dashboard
OTA firmware updates · deep sleep · watchdog
```

| Week | Goal | Done when |
|---|---|---|
| 5 (1 Feb) | Move from Arduino to **ESP-IDF**, Espressif's official framework. Learn FreeRTOS tasks, queues and timers | One task reads sensors and another sends data, linked by a queue |
| 6 (8 Feb) | Write your own I2C driver code from the BME280 datasheet instead of using a library. Use the logic analyser to watch the bus | Driver works, and you can explain every register you set |
| 7 (15 Feb) | **AWS IoT Core:** X.509 certificates, MQTT over TLS, device shadow, an IoT rule that writes to S3 | The device publishes securely, and the data lands in S3 |
| 8 (22 Feb) | **Low power:** measure current with the multimeter in active and sleep modes, then optimise | Battery life estimate in the README, with measurements |
| 9 (1 Mar) | **Reliability:** OTA firmware updates, watchdog timer, reconnect and retry, buffering readings while offline | You can update the firmware remotely, and it survives a Wi-Fi outage |
| 10 (8 Mar) | **Flutter companion app:** BLE scan, send Wi-Fi details to the device, show live readings | Phone sets up a fresh device without code changes |
| 11 (15 Mar) | Dashboard (Athena + QuickSight, or Streamlit). Write the README. Optional: design a simple PCB in KiCad | README is complete (see the checklist below) |
| 12 (22 Mar) | CV: "Software Engineer (IoT & Cloud)". Put the project at the top of your portfolio with photos. LinkedIn post with a short video of the device | 10 applications sent |

**README checklist (recruiters read it more than the code):**

- [ ] Photo of the device and a wiring diagram
- [ ] Architecture diagram
- [ ] Measured power numbers and battery life estimate
- [ ] How to flash, set up and run it
- [ ] Screenshot of the app and the dashboard

**No certificate needed.** Embedded hiring is driven by projects, not certificates. A working device with clean firmware, measured power numbers and a good README is the proof.

---

## Applying

From week 9 onward, apply to 5 roles a week.

- **Target titles:** IoT Developer, IoT Cloud Engineer, Embedded Software Engineer (junior), Firmware Engineer (junior), Flutter + BLE developer
- **Priority:** health-tech devices, smart agriculture, industrial IoT
- **Your pitch:** "I ship the whole system: the firmware, the cloud backend and the phone app."

---

## Rules to keep it on track

- **Falling behind?** Cut the optional extras first: PCB, dashboard polish. Never cut the firmware weeks (5–9).
- **Missed a week?** Don't try to catch up. Shift the whole plan by a week.
- **Sunday check-in (10 minutes):** did I hit this week's "Done when"? If not, why not?

## Weekly log

| Week | Hours spent | Done when met? | Note |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |
| 11 | | | |
| 12 | | | |

---

## Decision point after week 12

- **Interviews coming in?** Keep going: learn embedded Linux basics and build a second device project.
- **No responses?** Review your CV against 5 real job ads and adjust your targeting.
- **Moving abroad soon?** Add language study (German for Hildesheim) and research that country's job market. In Germany, many embedded roles are in automotive, which has been cutting jobs, so IoT, medical devices and industrial automation are better targets.
