# 🌐 Networks I — Course Outline & Study Guide

> **Academic Program:** Institute of Technology of Cambodia (ITC) — Faculty of Information and Communication Technology (GIC)  
> **Level / Term:** Year 4, Semester 1 (I4-GIC-S1)  
> **Curriculum Alignment:** Cisco Networking Academy — CCNA: *Introduction to Networks* (ITN v7.0)  
> **Course Directory:** `Networks I/`  

---

## 📑 Table of Contents

1. [Course Overview](#-course-overview)
2. [Module Roadmap & Summary Table](#-module-roadmap--summary-table)
3. [Detailed Module Breakdown](#-detailed-module-breakdown)
   - [Module 1: Networking Today](#module-1-networking-today)
   - [Module 2: Basic Switch and End Device Configuration](#module-2-basic-switch-and-end-device-configuration)
   - [Module 3: Protocols and Models](#module-3-protocols-and-models)
   - [Module 4: Physical Layer](#module-4-physical-layer)
   - [Module 5: Number Systems](#module-5-number-systems)
   - [Module 6: Data Link Layer](#module-6-data-link-layer)
   - [Module 7: Ethernet Switching](#module-7-ethernet-switching)
   - [Module 8: Network Layer](#module-8-network-layer)
4. [OSI & TCP/IP Layer Reference](#-osi--tcpip-layer-reference)
5. [Cisco IOS Command Quick Reference](#-cisco-ios-command-quick-reference)
6. [Hands-On Labs & Packet Tracer Checklist](#-hands-on-labs--packet-tracer-checklist)
7. [Recommended Software & Tools](#-recommended-software--tools)

---

## 📘 Course Overview

**Networks I** introduces the architecture, structure, functions, components, and models of the Internet and computer networks. The course progresses through the lower layers of the OSI and TCP/IP models—from the physical transmission media and number systems, through data link framing and Layer 2 switching, up to Layer 3 network routing and IP addressing.

### Key Learning Outcomes
- Understand how modern networks operate, their architectures, topologies, and basic security considerations.
- Configure and secure Cisco network switches and end devices using the Cisco IOS Command-Line Interface (CLI).
- Explain network protocols, standards, and the encapsulation/de-encapsulation flow across OSI and TCP/IP models.
- Differentiate network transmission media (copper UTP/STP, fiber optic, and wireless) and their physical constraints.
- Master binary, decimal, and hexadecimal number conversions essential for IPv4 and IPv6 addressing.
- Analyze Ethernet framing, MAC address resolution, switch forwarding mechanisms, and MAC address tables.
- Examine IPv4 and IPv6 packet structures, host routing decisions, and default gateway operations.

---

## 🗺️ Module Roadmap & Summary Table

| Module | Title | Primary Focus | Slides | PDF Slide Deck |
| :---: | :--- | :--- | :---: | :--- |
| **01** | **Networking Today** | Network components, representations, LANs/WANs, trends, and security | 61 | [📄 ITN_Module_1.pdf](M1-Network%20Today/ITN_Module_1.pdf) |
| **02** | **Basic Switch & End Device Config** | Cisco IOS CLI navigation, basic security, SVI configuration, and connectivity verification | 62 | [📄 ITN_Module_2.pdf](M2-Basic%20Switch%20and%20End%20Device%20Configure/ITN_Module_2.pdf) |
| **03** | **Protocols and Models** | Communication rules, protocol suites, OSI vs. TCP/IP models, and data encapsulation | 66 | [📄 ITN_Module_3.pdf](M3-Protocols%20and%20Models/ITN_Module_3.pdf) |
| **04** | **Physical Layer** | Physical media (Copper, UTP, Fiber, Wireless), signaling, encoding, and cabling standards | 45 | [📄 ITN_Module_4.pdf](M4-Protocols%20and%20Models/ITN_Module_4.pdf) |
| **05** | **Number Systems** | Positional notation, Decimal-to-Binary, Binary-to-Decimal, and Hexadecimal conversions | 23 | [📄 ITN_Module_5.pdf](M5-Numbers%20Systems/ITN_Module_5.pdf) |
| **06** | **Data Link Layer** | Media Access Control (MAC), LLC, physical/logical topologies, CSMA/CD, CSMA/CA, and frame structure | 27 | [📄 ITN_Module_6.pdf](M6-Data%20Link%20Layer/ITN_Module_6.pdf) |
| **07** | **Ethernet Switching** | Ethernet frame format, MAC addresses, switch MAC table operations, and frame forwarding methods | 39 | [📄 ITN_Module_7.pdf](M7-Ethernet%20Switching/ITN_Module_7.pdf) |
| **08** | **Network Layer** | IPv4 & IPv6 packet headers, host routing decisions, default gateways, and router routing tables | 41 | [📄 ITN_Module_8.pdf](M8-Network%20Layer/ITN_Module_8.pdf) |

---

## 🔍 Detailed Module Breakdown

### Module 1: Networking Today
* **PDF File:** [ITN_Module_1.pdf](M1-Network%20Today/ITN_Module_1.pdf) (61 slides)
* **Module Objective:** Explain the advances in modern technologies and how networks support human communication, global collaboration, and business operations.

#### Topics & Learning Objectives
* **1.1 Networks Affect Our Lives:** Impact of network connectivity on everyday life, global collaboration, and learning.
* **1.2 Network Components:**
  * **End Devices (Hosts):** Clients and servers; peer-to-peer (P2P) networking vs. client-server models.
  * **Intermediary Devices:** Switches, wireless access points (APs), routers, firewalls, and their roles in regenerating and directing data.
  * **Network Media:** Copper cables, fiber-optic cables, and wireless electromagnetic transmission.
* **1.3 Network Representations and Topologies:**
  * Standard Cisco iconography for hosts, switches, routers, and media.
  * **Physical Topology Diagrams:** Cable installation, physical port locations, and room/rack layouts.
  * **Logical Topology Diagrams:** IP addressing schemes, VLAN designations, and logical pathways.
* **1.4 Common Types of Networks:**
  * Classification by geographical size: Local Area Network (LAN), Wide Area Network (WAN), WLAN, SAN, CAN, MAN.
  * The Internet (world-wide network of networks), Intranets (private internal), and Extranets (controlled access for partners/vendors).
* **1.5 Internet Connections:**
  * Home/Small Office: Cable broadband, DSL (Digital Subscriber Line), Cellular (4G/5G), Satellite, Dial-up telephone.
  * Enterprise/Business: Dedicated Leased Lines (T1/E1, T3/E3), Metro Ethernet, Business DSL, Satellite.
* **1.6 Reliable Networks:**
  * The four foundational pillars: **Fault Tolerance** (redundancy), **Scalability** (growth without performance loss), **Quality of Service (QoS)** (traffic prioritization), and **Security** (Confidentiality, Integrity, Availability - CIA).
* **1.7 Network Trends:**
  * Bring Your Own Device (BYOD), online collaboration platforms (Cisco WebEx, Zoom), video communication, cloud computing (Private, Public, Hybrid, Community clouds).
  * Smart home technology, Powerline networking (HomePlug standard), and Wireless Internet Service Providers (WISP).
* **1.8 Network Security:**
  * Threats: Viruses, worms, Trojan horses, spyware, zero-day attacks, denial of service (DoS/DDoS), data intercept, identity theft.
  * Solutions: Antivirus/antispyware, stateful firewalls, Access Control Lists (ACLs), Intrusion Prevention Systems (IPS), Virtual Private Networks (VPNs).
* **1.9 The IT Professional:**
  * Cisco Certified Network Associate (CCNA) certification path, Cisco Networking Academy learning ecosystem, and career paths.

#### Practical Activities & Labs
* **Video:** *The Cisco Networking Academy Learning Experience*
* **Video:** *Download and Install Cisco Packet Tracer*
* **Video:** *Getting Started in Cisco Packet Tracer*
* **Packet Tracer:** *Network Representation* (Navigating topologies, identifying device icons and media types)
* **Lab:** *Researching IT and Networking Job Opportunities*

---

### Module 2: Basic Switch and End Device Configuration
* **PDF File:** [ITN_Module_2.pdf](M2-Basic%20Switch%20and%20End%20Device%20Configure/ITN_Module_2.pdf) (62 slides)
* **Module Objective:** Implement initial settings including passwords, IP addressing, and default gateway parameters on a network switch and end devices.

#### Topics & Learning Objectives
* **2.1 Cisco IOS Access:**
  * Operating systems: Firmware vs. Cisco IOS (Internetwork Operating System).
  * Methods of access: Console port (out-of-band management with rollover/console cable), Secure Shell (SSH - in-band encrypted), Telnet (in-band plaintext/insecure), and AUX port.
  * Terminal emulation applications: PuTTY, Tera Term, SecureCRT.
* **2.2 IOS Navigation:**
  * Hierarchical command modes:
    * **User EXEC Mode** (`Switch>`): Limited basic monitoring and view-only commands.
    * **Privileged EXEC Mode** (`Switch#`): Full execution access, debugging, configuration export.
    * **Global Configuration Mode** (`Switch(config)#`): System-wide configurations.
    * **Sub-Configuration Modes:** Line configuration (`Switch(config-line)#`), Interface configuration (`Switch(config-if)#`), VLAN configuration.
* **2.3 The Command Structure:**
  * Command syntax: `Prompt` + `Command` + `Space` + `Keyword / Argument`.
  * Context-Sensitive Help (`?`), auto-completion with `Tab`, error syntax indicators (`^`).
  * Shortcut hotkeys: `Ctrl+C` (cancel command/interrupt), `Ctrl+Z` (return to privileged mode), `Up Arrow` (history buffer).
* **2.4 Basic Device Configuration:**
  * Setting device hostname (`hostname <name>`).
  * Securing Privileged EXEC mode (`enable secret <password>`).
  * Securing User EXEC access via Console (`line console 0` -> `password <pass>` -> `login`).
  * Securing remote access via VTY lines (`line vty 0 15` -> `password <pass>` -> `login`).
  * Encrypting plaintext passwords in configuration files (`service password-encryption`).
  * Configuring legal notification banners (`banner motd # Authorized Access Only! #`).
* **2.5 Save Configurations:**
  * Primary configuration files:
    * `running-config`: Stored in volatile RAM (lost upon reboot).
    * `startup-config`: Stored in non-volatile NVRAM (persists across reboots).
  * Command to save: `copy running-config startup-config` (or `write memory`).
  * Discarding unwanted changes: `reload` or `erase startup-config`.
  * Backing up and restoring configurations via text files and terminal logging.
* **2.6 Ports and Addresses:**
  * IP addresses, subnet masks, default gateway roles.
  * Ethernet physical interfaces: FastEthernet (100 Mbps), GigabitEthernet (1 Gbps).
* **2.7 Configure IP Addressing:**
  * Static IPv4 assignment vs. Dynamic Host Configuration Protocol (DHCP) on end devices.
  * Switch management interface configuration via Switch Virtual Interface (SVI):
    * `interface vlan 1` -> `ip address <ip> <subnet-mask>` -> `no shutdown`.
    * Configuring the switch default gateway: `ip default-gateway <ip>`.
* **2.8 Verify Connectivity:**
  * Testing Layer 3 reachability using `ping <ip-address>`.

#### Practical Activities & Labs
* **Packet Tracer:** *Navigate the IOS*
* **Lab:** *Navigate the IOS by Using Tera Term for Console Access*
* **Packet Tracer:** *Configure Initial Switch Settings*
* **Packet Tracer:** *Implement Basic Connectivity*

---

### Module 3: Protocols and Models
* **PDF File:** [ITN_Module_3.pdf](M3-Protocols and Models/ITN_Module_3.pdf) (66 slides)
* **Module Objective:** Explain how network protocols enable devices to access local and remote network resources.

#### Topics & Learning Objectives
* **3.1 The Rules of Communication:**
  * Communication requirements: Identified sender and receiver, common language and grammar, speed and timing of delivery, confirmation/acknowledgment requirements.
  * Message Encoding, Formatting, and Encapsulation.
  * Message Size: Segmenting large data streams into manageable chunks.
  * Message Timing: Flow control, response timeout, and access methods.
  * Message Delivery Options: **Unicast** (one-to-one), **Multicast** (one-to-many selected), **Broadcast** (one-to-all).
* **3.2 Protocols:**
  * Protocol functions: Addressing, reliability, flow control, sequencing, error detection, and application interface.
  * Interaction between protocols: Network layer, transport layer, and application layer working cooperatively.
* **3.3 Protocol Suites:**
  * Evolution of suites: TCP/IP, OSI suite, AppleTalk, Novell NetWare.
  * The TCP/IP Protocol Suite:
    * *Application:* HTTP, DNS, DHCP, FTP, SMTP, POP3, IMAP.
    * *Transport:* TCP, UDP.
    * *Internet:* IPv4, IPv6, ICMPv4, ICMPv6, ARP, routing protocols (OSPF, BGP).
    * *Network Access:* Ethernet, WLAN, PPP, Frame Relay.
* **3.4 Standards Organizations:**
  * The importance of vendor-neutral open standards for interoperability.
  * Internet Governance: Internet Society (ISOC), Internet Architecture Board (IAB), Internet Engineering Task Force (IETF), Internet Research Task Force (IRTF), ICANN, IANA.
  * Electronic and Telecom Standards: IEEE (802.3 Ethernet, 802.11 Wi-Fi), ISO, ITU-T, TIA, EIA.
* **3.5 Reference Models:**
  * **OSI 7-Layer Reference Model:** Application (L7), Presentation (L6), Session (L5), Transport (L4), Network (L3), Data Link (L2), Physical (L1).
  * **TCP/IP 4-Layer Architecture Model:** Application, Transport, Internet, Network Access.
  * Comparing OSI and TCP/IP models: Layer mapping and conceptual differences.
* **3.6 Data Encapsulation:**
  * Segmentation benefits: Multiplexing multiple conversations, increased efficiency and reliability.
  * **Protocol Data Units (PDUs):**
    * Layer 7-5: Data
    * Layer 4: **Segment** (adds Source/Destination Port numbers)
    * Layer 3: **Packet** (adds Source/Destination IP addresses)
    * Layer 2: **Frame** (adds Source/Destination Physical MAC addresses + Trailer FCS)
    * Layer 1: **Bits** (physical media signaling)
  * The De-encapsulation process when data is received.
* **3.7 Data Access:**
  * Layer 3 Logical Addresses (Source IP, Destination IP) vs. Layer 2 Physical Addresses (Source MAC, Destination MAC).
  * Communicating on the **same local network**: Direct MAC address resolution via ARP.
  * Communicating to a **remote network**: Destination IP remains the final host; Destination MAC is set to the **Default Gateway** (router interface).

#### Practical Activities & Labs
* **Lab:** *Researching Networking Standards*
* **Packet Tracer:** *Investigate the TCP/IP and OSI Models in Action*
* **Lab:** *Install Wireshark*
* **Lab:** *Use Wireshark to View Network Traffic*

---

### Module 4: Physical Layer
* **PDF File:** [ITN_Module_4.pdf](M4-Protocols and Models/ITN_Module_4.pdf) (45 slides)
  *(Note: Stored in directory `M4-Protocols and Models`)*
* **Module Objective:** Explain how physical layer protocols, services, and network media support communications across data networks.

#### Topics & Learning Objectives
* **4.1 Purpose of the Physical Layer:**
  * Role of Layer 1: Encoding binary digits (`0`s and `1`s) into physical signals and transmitting them across local media.
  * Physical connections: Network Interface Cards (NICs), physical transceivers, and media types.
* **4.2 Physical Layer Characteristics:**
  * Physical Layer Standards: Governed by ISO, TIA/EIA, ITU-T, ANSI, IEEE.
  * Functional components: Physical hardware, encoding schemes (Manchester, Non-Return to Zero - NRZ, 4B/5B, 8B/10B), and signaling methods (electrical voltage, light pulses, RF modulation).
  * Metrics:
    * **Bandwidth:** Theoretical maximum capacity of a medium (bps, Kbps, Mbps, Gbps).
    * **Throughput:** Actual measure of transfer over a given period.
    * **Goodput:** Usable application data transferred (Throughput minus protocol overhead and retransmissions).
    * **Latency:** Delay time for data to travel from origin to destination.
* **4.3 Copper Cabling:**
  * Inherent physical challenges: Signal attenuation (loss over distance), Electromagnetic Interference (EMI), Radio Frequency Interference (RFI), and Crosstalk.
  * Copper media types:
    * **Unshielded Twisted-Pair (UTP):** Most common LAN cabling; relies on cancellation via twisted pairs.
    * **Shielded Twisted-Pair (STP):** Outer foil/braided shielding provides greater noise protection; requires proper grounding.
    * **Coaxial Cable:** Central copper conductor, dielectric insulator, woven copper braid, and plastic jacket (used in cable Internet and legacy networks).
* **4.4 UTP Cabling:**
  * Standards and ratings: Category 3 (Voice), Category 5 / 5e (100 Mbps - 1 Gbps), Category 6 (1 - 10 Gbps up to 55m), Category 6a (10 Gbps up to 100m).
  * Connectors: RJ-45 plug and jack.
  * Wiring Standards (TIA/EIA-568):
    * **T568A Pinout:** White/Green, Green, White/Orange, Blue, White/Blue, Orange, White/Brown, Brown.
    * **T568B Pinout:** White/Orange, Orange, White/Green, Blue, White/Blue, Green, White/Brown, Brown.
  * Cable types:
    * **Straight-Through:** T568A-to-T568A or T568B-to-T568B (connects dissimilar devices: Host-to-Switch, Switch-to-Router).
    * **Crossover:** T568A-to-T568B (connects like devices: Switch-to-Switch, Host-to-Host; largely superseded by Auto-MDIX).
* **4.5 Fiber-Optic Cabling:**
  * Advantages over copper: Complete immunity to EMI/RFI, dramatically lower attenuation, higher bandwidth, longer distance reach.
  * Cable Construction: Core (glass/plastic), Cladding (refracts light back into core), Buffer/Jacket.
  * Types of fiber:
    * **Single-Mode Fiber (SMF):** Small core (~9 microns), laser light source, single ray path, long-distance telco and backbone connections.
    * **Multi-Mode Fiber (MMF):** Larger core (50–62.5 microns), LED light source, multiple ray paths, modal dispersion limits distance; common in enterprise LANs/data centers.
  * Common connectors: ST (Straight-Tip), SC (Subscriber Connector), LC (Lucent Connector), Duplex LC.
* **4.6 Wireless Media:**
  * Transmission via radio frequencies (RF) and microwaves; challenges include coverage area, interference, security vulnerability, and shared medium contention.
  * Wireless Standards:
    * **IEEE 802.11 (Wi-Fi):** Wireless Local Area Network.
    * **IEEE 802.15 (Bluetooth):** Wireless Personal Area Network (WPAN).
    * **IEEE 802.16 (WiMAX):** Broadband wireless access.
    * **Zigbee / Z-Wave:** Low-data rate IoT device networks.
  * Wireless LAN Hardware: Wireless Access Points (APs) and Wireless NIC adapters.

#### Practical Activities & Labs
* **Packet Tracer:** *Connect a Wired and Wireless LAN*
* **Lab:** *View Wired and Wireless NIC Information*
* **Packet Tracer:** *Connect the Physical Layer*

---

### Module 5: Number Systems
* **PDF File:** [ITN_Module_5.pdf](M5-Numbers Systems/ITN_Module_5.pdf) (23 slides)
* **Module Objective:** Calculate numbers between decimal, binary, and hexadecimal systems to build the mathematical foundation for IPv4 and IPv6 addressing.

#### Topics & Learning Objectives
* **5.1 Binary Number System:**
  * Base-2 positional notation: Using only digits `0` and `1`.
  * Byte weighting values (8-bit octet): $2^7=128$, $2^6=64$, $2^5=32$, $2^4=16$, $2^3=8$, $2^2=4$, $2^1=2$, $2^0=1$.
  * Conversion techniques:
    * **Binary to Decimal:** Summing active bit position values (e.g., `11000000` $\rightarrow 128 + 64 = 192$).
    * **Decimal to Binary:** Successive subtraction of power-of-two positional values.
  * Application: IPv4 addresses representation in dotted-decimal format (e.g., `192.168.1.1` $\leftrightarrow$ `11000000.10101000.00000001.00000001`).
* **5.2 Hexadecimal Number System:**
  * Base-16 numbering system: Digits `0` through `9` and letters `A` through `F` ($A=10, B=11, C=12, D=13, E=14, F=15$).
  * Grouping 4 binary bits into 1 hexadecimal digit (a 4-bit nibble).
  * Conversion methods:
    * Decimal to Hexadecimal and Hexadecimal to Decimal.
    * Binary to Hexadecimal (splitting bytes into 4-bit groups, e.g., `1101 0110` $\rightarrow$ `D6`).
  * Application: MAC addresses (48 bits / 12 hex digits) and IPv6 addresses (128 bits / 32 hex digits grouped into 8 hextets).

#### Practical Activities & Videos
* **Video:** *Convert Between Binary and Decimal Numbering Systems*
* **Video:** *Converting Between Hexadecimal and Decimal Systems*
* **Interactive Exercises:** Binary and Hexadecimal conversion drill exercises.

---

### Module 6: Data Link Layer
* **PDF File:** [ITN_Module_6.pdf](M6-Data Link Layer/ITN_Module_6.pdf) (27 slides)
* **Module Objective:** Explain how Media Access Control (MAC) in the data link layer supports communication across local network media.

#### Topics & Learning Objectives
* **6.1 Purpose of the Data Link Layer:**
  * Role of Layer 2: Bridging software applications/network protocols and physical hardware media.
  * IEEE 802 LAN/MAN Sublayers:
    * **Logical Link Control (LLC - IEEE 802.2):** Communicates with the Network layer (Layer 3) above; identifies which network layer protocol is encapsulated.
    * **Media Access Control (MAC - IEEE 802.3 / 802.11):** Communicates with the Physical layer (Layer 1) below; handles data encapsulation and media access control.
* **6.2 Topologies & Media Access:**
  * **Physical Topologies:** Actual hardware layout, cabling pathways, and equipment placement.
  * **Logical Topologies:** Virtual data paths, addressing, and transmission methods.
  * WAN Topologies: Point-to-Point (direct link), Hub and Spoke (star WAN), Full/Partial Mesh.
  * LAN Topologies: Star topology, Extended Star (hierarchical), Legacy Bus, and Legacy Ring.
  * Duplex Modes:
    * **Half-Duplex:** Both devices can send and receive, but only one direction at a time (e.g., legacy hub-based Ethernet, walkie-talkies).
    * **Full-Duplex:** Both devices can transmit and receive simultaneously (modern switched Ethernet).
  * Media Access Control Methods:
    * **Contention-Based Access:** Devices compete for the medium.
      * *CSMA/CD (Carrier Sense Multiple Access with Collision Detection):* Used on legacy half-duplex Ethernet; monitors bus and executes backoff algorithm upon collision.
      * *CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance):* Used on 802.11 Wi-Fi; reserves the channel before transmission.
    * **Controlled Access:** Deterministic access where each device has its allocated time slot (e.g., Token Ring).
* **6.3 Data Link Frame:**
  * Standard frame structure:
    * **Header:** Frame start indicator, addressing (source & destination physical MAC addresses), type/length field, control flags.
    * **Data:** The encapsulated Layer 3 packet.
    * **Trailer:** Frame Check Sequence (FCS) containing a Cyclic Redundancy Check (CRC) to detect bit corruption during transit.
  * Layer 2 vs. Layer 3 Addresses: Layer 2 addresses are local to the current link and change at every router hop; Layer 3 IP addresses remain constant end-to-end.

#### Practical Activities & Labs
* **Syntax Checker & Quiz:** Data Link layer frame analysis and topology comparison.

---

### Module 7: Ethernet Switching
* **PDF File:** [ITN_Module_7.pdf](M7-Ethernet Switching/ITN_Module_7.pdf) (39 slides)
* **Module Objective:** Explain how Ethernet works in a switched network, how switches build MAC address tables, and how frames are forwarded.

#### Topics & Learning Objectives
* **7.1 Ethernet Frame:**
  * Standard IEEE 802.3 Ethernet frame fields:
    * **Preamble (7 bytes) & Start Frame Delimiter / SFD (1 byte):** Clock synchronization and start-of-frame notification.
    * **Destination MAC Address (6 bytes):** Receiver physical address.
    * **Source MAC Address (6 bytes):** Sender physical address.
    * **EtherType / Length (2 bytes):** Identifies upper-layer protocol (e.g., `0x0800` for IPv4, `0x86DD` for IPv6, `0x0806` for ARP).
    * **Data / Payload (46 to 1500 bytes):** Encapsulated L3 packet.
    * **Frame Check Sequence / FCS (4 bytes):** 32-bit CRC error detection.
  * Frame Size Boundaries:
    * Minimum frame size: **64 bytes** (frames < 64 bytes are dropped as "collision fragments" or **Runt frames**).
    * Maximum standard frame size: **1518 bytes** (frames > 1518 bytes are **Giant frames** or Jumbo frames).
* **7.2 Ethernet MAC Address:**
  * 48-bit binary value expressed as 12 hexadecimal digits (e.g., `00:1A:2B:3C:4D:5E`).
  * Structure:
    * First 24 bits (3 bytes): **Organizationally Unique Identifier (OUI)** assigned by IEEE to the hardware manufacturer.
    * Last 24 bits (3 bytes): Vendor-assigned serial number.
  * Frame Transmission Types:
    * **Unicast:** Sent to a unique host NIC.
    * **Broadcast:** Sent to all hosts on the local network; MAC address is `FF-FF-FF-FF-FF-FF`.
    * **Multicast:** Sent to a group of interested hosts; IPv4 multicast MAC addresses begin with `01-00-5E`.
* **7.3 The MAC Address Table (CAM Table):**
  * Switch forwarding logic:
    1. **Learn:** Switch inspects the **Source MAC** of incoming frames; if not present in the table, it records the Source MAC and incoming port with an aging timer.
    2. **Forward / Filter:** Switch inspects the **Destination MAC**:
       * If Destination is known (in table): Forwards out only the specific mapped port.
       * If Destination is unknown: **Floods** the frame out all active ports except the ingress port.
       * If Broadcast or Multicast: Floods out all ports except the ingress port.
  * Refreshing and aging out table entries (default timer: typically 300 seconds).
* **7.4 Switch Speeds and Forwarding Methods:**
  * Frame forwarding switching methods:
    * **Store-and-Forward:** Receives the entire frame, computes the CRC/FCS to ensure zero errors, then forwards. Guarantees high error-free reliability. (Required for QoS).
    * **Cut-Through:** Forwards the frame immediately after reading the destination address.
      * *Fast-Forward Switching:* Lowest latency; starts forwarding immediately after reading destination MAC.
      * *Fragment-Free Switching:* Reads first 64 bytes before forwarding to filter out collision runts.
  * Memory Buffering on Switches: Port-based memory buffering vs. Shared memory buffering.
  * Port Settings: Speed (10/100/1000 Mbps), Duplex (Half/Full), and **Auto-MDIX** (automatically detects required cable pinout).

#### Practical Activities & Labs
* **Lab:** *Use Wireshark to Examine Ethernet Frames*
* **Lab:** *View Network Device MAC Addresses*
* **Video:** *MAC Address Tables on Connected Switches*
* **Video:** *Sending the Frame to the Default Gateway*
* **Lab:** *View the Switch MAC Address Table* (`show mac address-table`)

---

### Module 8: Network Layer
* **PDF File:** [ITN_Module_8.pdf](M8-Network Layer/ITN_Module_8.pdf) (41 slides)
* **Module Objective:** Explain how the network layer uses IP protocols for reliable communications, how packets are formatted, and how hosts and routers make forwarding decisions.

#### Topics & Learning Objectives
* **8.1 Network Layer Characteristics:**
  * Core operations: Addressing end devices, Encapsulation, Routing, and De-encapsulation.
  * Fundamental Characteristics of IP (IPv4 and IPv6):
    * **Connectionless:** No dedicated connection is established before transmitting; receiver does not pre-acknowledge sender.
    * **Best Effort:** Delivery is not guaranteed; IP provides no native retransmission or error recovery (delegated to Layer 4 TCP).
    * **Media Independent:** Operates independently of the underlying physical transmission media.
  * Maximum Transmission Unit (MTU): Determined by Layer 2 data link; triggers IP fragmentation if packet size exceeds MTU.
* **8.2 IPv4 Packet:**
  * Major header fields (Minimum 20 bytes up to 60 bytes with options):
    * **Version (4 bits):** Identifies packet format as IPv4 (`0100`).
    * **Internet Header Length / IHL (4 bits):** Length of IP header in 32-bit words.
    * **Differentiated Services / DS (8 bits):** QoS classification (DSCP and ECN).
    * **Total Length (16 bits):** Entire packet length (header + payload).
    * **Identification, Flags, Fragment Offset:** Manages packet fragmentation and reassembly.
    * **Time to Live / TTL (8 bits):** Hop counter decremented by 1 at each router; prevents packets from looping infinitely (discards packet with ICMP Time Exceeded when TTL reaches 0).
    * **Protocol (8 bits):** Identifies encapsulated L4 protocol (`6` = TCP, `17` = UDP, `1` = ICMP).
    * **Header Checksum (16 bits):** Detects corruption in the IPv4 header only.
    * **Source IPv4 Address (32 bits):** Originating host address.
    * **Destination IPv4 Address (32 bits):** Final destination host address.
* **8.3 IPv6 Packet:**
  * Limitations driving IPv6: IPv4 address exhaustion, NAT complexity causing application limitations, lack of true end-to-end addressing.
  * IPv6 Enhancements: 128-bit address space ($3.4 \times 10^{38}$ addresses), streamlined 40-byte fixed header, eliminated checksum for faster processing, hierarchical address design.
  * IPv6 Header Fields:
    * **Version (4 bits):** Set to `0110` (6).
    * **Traffic Class (8 bits):** Equivalent to IPv4 DiffServ for QoS.
    * **Flow Label (20 bits):** Labels sequences of packets needing identical handling.
    * **Payload Length (16 bits):** Length of payload following the 40-byte fixed header.
    * **Next Header (8 bits):** Equivalent to IPv4 Protocol field; points to next protocol or Extension Header.
    * **Hop Limit (8 bits):** Replaces IPv4 TTL; decremented by 1 at each router hop.
    * **Source IPv6 Address (128 bits):** Originating IPv6 host address.
    * **Destination IPv6 Address (128 bits):** Destination IPv6 host address.
* **8.4 How a Host Routes:**
  * Host forwarding decision logic:
    1. **To Itself:** Loopback interface (`127.0.0.1` for IPv4, `::1` for IPv6).
    2. **To Local Host:** Destination is on the same local subnet (uses ARP / ICMPv6 Neighbor Discovery).
    3. **To Remote Host:** Destination is on an outside network (must forward to Default Gateway).
  * **Default Gateway:** The local router interface IP; routes packets outside the local subnet and possesses a local routing table.
  * Inspecting Host Routing Tables: Windows command `route print` or `netstat -r`.
* **8.5 Introduction to Routing:**
  * Router packet forwarding mechanics:
    1. Receives frame on ingress interface.
    2. De-encapsulates Layer 2 frame and verifies FCS.
    3. Examines destination IP address in Layer 3 header.
    4. Searches routing table for the longest prefix match.
    5. Re-encapsulates packet into new Layer 2 frame for egress link and forwards out interface.
  * Router Routing Table Entries:
    * **Directly Connected Networks (`C`):** Automatically added when interface is active (`up/up`) with an IP address.
    * **Local Interface Routes (`L`):** Specific `/32` host address of the router interface.
    * **Remote Networks:** Learned statically (`S`) configured by administrator, or dynamically (`O` for OSPF, `D` for EIGRP).
    * **Default Route (`*`):** Gateway of last resort (`0.0.0.0/0`).

#### Practical Activities & Labs
* **Video:** *Sample IPv4 Headers in Wireshark*
* **Video:** *Sample IPv6 Headers in Wireshark*
* **Video:** *IPv4 Router Routing Tables*
* **Hands-on Analysis:** Using `tracert`, `ping`, and inspecting routing tables with `netstat -r` / `show ip route`.

---

## 📊 OSI & TCP/IP Layer Reference

| OSI Layer # | OSI Layer Name | TCP/IP Layer | PDU Name | Typical Addressing / Identifiers | Common Protocols & Technologies |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **7** | **Application** | <br>**Application** | <br>Data | User data / Application semantics | HTTP, HTTPS, DNS, DHCP, FTP, SSH, SMTP |
| **6** | **Presentation** | | | Compression, Encryption, Data formatting | SSL/TLS, JPEG, GIF, MPEG, ASCII |
| **5** | **Session** | | | Dialogue & connection session state | RPC, NetBIOS, Sockets |
| **4** | **Transport** | **Transport** | **Segment** | Port numbers (Source / Destination) | TCP (connection-oriented), UDP (connectionless) |
| **3** | **Network** | **Internet** | **Packet** | Logical IP addresses (IPv4, IPv6) | IPv4, IPv6, ICMP, ARP, OSPF, BGP, EIGRP |
| **2** | **Data Link** | <br>**Network Access** | **Frame** | Physical MAC addresses (Source / Dest) | Ethernet (802.3), Wi-Fi (802.11), PPP, Switch MAC Table |
| **1** | **Physical** | | **Bits** | Voltages, light pulses, RF frequencies | Cat6 UTP, RJ-45, Single/Multi-mode Fiber, 802.11 RF |

---

## 💻 Cisco IOS Command Quick Reference

### 1. Navigation & Modes
```ios
enable                     ! Enter Privileged EXEC Mode (Prompt becomes: Switch#)
disable                    ! Exit back to User EXEC Mode (Prompt becomes: Switch>)
configure terminal         ! Enter Global Configuration Mode (Switch(config)#)
interface vlan 1           ! Enter Interface Sub-configuration Mode (Switch(config-if)#)
line console 0             ! Enter Line Sub-configuration Mode (Switch(config-line)#)
exit                       ! Move back one configuration level
end                        ! Exit directly to Privileged EXEC Mode (or Ctrl+Z)
```

### 2. Initial Switch Configuration & Passwords
```ios
hostname SW-Floor-1        ! Set unique device hostname

! Secure Privileged EXEC Mode
enable secret Class123     ! Set encrypted enable secret password

! Secure Console Port (physical access)
line console 0
 password CiscoConPass
 login
 exit

! Secure Virtual Terminal lines (SSH/Telnet access)
line vty 0 15
 password CiscoVtyPass
 login
 exit

! Encrypt all plaintext passwords in the configuration file
service password-encryption

! Configure Login Legal Banner
banner motd #
*************************************************************
* WARNING: Unauthorized access to this device is prohibited! *
*************************************************************
#
```

### 3. Switch Virtual Interface (SVI) Management IP
```ios
interface vlan 1
 ip address 192.168.1.10 255.255.255.0
 no shutdown
 exit

! Configure default gateway for remote network management
ip default-gateway 192.168.1.1
```

### 4. Configuration Saving & Maintenance
```ios
copy running-config startup-config   ! Save RAM changes into NVRAM
show running-config                  ! View active running configuration
show startup-config                  ! View startup configuration stored in NVRAM
erase startup-config                 ! Erase startup configuration
reload                               ! Reboot the device
```

### 5. Verification & Troubleshooting Commands
```ios
show ip interface brief              ! Status of interfaces (IP, Status, Protocol)
show interfaces                      ! Detailed interface statistics, duplex, speed
show mac address-table               ! View learned MAC address table entries
show version                         ! View IOS version, hardware model, uptime, config-register
ping <ip-address>                    ! Verify L3 reachability
traceroute <ip-address>              ! Trace multi-hop network path
```

---

## 🧪 Hands-On Labs & Packet Tracer Checklist

Use this checklist to track your practical lab progress throughout the semester:

- [ ] **M1 — Packet Tracer:** *Network Representation* (Explore topologies and device roles)
- [ ] **M1 — Lab:** *Researching IT and Networking Job Opportunities*
- [ ] **M2 — Packet Tracer:** *Navigate the IOS* (CLI command modes, help system, hotkeys)
- [ ] **M2 — Lab:** *Navigate the IOS by Using Tera Term for Console Access*
- [ ] **M2 — Packet Tracer:** *Configure Initial Switch Settings* (Hostname, passwords, MOTD)
- [ ] **M2 — Packet Tracer:** *Implement Basic Connectivity* (SVI IP setup, end device ping)
- [ ] **M3 — Lab:** *Researching Networking Standards* (IEEE, IETF, ISO)
- [ ] **M3 — Packet Tracer:** *Investigate TCP/IP and OSI Models in Action* (Simulation mode PDUs)
- [ ] **M3 — Lab:** *Install Wireshark & View Network Traffic* (Packet capture analysis)
- [ ] **M4 — Packet Tracer:** *Connect a Wired and Wireless LAN*
- [ ] **M4 — Lab:** *View Wired and Wireless NIC Information*
- [ ] **M4 — Packet Tracer:** *Connect the Physical Layer* (Selecting cable media types)
- [ ] **M5 — Self-Study:** *Binary, Decimal, and Hexadecimal Number Conversions Drill*
- [ ] **M7 — Lab:** *Use Wireshark to Examine Ethernet Frames*
- [ ] **M7 — Lab:** *View Network Device MAC Addresses*
- [ ] **M7 — Lab:** *View the Switch MAC Address Table on Cisco Switch*
- [ ] **M8 — Packet Tracer / Lab:** *Inspect IPv4 & IPv6 Packet Headers and Host Routing Tables*

---

## 🛠️ Recommended Software & Tools

* **Cisco Packet Tracer (v8.x+):** Essential network simulation and visualization tool used for network topology design, protocol inspection, and Cisco CLI practice.
* **Wireshark:** Industry-standard packet analyzer used to capture and inspect live network frames and protocol headers.
* **PuTTY / Tera Term:** Serial and SSH/Telnet terminal clients used to connect to real Cisco equipment via console cable.
* **Windows Terminal / Command Prompt:** Native tools for connectivity troubleshooting:
  * `ping <destination>` — Test ICMP connectivity
  * `tracert <destination>` — Trace hop-by-hop path
  * `ipconfig /all` — Display complete host NIC IP and MAC configuration
  * `netstat -r` / `route print` — Display host routing table
  * `arp -a` — View local ARP cache (IP-to-MAC resolution table)
