# Module 2: OSI & TCP/IP Model in Computer Networking

> **Course:** Networks I (I4-GIC-S1)  
> **Institution:** Institut de Technologie du Cambodge (ITC) — Department of Information and Communication Engineering (GIC)  
> **Source Material:** `Course - OSI & TCP-IP Model.pdf`

---

## Table of Contents
1. [Network Models Overview](#1-network-models-overview)
2. [The OSI 7-Layer Reference Model](#2-the-osi-7-layer-reference-model)
3. [The TCP/IP 4-Layer Model](#3-the-tcpip-4-layer-model)
4. [OSI vs. TCP/IP Comparison](#4-osi-vs-tcpip-comparison)
5. [Data Transmission, Encapsulation & Flow](#5-data-transmission-encapsulation--flow)
6. [Network Security: Encryption & Decryption](#6-network-security-encryption--decryption)
7. [Packet Analysis & Layer-by-Layer Troubleshooting](#7-packet-analysis--layer-by-layer-troubleshooting)
8. [Quick Revision Summary](#8-quick-revision-summary)

---

## 1. Network Models Overview

### 1.1 What is a Network Model?
A **network model** is a conceptual framework that defines how devices communicate and how data moves between them across a network. It standardizes communication protocols so that hardware and software from different vendors (e.g., Cisco, HP, Huawei, Microsoft, Apple) can interoperate seamlessly.

#### Core Purposes:
* **Standardization:** Establishes common rules and interfaces for networking equipment.
* **Interoperability:** Enables heterogeneous devices and operating systems to communicate.
* **Troubleshooting Reference:** Gives engineers a structured, step-by-step methodology to isolate failures.
* **Modular Design & Development:** Allows developers and hardware vendors to innovate at one layer without disrupting others.
* **Clear Separation of Functions:** Divides complex networking tasks into distinct, manageable abstractions.

---

### 1.2 Why Do We Use Layers?
Layering divides the complex process of network communication into smaller, distinct tasks. Each layer has a specific responsibility and interfaces only with the layer directly above and below it.

```mermaid
flowchart TD
    subgraph PostalAnalogy["Postal Service Analogy"]
        A1["Write the letter"] --> B1["Put in addressed envelope"]
        B1 --> C1["Post office loads truck"]
        C1 --> D1["Road carries the truck"]
    end
    subgraph NetworkLayers["Network Layers Equivalent"]
        A2["Application Layer"] --> B2["Network Layer"]
        B2 --> C2["Data Link Layer"]
        C2 --> D2["Physical Layer"]
    end
    A1 -.- A2
    B1 -.- B2
    C1 -.- C2
    D1 -.- D2
```

#### Key Benefits of Layering:
1. **Simplified Learning & Troubleshooting:** Pinpoint exact layer issues rather than diagnosing the whole system as a black box.
2. **Vendor Independence & Interoperability:** Products adhere to open global specifications.
3. **Modularity & Flexibility:** Changes to one layer do not require changes in other layers (e.g., switching between Wi-Fi and Ethernet operates seamlessly beneath the same IP protocol).

#### Memory Aids (Mnemonics for OSI Layers):
* **Top to Bottom (Layer 7 → Layer 1):**  
  > *"**A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing"*  
  *(Application, Presentation, Session, Transport, Network, Data Link, Physical)*
* **Bottom to Top (Layer 1 → Layer 7):**  
  > *"**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way"*  
  *(Physical, Data Link, Network, Transport, Session, Presentation, Application)*

---

### 1.3 High-Level Comparison: OSI vs. TCP/IP

| Feature | OSI Model | TCP/IP Model |
| :--- | :--- | :--- |
| **Full Name** | Open Systems Interconnection | Transmission Control Protocol / Internet Protocol |
| **Creator** | ISO (International Organization for Standardization) | DARPA (U.S. Department of Defense) |
| **Architecture** | 7-layer theoretical reference model | 4-layer practical networking model |
| **Role** | Educational reference, standard formulation, design | Real-world operational backbone of the Internet |

---

## 2. The OSI 7-Layer Reference Model

The OSI model categorizes networking operations into **Software Layers** (Upper layers: 7, 6, 5), the **Heart of OSI** (Layer 4), and **Hardware / Network Layers** (Lower layers: 3, 2, 1).

```mermaid
flowchart TD
    subgraph SoftwareLayers["Software Layers (End-Device Driven)"]
        L7["Layer 7: Application (User interface, Network apps)"]
        L6["Layer 6: Presentation (Encoding, Compression, Encryption)"]
        L5["Layer 5: Session (Session control, Sync checkpoints)"]
    end
    subgraph Heart["The Heart of OSI"]
        L4["Layer 4: Transport (End-to-End, Ports, Reliability)"]
    end
    subgraph HardwareLayers["Media & Routing Layers (Hardware / Infrastructure)"]
        L3["Layer 3: Network (Logical Addressing, IP Routing)"]
        L2["Layer 2: Data Link (Framing, MAC Addressing, Error Detection)"]
        L1["Layer 1: Physical (Raw Bits, Signals, Cables, Transceivers)"]
    end
    L7 --> L6 --> L5 --> L4 --> L3 --> L2 --> L1
```

---

### Layer-by-Layer Detailed Breakdown

#### Layer 7: Application Layer
* **Role:** Serves as the user-facing interface between end applications and network services.
* **Core Functions:** Initiates communication requests, handles protocols used by user software (web browsers, email clients, file sharing tools).
* **Protocols:** HTTP, HTTPS, DNS, SMTP, FTP, DHCP, POP3/IMAP, SSH, Telnet.

#### Layer 6: Presentation Layer
* **Role:** Translates data between the Application layer format and the network transmission format.
* **Core Functions:**
  * **Data formatting & translation:** Character encoding (ASCII, UTF-8), multimedia formats (JPEG, PNG, MP3, MPEG).
  * **Data compression:** Reduces the size of transmitted data.
  * **Encryption and Decryption:** Protects data payloads (e.g., TLS/SSL operations often reside here).

#### Layer 5: Session Layer
* **Role:** Establishes, manages, and terminates connections ("sessions") between applications on different hosts.
* **Core Functions:**
  * Dialog control (simplex, half-duplex, or full-duplex session coordination).
  * Synchronization checkpoints (allows resuming an interrupted file transfer without restarting from scratch).
  * Recovery from failure and graceful session teardown.
* **Protocols/APIs:** RPC (Remote Procedure Call), NetBIOS, SIP, named pipes.

#### Layer 4: Transport Layer (Heart of OSI)
* **Role:** Manages end-to-end communication between application processes on source and destination hosts.
* **Core Functions:**
  * **Port addressing:** Uses port numbers to distinguish concurrent processes/services on the same host.
  * **Segmentation & Reassembly:** Splits data into segments and reconstructs them at destination.
  * **Flow Control & Congestion Control:** Matches transmission rate to receiver capacity.
  * **Error recovery & Sequencing:** (in TCP) Re-orders out-of-order segments and retransmits lost packets.
* **Protocols:** TCP, UDP, SCTP.

#### Layer 3: Network Layer
* **Role:** Manages logical addressing and routes data packets across multiple networks and subnets.
* **Core Functions:**
  * **Logical Addressing:** Assigns unique hierarchical IP addresses.
  * **Routing:** Determines the optimal end-to-end delivery path across routers.
  * **Fragmentation:** Splits packets if they exceed downstream Maximum Transmission Unit (MTU).
* **Protocols:** IPv4, IPv6, ICMP, ARP (operates at L2/L3 boundary), OSPF, BGP, IPsec.
* **Key Devices:** Routers, Layer 3 Switches.

#### Layer 2: Data Link Layer
* **Role:** Handles node-to-node (hop-to-hop) frame transmission across the same physical local network segment.
* **Sublayers:**
  * **LLC (Logical Link Control):** Interfaces with Layer 3, manages flow control and multiplexing.
  * **MAC (Media Access Control):** Controls physical medium access and physical (MAC) addressing.
* **Core Functions:**
  * **Framing:** Encapsulates packets into frames with hardware MAC headers and trailers.
  * **Physical Addressing:** Uses 48-bit MAC addresses (`XX:XX:XX:XX:XX:XX`).
  * **Error Detection:** Appends a Frame Check Sequence (FCS) calculated via CRC (Cyclic Redundancy Check) to drop corrupted frames.
* **Protocols & Standards:** Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), VLAN (802.1Q), PPP, HDLC.
* **Key Devices:** Layer 2 Switches, Wireless Access Points, Network Interface Cards (NICs).

#### Layer 1: Physical Layer
* **Role:** Transmits and receives unstructured raw bitstreams (`0`s and `1`s) over physical communication channels.
* **Transmission Media:**
  * Electrical pulses across copper twisted pair / coaxial cables (RJ45, RS-232).
  * Light pulses across single-mode / multi-mode fiber-optic lines.
  * Radio frequency (RF) electromagnetic waves over wireless media.
* **Key Devices:** Network cables, patch panels, repeaters, hubs, transceiver modules (SFP).

---

## 3. The TCP/IP 4-Layer Model

The TCP/IP model was designed pragmatically for packet-switched networking, powering the global Internet.

```mermaid
flowchart LR
    subgraph OSI["OSI 7 Layers"]
        O7["7. Application"]
        O6["6. Presentation"]
        O5["5. Session"]
        O4["4. Transport"]
        O3["3. Network"]
        O2["2. Data Link"]
        O1["1. Physical"]
    end
    subgraph TCPIP["TCP/IP 4 Layers"]
        T4["4. Application Layer"]
        T3["3. Transport Layer"]
        T2["2. Internet Layer"]
        T1["1. Network Access Layer (Link Layer)"]
    end
    O7 --> T4
    O6 --> T4
    O5 --> T4
    O4 --> T3
    O3 --> T2
    O2 --> T1
    O1 --> T1
```

### 3.1 The 4 Layers of TCP/IP
1. **Application Layer (Layer 4):** Combines OSI layers 5, 6, and 7. Runs client/server network applications (HTTP, DNS, SSH, SMTP).
2. **Transport Layer (Layer 3):** Identical to OSI Layer 4. Controls end-to-end communication via ports (TCP, UDP).
3. **Internet Layer (Layer 2):** Matches OSI Layer 3. Handles packet routing and logical IP addressing (IPv4, IPv6, ICMP).
4. **Network Access Layer / Link Layer (Layer 1):** Combines OSI layers 1 and 2. Covers physical media, NICs, Ethernet framing, and MAC hardware addresses.

---

### 3.2 TCP vs. UDP Comparison

| Feature | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
| :--- | :--- | :--- |
| **Connection Type** | **Connection-oriented** (Requires 3-way handshake: SYN, SYN-ACK, ACK) | **Connectionless** (Sends packets immediately without handshaking) |
| **Reliability** | **Guaranteed:** Acknowledgments (ACKs) and retransmissions for lost segments | **Best-effort:** No delivery confirmation or retransmission |
| **Ordering** | **Sequenced:** Segments numbered and reordered at destination | **Unordered:** Packets arrive in arbitrary order |
| **Flow & Congestion Control**| **Yes:** Windowing and congestion control algorithms prevent receiver/link overload | **No:** Data is pushed at sender rate |
| **Overhead & Latency** | Higher overhead (20–60 byte header), higher latency | Minimal overhead (8-byte header), very low latency |
| **Data Unit (PDU)** | **Segment** | **Datagram** |
| **Typical Use Cases** | Web browsing (HTTP/HTTPS), email (SMTP/IMAP), file transfers (FTP, SFTP) | Real-time audio/video streaming, VoIP, DNS queries, online gaming, DHCP |

---

### 3.3 Port Numbers & Well-Known Services
A **Port** identifies a specific application process on a host:
* The **IP Address** locates the target machine on the network.
* The **Port Number** directs incoming data to the appropriate software service.

| Port | Transport Protocol | Common Service / Protocol | Description |
| :---: | :---: | :--- | :--- |
| **21** | TCP | **FTP** (File Transfer Protocol) | File transfers and management |
| **22** | TCP | **SSH** (Secure Shell) | Secure remote command-line login |
| **25** | TCP | **SMTP** (Simple Mail Transfer Protocol) | Sending emails between mail servers |
| **53** | UDP / TCP | **DNS** (Domain Name System) | Resolves human-readable domain names to IP addresses |
| **67 / 68** | UDP | **DHCP** (Dynamic Host Configuration Protocol) | Dynamic IP configuration (Port 67 = Server, Port 68 = Client) |
| **80** | TCP | **HTTP** (HyperText Transfer Protocol) | Unencrypted web traffic |
| **443** | TCP | **HTTPS** (HTTP Secure via TLS) | Encrypted, secure web traffic |

---

## 4. OSI vs. TCP/IP Comparison

### 4.1 Similarities
* Both rely on a **modular, layered architecture** where each layer abstracts specific functionality.
* Both provide standard protocols ensuring vendor interoperability.
* Both break complex communication problems into isolated functional boundaries.
* Both implement **Data Encapsulation** on transmission and **Decapsulation** on reception.

### 4.2 Differences

| Dimension | OSI Model | TCP/IP Model |
| :--- | :--- | :--- |
| **Number of Layers** | 7 Layers | 4 Layers |
| **Origin & Nature** | Theoretical framework developed by ISO | Practical, engineering standard created by DARPA / DoD |
| **Session & Presentation** | Explicitly separated into Layers 5 and 6 | Integrated directly into the Application layer (Layer 4) |
| **Data Link & Physical** | Distinct physical and framing layers (Layers 1 and 2) | Unified into the Network Access / Link Layer |
| **Protocol Independence** | Defines generic interfaces before protocol creation | Protocols were designed first; the model documented them |
| **Adoption** | Universal conceptual reference for engineers | Practical standard running the global Internet |

---

### 4.3 Master Summary: OSI Layers at a Glance

| Layer # & Name | PDU (Data Unit) | Example Protocols | Active Network Devices | Addressing Used |
| :--- | :--- | :--- | :--- | :--- |
| **7. Application** | Data | HTTP, HTTPS, DNS, DHCP, SMTP, FTP | End systems, PCs, servers | Hostname / URL / FQDN |
| **6. Presentation** | Data | TLS, JPEG, MPEG, ASCII | End systems | — |
| **5. Session** | Data | RPC, NetBIOS, SIP | End systems | — |
| **4. Transport** | Segment (TCP) / Datagram (UDP) | TCP, UDP | Firewalls, Load Balancers | Port Numbers (0–65535) |
| **3. Network** | Packet | IPv4, IPv6, ICMP, OSPF, BGP | Routers, Layer 3 Switches | IP Addresses |
| **2. Data Link** | Frame | Ethernet (802.3), Wi-Fi (802.11) | L2 Switches, Bridges, APs, NICs | MAC Addresses (48-bit) |
| **1. Physical** | Bits | Physical signaling, RJ45, Fiber | Hubs, Repeaters, Cables | — |

---

## 5. Data Transmission, Encapsulation & Flow

### 5.1 Encapsulation and Decapsulation
* **Encapsulation (Sender):** As payload moves down the protocol stack, each layer wraps the payload with its own control **Header** (and in Layer 2, a **Trailer**).
* **Decapsulation (Receiver):** As bits arrive and travel up the protocol stack, each layer strips its corresponding header and forwards the unpacked payload to the layer above.

```mermaid
sequenceDiagram
    autonumber
    participant App as Application Layer
    participant Trans as Transport Layer
    participant Net as Network Layer
    participant Link as Data Link Layer
    participant Phys as Physical Layer

    Note over App: [User Data / HTTP Request]
    App->>Trans: Passes Application Data
    Note over Trans: Adds TCP/UDP Header [Src/Dst Port, Seq#]<br/>=> Segment / Datagram
    Trans->>Net: Passes Segment
    Note over Net: Adds IP Header [Src/Dst IP, TTL, Protocol]<br/>=> Packet
    Net->>Link: Passes Packet
    Note over Link: Adds Frame Header [MACs] + Trailer [FCS/CRC]<br/>=> Frame
    Link->>Phys: Passes Frame
    Note over Phys: Converts frame into bitstream (signals, light, RF pulses)
```

---

### 5.2 Anatomy of a Data Unit
A complete transmitted data unit consists of up to three components:
1. **Header:** Precedes the payload. Contains control metadata such as Source/Destination MAC addresses, Source/Destination IP addresses, Source/Destination Ports, TTL (Time to Live), and protocol flags.
2. **Payload:** The actual application content being transferred (e.g., HTML, image bytes, email text).
3. **Trailer:** Found at Layer 2 (Data Link). Contains the **Frame Check Sequence (FCS)**, a CRC value used by the receiving NIC to verify that bits were not corrupted in transit.

```
+-------------------------------------------------------------------------------------------------------+
|                                        ETHERNET FRAME (L2)                                            |
| +-------------------------+-------------------------------------------------------------+-----------+ |
| |   Frame Header (L2)     |                        IP PACKET (L3)                       | L2 Trailer| |
| | [Dest MAC | Source MAC] | +---------------------+-----------------------------------+ |   (FCS)   | |
| |                         | |   IP Header (L3)    |       TCP/UDP SEGMENT (L4)        | |           | |
| |                         | | [Dest IP| Source IP]| +-------------------+---------------+ | |           | |
| |                         | |                     | | Transport Header  |  APPLICATION  | | |           | |
| |                         | |                     | | [Dst Port|Src Port|     PAYLOAD   | | |           | |
| +-------------------------+-----------------------+-+-------------------+---------------+-+-+-----------+ |
+-------------------------------------------------------------------------------------------------------+
```

---

### 5.3 Packet Loss
**Packet Loss** occurs when one or more packets fail to reach their destination across a network link.
* **Causes:** Link congestion / buffer overflow at routers, damaged physical cabling, electromagnetic interference, weak wireless signals, faulty hardware, misconfigurations.
* **Effects:** High latency, jitter, dropped video frames, stuttering audio, connection resets.
* **Recovery Mechanism:**
  * **TCP:** Automatically detects missing packets using sequence numbers and ACKs, triggering selective retransmissions.
  * **UDP:** Drops packets with no retransmission, accepting lost data to preserve low latency.

---

### 5.4 Transmission Modes (Data Flow)

```mermaid
flowchart TD
    subgraph Simplex["1. Simplex (One-Direction Only)"]
        S1["Sender (e.g., Keyboard, Radio Tower)"] -->|One-way only| R1["Receiver (e.g., Monitor, Radio Receiver)"]
    end
    subgraph HalfDuplex["2. Half-Duplex (Bidirectional, Alternating)"]
        W1["Host A (e.g., Walkie-Talkie)"] <-->|Direction 1 at Time t1<br/>Direction 2 at Time t2| W2["Host B"]
    end
    subgraph FullDuplex["3. Full-Duplex (Simultaneous Bidirectional)"]
        F1["Host A (e.g., Telephone, Switched Ethernet)"] <===>|Simultaneous Send & Receive| F2["Host B"]
    end
```

1. **Simplex:** Unidirectional communication. Only one device transmits; the other only receives.  
   * *Examples:* Keyboard to computer, broadcast television, FM radio.
2. **Half-Duplex:** Bidirectional communication, but **not simultaneously**. While one party transmits, the other must listen.  
   * *Examples:* Walkie-talkie communication, legacy hub-based Ethernet (CSMA/CD).
3. **Full-Duplex:** Bidirectional communication where both parties can transmit and receive data at the same time.  
   * *Examples:* Mobile phones, landline telephone calls, modern switched full-duplex Ethernet.

---

## 6. Network Security: Encryption & Decryption

### 6.1 Fundamentals
* **Encryption:** Transforms readable plaintext into unreadable ciphertext using an encryption algorithm and cryptographic key.
* **Decryption:** Reverses ciphertext back into plaintext using the authorized decryption key.
* **Why it matters:** Data travels through untrusted intermediary routers, switches, and public Wi-Fi hotspots. Unencrypted data is vulnerable to packet sniffing, eavesdropping, and tampering.

#### The Three Core Pillars of Secure Communication:
1. **Confidentiality:** Only authorized recipients can read transmitted data (achieved via **Encryption**).
2. **Integrity:** Assures data was not altered, injected, or corrupted during transit (achieved via **Cryptographic Hashes / Message Digests**).
3. **Authentication:** Proves the identity of communicating endpoints (achieved via **Digital Certificates and Public-Key Infrastructure**).

---

### 6.2 Symmetric vs. Asymmetric Encryption

| Feature | Symmetric Encryption | Asymmetric Encryption |
| :--- | :--- | :--- |
| **Key Architecture** | **1 shared secret key** for both encryption and decryption | **Key pair:** 1 Public Key (encrypt/verify) + 1 Private Key (decrypt/sign) |
| **Processing Speed** | Extremely fast; minimal computational overhead | Slower; computationally intensive mathematical operations |
| **Primary Use** | Bulk payload and data stream encryption | Key exchange, identity authentication, digital signatures |
| **Main Challenge** | Securely sharing the secret key across the network | Public key authenticity verification (requires Certificate Authorities) |
| **Common Algorithms** | **AES** (Advanced Encryption Standard), ChaCha20 | **RSA**, **ECC** (Elliptic Curve Cryptography) |

> [!NOTE]
> **Hybrid Encryption in Modern Protocols:**  
> Real-world security protocols (like TLS) combine both systems: **Asymmetric encryption** is used during the initial handshake to authenticate identity and securely exchange a symmetric session key. Once agreed upon, **Symmetric encryption** encrypts all subsequent bulk data for high speed.

---

### 6.3 HTTPS and the TLS Handshake
* **HTTP:** Transmits plaintext web traffic over TCP port 80 (open to interception via tools like Wireshark).
* **HTTPS:** HTTP over TLS (Transport Layer Security) over TCP port 443.

```mermaid
sequenceDiagram
    autonumber
    participant Client as Web Browser (Client)
    participant Server as Web Server

    Client->>Server: 1. TCP 3-Way Handshake (SYN, SYN-ACK, ACK)
    Client->>Server: 2. Client Hello (Supported TLS versions & cipher suites)
    Server->>Client: 3. Server Hello + Digital Certificate (with Public Key)
    Note over Client: 4. Validates certificate chain against trusted Root CAs
    Client->>Server: 5. Key Exchange (Generates pre-master secret / key material)
    Note over Client,Server: 6. Both compute identical shared Symmetric Session Key
    Client-->>Server: 7. Encrypted Session Established (AES symmetric encryption)
```

#### Layer Placement and Header Visibility:
* **Where TLS operates:** Placed between Application and Transport layers (functionally mapped to OSI Layer 6 Presentation).
* **What stays visible:** TLS encrypts the **payload data** (HTTP request, headers, cookies, body). It **does not** encrypt Layer 3 and Layer 4 headers—source/destination IP addresses and TCP port numbers remain unencrypted and visible to intermediate routers.

---

## 7. Packet Analysis & Layer-by-Layer Troubleshooting

### 7.1 Wireshark Overview
Wireshark is an industry-standard open-source packet analyzer that captures traffic on network interfaces and decodes it layer by layer.

#### The Three Wireshark Panes:
1. **Packet List (Top Pane):** Chronological log of captured frames showing packet number, timestamp, source IP, destination IP, protocol, and summary info.
2. **Packet Details (Middle Pane):** Hierarchical tree view breaking down the packet layer by layer according to network encapsulation.
3. **Packet Bytes (Bottom Pane):** Raw data displayed side-by-side in hexadecimal bytes and ASCII text.

#### Useful Display Filters:
* `icmp` — Shows ping request and reply packets.
* `dns` — Filters for name resolution queries and responses.
* `tcp.port == 80` or `tcp.port == 443` — Filters for web traffic.
* `ip.addr == 192.168.1.1` — Isolates traffic related to a specific host.

---

### 7.2 Reading a Captured Packet Layer-by-Layer

| Wireshark Line / Node | Corresponding Layer | Key Fields to Inspect |
| :--- | :--- | :--- |
| **Frame** | Capture Metadata | Frame number, arrival timestamp, total byte length on wire |
| **Ethernet II** | Data Link Layer (L2) | Source MAC address, Destination MAC address, EtherType (`0x0800` for IPv4) |
| **Internet Protocol Version 4** | Network Layer (L3) | Source IP, Destination IP, Time to Live (TTL), Protocol (`6` for TCP, `17` for UDP, `1` for ICMP) |
| **Transmission Control Protocol** | Transport Layer (L4) | Source Port, Destination Port, Sequence Number, ACK Number, Flags (`SYN`, `ACK`, `FIN`, `RST`) |
| **Hypertext Transfer Protocol / TLS** | Application Layer (L7) | HTTP Request Method (`GET`, `POST`), URI, Host, Status Code (`200 OK`, `404`), or Encrypted TLS record |

---

### 7.3 Bottom-Up Troubleshooting Methodology
A systematic engineering approach diagnosing network issues starting from **Layer 1 up to Layer 7**.

```mermaid
flowchart TD
    Step1["Step 1: Check Layer 1 (Physical)<br/>Inspect cables, link LEDs, power, connectors"] --> Step2["Step 2: Check Layer 2 (Data Link)<br/>Verify NIC is UP, switch port status, VLAN, MAC table"]
    Step2 --> Step3["Step 3: Check Layer 3 (Network)<br/>Check IP, Subnet Mask, Gateway; ping gateway, run traceroute"]
    Step3 --> Step4["Step 4: Check Layer 4 (Transport)<br/>Verify service is listening, port is open, firewall not blocking"]
    Step4 --> Step5["Step 5: Check Layer 7 (Application)<br/>Test DNS resolution (nslookup), check URLs, client configuration"]
```

#### Layer-by-Layer Troubleshooting Guide:

| Layer | Common Symptom | Root Causes | First Checks & Diagnostic Commands |
| :--- | :--- | :--- | :--- |
| **Physical (Layer 1)** | No link LED light, device reports "cable unplugged" | Disconnected/broken cable, bad port, transceiver failure, no power | Check physical cables, patch cord, switch port LEDs, power source. |
| **Data Link (Layer 2)** | Cannot reach any device on the same local network / subnet | NIC disabled, wrong switch port VLAN, duplex mismatch, bad driver | Check NIC enabled status, test another switch port, verify link speed/duplex settings. |
| **Network (Layer 3)** | Local LAN communication works, but cannot access external subnets or the Internet | Incorrect IP configuration, wrong subnet mask, invalid default gateway | Verify IP/mask/gateway settings (`ipconfig` / `ifconfig`). Ping local gateway. Run `tracert` / `traceroute`. |
| **Transport (Layer 4)** | Host replies to `ping`, but target web/remote service does not respond | Target service is stopped/crashed, or port is blocked by firewall | Verify server daemon is listening (`netstat -ano`). Check local and network firewall rules for the specific port. |
| **Application (Layer 7)** | Access works using raw IP address, but domain name fails; HTTP error codes | DNS misconfiguration, broken URL syntax, expired certificates | Run DNS lookup queries (`nslookup example.com`). Check URL syntax, web server configuration, and proxy settings. |

---

## 8. Quick Revision Summary

* **OSI vs. TCP/IP:** OSI has 7 layers (conceptual/educational); TCP/IP has 4 layers (real-world Internet).
* **PDUs across layers:**
  * Bits (L1 Physical) → Frames (L2 Data Link) → Packets (L3 Network) → Segments/Datagrams (L4 Transport) → Data (L5–L7 Application).
* **Addressing:**
  * MAC Address = 48-bit local hardware address (Layer 2).
  * IP Address = 32-bit (IPv4) or 128-bit (IPv6) global logical address (Layer 3).
  * Port Number = 16-bit application process identifier (Layer 4).
* **Encapsulation:** Down the stack adds headers (L2 adds header + FCS trailer); up the stack strips headers (decapsulation).
* **TCP vs. UDP:** TCP = connection-oriented, reliable, ordered, slower. UDP = connectionless, unacknowledged, unordered, real-time/faster.
* **Transmission Modes:** Simplex (1-way), Half-Duplex (2-way alternating), Full-Duplex (2-way simultaneous).
* **Security:** Hybrid encryption uses Asymmetric cryptography (RSA/ECC) for identity verification and session key exchange, followed by Symmetric cryptography (AES) for high-speed bulk data encryption. In HTTPS, payload is encrypted, while IP/Port headers remain readable.
* **Troubleshooting:** Always start **Bottom-Up** (L1 Physical → L2 Data Link → L3 Network → L4 Transport → L7 Application) to systematically isolate problems.
