# Switch Configuration Commands

## 1. CLI Modes & Navigation

| Mode | Prompt | Enter Command |
| :--- | :--- | :--- |
| User EXEC | `Switch>` | Default after login |
| Privileged EXEC | `Switch#` | `enable` |
| Global Configuration | `Switch(config)#` | `configure terminal` (`conf t`) |
| Interface Configuration | `Switch(config-if)#` | `interface fa0/1` |
| Interface Range | `Switch(config-if-range)#` | `interface range fa0/1 - 5` |
| VLAN Configuration | `Switch(config-vlan)#` | `vlan 10` |
| Line Configuration | `Switch(config-line)#` | `line console 0` / `line vty 0 15` |
| DHCP Pool Configuration | `Switch(dhcp-config)#` | `ip dhcp pool POOL_NAME` |

### Navigation & Shortcuts

```ios
Switch> enable                     ! Enter Privileged EXEC mode
Switch# disable                    ! Return to User EXEC mode
Switch# configure terminal         ! Enter Global Configuration mode
Switch(config)# exit               ! Move back one mode
Switch(config-if)# end             ! Jump directly to Privileged EXEC mode (or Ctrl+Z)
```

- `?` — Show available commands or arguments for the current position.
- `Tab` — Auto-complete a partially typed command.
- `Ctrl + Z` — Return directly to Privileged EXEC mode (`Switch#`).
- `Ctrl + Shift + 6` — Abort a hung ping, traceroute, or DNS lookup.
- `Up / Down` arrows — Cycle through command history.
- Prefix any command with `no` to remove or disable it (e.g., `no shutdown`, `no vlan 10`).

---

## 2. Basic Switch Configuration

### 2.1 Hostname & Banner

```ios
Switch> enable
Switch# configure terminal
Switch(config)# hostname SW1
SW1(config)# banner motd # Authorized access only! #
```

### 2.2 Clock, Timezone & NTP

> **Note:** On real Cisco IOS and Packet Tracer, `clock set` runs in **Privileged EXEC** mode (`SW1#`), while `clock timezone` runs in **Global Configuration** mode (`SW1(config)#`).

```ios
SW1(config)# clock timezone ICT 7
SW1(config)# ntp server 192.168.1.10             ! Optional: automatic time sync
SW1(config)# exit

SW1# clock set 08:30:00 21 DEC 2026              ! Manual date/time (Privileged EXEC)
SW1# show clock
```

### 2.3 Passwords & Local User Accounts

```ios
SW1(config)# enable secret StrongEnablePass!     ! Encrypted privileged EXEC password (preferred)
SW1(config)# service password-encryption         ! Encrypts plaintext passwords in running-config
SW1(config)# no ip domain-lookup                 ! Prevents mistyped commands from triggering DNS lookup

! Create a local administrator account (privilege 15 = full access)
SW1(config)# username admin privilege 15 secret P@ssw0rd123
```

> Avoid `enable password` in production because it is weaker than `enable secret` (which uses hashing). If both are set, `enable secret` takes precedence.

### 2.4 Console Line Configuration

```ios
SW1(config)# line console 0
SW1(config-line)# login local                    ! Authenticate using local username/secret database
SW1(config-line)# logging synchronous            ! Prevents log messages from interrupting typing
SW1(config-line)# exec-timeout 5 0               ! Auto-logout after 5 minutes 0 seconds
SW1(config-line)# exit
```

*(Alternative without local usernames — password-only console login:)*

```ios
SW1(config)# line console 0
SW1(config-line)# password ConsolePass123
SW1(config-line)# login
SW1(config-line)# exit
```

### 2.5 Interface Descriptions & Enabling/Disabling Ports

```ios
SW1(config)# interface fa0/1
SW1(config-if)# description Connect to Student PC1
SW1(config-if)# no shutdown                      ! Enable interface
SW1(config-if)# exit

! Disable unused ports
SW1(config)# interface range fa0/21 - 23
SW1(config-if-range)# description Unused Port
SW1(config-if-range)# shutdown                   ! Administratively disable
SW1(config-if-range)# exit
```

---

## 3. Saving, Backup, Restore & Factory Reset

| File | Storage | Description |
| :--- | :--- | :--- |
| `running-config` | RAM | Active configuration; lost on reboot if not saved |
| `startup-config` | NVRAM | Saved configuration; loaded automatically at boot |
| `vlan.dat` | Flash | Stores VLAN database on VTP server/client switches |

### 3.1 Save & Verify

```ios
SW1# copy running-config startup-config          ! Save RAM config to NVRAM
SW1# write memory                                ! Shorter equivalent (or: wr)
SW1# show running-config                         ! View active config
SW1# show startup-config                         ! View saved config
```

### 3.2 Backup & Restore via TFTP

```ios
! Verify reachability first
SW1# ping 192.168.99.50

! Backup running-config to TFTP server (prompts for IP & filename)
SW1# copy running-config tftp

! Restore config from TFTP server (prompts for IP & filename)
SW1# copy tftp running-config
SW1# copy running-config startup-config
```

### 3.3 Erase / Reset Switch to Factory Defaults

```ios
SW1# erase startup-config                        ! Delete NVRAM startup configuration
SW1# delete flash:vlan.dat                       ! Delete stored VLAN database
SW1# reload                                      ! Reboot switch (answer 'no' if asked to save)
```

---

## 4. Management VLAN (SVI), Default Gateway & SSH

### 4.1 Management SVI & Default Gateway

A Layer 2 switch does **not** put IP addresses on physical ports; instead, assign an IP address to a Switch Virtual Interface (SVI) for remote management.

```ios
SW1(config)# vlan 99
SW1(config-vlan)# name Management
SW1(config-vlan)# exit

SW1(config)# interface vlan 99
SW1(config-if)# description Switch Management SVI
SW1(config-if)# ip address 172.16.2.162 255.255.255.248
SW1(config-if)# no shutdown
SW1(config-if)# exit

! Required so the switch can be managed from other subnets/VLANs
SW1(config)# ip default-gateway 172.16.2.161
```

### 4.2 Enable SSH v2 (Recommended over Telnet)

Prerequisites: a non-default `hostname`, an `ip domain-name`, a local user account, and generated RSA keys.

```ios
SW1(config)# hostname SW1
SW1(config)# ip domain-name example.com          ! Newer IOS 16/17 uses: ip domain name example.com
SW1(config)# username admin privilege 15 secret P@ssw0rd123

SW1(config)# crypto key generate rsa             ! Enter modulus size: 1024 or 2048
SW1(config)# ip ssh version 2
SW1(config)# ip ssh time-out 60                  ! Optional: login timeout in seconds
SW1(config)# ip ssh authentication-retries 3     ! Optional: max login attempts

SW1(config)# line vty 0 15                       ! Switches usually have VTY 0–15 (routers 0–4)
SW1(config-line)# login local                    ! Use local username/secret
SW1(config-line)# transport input ssh            ! Allow SSH only (blocks insecure Telnet)
SW1(config-line)# logging synchronous
SW1(config-line)# exec-timeout 5 0
SW1(config-line)# exit
```

### 4.3 Telnet (Reference Only — Insecure, Plaintext)

```ios
SW1(config)# line vty 0 15
SW1(config-line)# login local
SW1(config-line)# transport input telnet         ! Unencrypted (port 23) — avoid in production
SW1(config-line)# exit
```

*(Use `transport input ssh telnet` only if a lab explicitly requires both, or `transport input none` to block all remote VTY access.)*

### 4.4 Test & Verify SSH

```ios
! From a PC Command Prompt or another Cisco device
ssh -l admin 172.16.2.162

! On the switch
SW1# show ip ssh
SW1# show ssh
SW1# show ip interface brief
```

---

## 5. VLANs, Access Ports & Trunking (802.1Q)

### 5.1 Create, Name & Delete VLANs

```ios
SW1(config)# vlan 10
SW1(config-vlan)# name Student
SW1(config-vlan)# exit

SW1(config)# vlan 20
SW1(config-vlan)# name Teacher
SW1(config-vlan)# exit

SW1(config)# vlan 30
SW1(config-vlan)# name Staff
SW1(config-vlan)# exit

SW1(config)# vlan 99
SW1(config-vlan)# name Management
SW1(config-vlan)# exit

! Remove a VLAN
SW1(config)# no vlan 30
```

### 5.2 Assign Access Ports

```ios
! Single access port
SW1(config)# interface fa0/24
SW1(config-if)# description Management Port
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 99
SW1(config-if)# no shutdown
SW1(config-if)# exit

! Range of access ports
SW1(config)# interface range fa0/1 - 5
SW1(config-if-range)# description Connect to Student PC
SW1(config-if-range)# switchport mode access
SW1(config-if-range)# switchport access vlan 10
SW1(config-if-range)# no shutdown
SW1(config-if-range)# exit

! Optional: Voice VLAN for IP phone + PC on the same port
SW1(config)# vlan 150
SW1(config-vlan)# name Voice
SW1(config-vlan)# exit
SW1(config)# interface fa0/1
SW1(config-if)# switchport voice vlan 150
SW1(config-if)# exit
```

### 5.3 Configure 802.1Q Trunk Ports

```ios
SW1(config)# interface gi0/1
SW1(config-if)# description Trunk to SW2
SW1(config-if)# switchport trunk encapsulation dot1q   ! Needed on L3 switches (e.g., 3560); omit on 2960
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk native vlan 998       ! Optional: dedicated native VLAN, match on BOTH ends
SW1(config-if)# switchport trunk allowed vlan 10,20,99 ! Restrict VLANs allowed on the trunk
SW1(config-if)# switchport nonegotiate                 ! Disable DTP auto-negotiation (best practice)
SW1(config-if)# no shutdown
SW1(config-if)# exit
```

#### Modifying Allowed VLANs Without Overwriting

```ios
SW1(config-if)# switchport trunk allowed vlan add 30
SW1(config-if)# switchport trunk allowed vlan remove 30
SW1(config-if)# switchport trunk allowed vlan all
```

### 5.4 Verify VLANs & Trunks

```ios
SW1# show vlan brief
SW1# show interfaces trunk
SW1# show interfaces fa0/1 switchport
SW1# show interfaces status
```

---

## 6. Inter-VLAN Routing (Layer 3 Switch & ROAS Reference)

### 6.1 Layer 3 (Multilayer) Switch Using SVIs

```ios
L3-SW(config)# ip routing                        ! Enable Layer 3 IP routing globally

L3-SW(config)# vlan 10
L3-SW(config-vlan)# name Teacher
L3-SW(config-vlan)# exit
L3-SW(config)# vlan 20
L3-SW(config-vlan)# name Staff
L3-SW(config-vlan)# exit

! Create SVIs (these act as the default gateways for each VLAN)
L3-SW(config)# interface vlan 10
L3-SW(config-if)# ip address 192.168.10.1 255.255.255.0
L3-SW(config-if)# no shutdown
L3-SW(config-if)# exit

L3-SW(config)# interface vlan 20
L3-SW(config-if)# ip address 192.168.20.1 255.255.255.0
L3-SW(config-if)# no shutdown
L3-SW(config-if)# exit

! Optional: Convert a switch port into a routed Layer 3 port (e.g., uplink to router/ISP)
L3-SW(config)# interface gi0/1
L3-SW(config-if)# no switchport
L3-SW(config-if)# ip address 10.0.0.2 255.255.255.252
L3-SW(config-if)# no shutdown
L3-SW(config-if)# exit

! Default route toward upstream router
L3-SW(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.1
```

### 6.2 Router-on-a-Stick (ROAS) — Companion Reference

On the **switch**, configure the link to the router as a trunk (see Section 5.3). On the **router**:

```ios
Router(config)# interface gi0/0/0.10
Router(config-subif)# encapsulation dot1Q 10
Router(config-subif)# ip address 192.168.10.1 255.255.255.0
Router(config-subif)# exit

Router(config)# interface gi0/0/0.20
Router(config-subif)# encapsulation dot1Q 20
Router(config-subif)# ip address 192.168.20.1 255.255.255.0
Router(config-subif)# exit

Router(config)# interface gi0/0/0
Router(config-if)# no shutdown                   ! Must enable the physical parent interface
Router(config-if)# exit
```

### 6.3 Verify Routing

```ios
L3-SW# show ip route
L3-SW# show ip interface brief
```

---

## 7. DHCP Configuration (Client, Server, Relay & Snooping)

> **Important (Layer 2 vs. Layer 3 / Router):**
> - **Layer 2 switches** (e.g., Cisco 2960 in Packet Tracer) are normally configured as **DHCP Clients** (for their SVI) and enforce **DHCP Snooping**.
> - **DHCP Server pools** and **DHCP Relay (`ip helper-address`)** are configured on a **Layer 3 switch** (e.g., 3560/3650) or a **Router**.

### 7.1 Switch as a DHCP Client (Management SVI)

```ios
SW1(config)# interface vlan 99
SW1(config-if)# ip address dhcp                  ! Request IPv4 address via DHCP
SW1(config-if)# no shutdown
SW1(config-if)# exit
```

### 7.2 DHCP Server Pool (Layer 3 Switch / Router)

```ios
! 1. Exclude static IPs (gateways, servers, printers, switches) BEFORE/WITH pool creation
L3-SW(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10
L3-SW(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.10

! 2. Create DHCP pool for VLAN 10
L3-SW(config)# ip dhcp pool VLAN10_POOL
L3-SW(dhcp-config)# network 192.168.10.0 255.255.255.0
L3-SW(dhcp-config)# default-router 192.168.10.1
L3-SW(dhcp-config)# dns-server 8.8.8.8           ! Or internal DNS server IP (e.g., 192.168.10.5)
L3-SW(dhcp-config)# domain-name itc.edu.kh       ! Optional: DNS suffix sent to clients
L3-SW(dhcp-config)# lease 7                      ! Lease duration in days (may be omitted in older PT images)
L3-SW(dhcp-config)# exit

! 3. Create DHCP pool for VLAN 20
L3-SW(config)# ip dhcp pool VLAN20_POOL
L3-SW(dhcp-config)# network 192.168.20.0 255.255.255.0
L3-SW(dhcp-config)# default-router 192.168.20.1
L3-SW(dhcp-config)# dns-server 8.8.8.8
L3-SW(dhcp-config)# domain-name itc.edu.kh
L3-SW(dhcp-config)# exit
```

*(Note: To disable the IOS DHCP service completely, run `no service dhcp` in Global Config; re-enable with `service dhcp`.)*

### 7.3 DHCP Relay Agent (`ip helper-address`)

Use when clients and the DHCP server are in **different VLANs/subnets**. Apply on the client VLAN's gateway interface (L3 switch SVI or Router sub-interface).

```ios
L3-SW(config)# interface vlan 10
L3-SW(config-if)# ip helper-address 192.168.99.10   ! IP of the centralized DHCP server
L3-SW(config-if)# exit
```

### 7.4 DHCP Snooping (Switch Security Against Rogue DHCP Servers)

All ports are **untrusted** by default once snooping is enabled. Mark uplinks toward the legitimate DHCP server (or trunks leading to it) as **trusted**, and rate-limit untrusted access ports.

```ios
! Global settings
SW1(config)# ip dhcp snooping
SW1(config)# ip dhcp snooping vlan 10,20
SW1(config)# no ip dhcp snooping information option   ! Disables Option 82 (often needed on L2 access switches / PT)

! Trust ONLY the port leading to the legitimate DHCP server / upstream router
SW1(config)# interface gi0/1
SW1(config-if)# ip dhcp snooping trust
SW1(config-if)# exit

! Rate-limit untrusted client ports (packets per second)
SW1(config)# interface range fa0/1 - 20
SW1(config-if-range)# ip dhcp snooping limit rate 15
SW1(config-if-range)# exit
```

### 7.5 Verify DHCP

```ios
L3-SW# show ip dhcp binding                      ! Assigned IPs, MACs, and lease expiry
L3-SW# show ip dhcp pool                         ! Pool utilization and ranges
L3-SW# show ip dhcp server statistics            ! Packet counters (DISCOVER/OFFER/REQUEST/ACK)
L3-SW# clear ip dhcp binding *                   ! Clear all dynamic leases (use with care)

SW1# show ip dhcp snooping                       ! Global status and trusted ports
SW1# show ip dhcp snooping binding               ! Snooping MAC-to-IP-to-VLAN-to-Port table
```

---

## 8. DNS Configuration

### 8.1 Switch as a DNS Client (Resolve Hostnames from CLI)

```ios
SW1(config)# ip domain-lookup                    ! Enable DNS lookup (enabled by default)
SW1(config)# ip domain-name itc.edu.kh           ! Default domain suffix appended to short names
SW1(config)# ip name-server 8.8.8.8              ! Primary DNS server
SW1(config)# ip name-server 1.1.1.1              ! Secondary DNS server (or put both on one line)
```

*(To stop mistyped CLI commands from stalling while attempting DNS lookup, disable lookup instead:)*

```ios
SW1(config)# no ip domain-lookup
```

### 8.2 Static Host-to-IP Mapping (Local Hosts Table)

Works even without an external DNS server:

```ios
SW1(config)# ip host SW2 172.16.2.163
SW1(config)# ip host R1 172.16.2.161
SW1(config)# ip host srv1.itc.edu.kh 192.168.10.50
```

### 8.3 IOS Basic DNS Server (Optional — Router / L3 Switch)

> In Packet Tracer labs, DNS records (A, CNAME, etc.) are normally configured on a **Server-PT → Services → DNS**. On real Cisco IOS routers/L3 switches that support DNS serving:

```ios
R1(config)# ip dns server                        ! Enable IOS DNS server
R1(config)# ip host www.itc.edu.kh 192.168.10.50
R1(config)# ip name-server 8.8.8.8               ! Upstream forwarder for unknown domains
```

### 8.4 Advertise DNS to Clients via DHCP

```ios
L3-SW(config)# ip dhcp pool VLAN10_POOL
L3-SW(dhcp-config)# dns-server 192.168.10.50 8.8.8.8
L3-SW(dhcp-config)# domain-name itc.edu.kh
L3-SW(dhcp-config)# exit
```

### 8.5 Verify & Test DNS

```ios
SW1# show hosts                                  ! Static & cached host-to-IP mappings
SW1# ping srv1.itc.edu.kh                        ! Test name resolution + reachability
SW1# traceroute www.itc.edu.kh
SW1# clear host *                                ! Clear dynamic DNS cache entries

! On a Windows PC / Packet Tracer PC Command Prompt
nslookup www.itc.edu.kh
ipconfig /all
```

---

## 9. Interface Speed, Duplex & Status

Use matching speed and duplex settings on both ends of a link (or `auto` on both ends) to avoid **duplex mismatches** (late collisions, FCS errors, severe slowdowns).

```ios
SW1(config)# interface fa0/1
SW1(config-if)# speed 100                        ! Options depend on port: 10 | 100 | 1000 | auto
SW1(config-if)# duplex full                      ! Options: full | half | auto
SW1(config-if)# description Link to PC1 (100/Full)
SW1(config-if)# no shutdown
SW1(config-if)# exit
```

### Common Notes

- **FastEthernet (`Fa`)** supports `speed 10 | 100 | auto`.
- **GigabitEthernet (`Gi`)** typically supports `speed 10 | 100 | 1000 | auto` (some fiber SFPs are fixed `1000`).
- **Auto-MDIX** (automatic crossover detection, enabled by default on modern Catalyst switches):
  ```ios
  SW1(config-if)# speed auto
  SW1(config-if)# duplex auto
  SW1(config-if)# mdix auto
  ```
- Remember: **Do not** hardcode `full` on one side and leave `auto` on the other — the `auto` side falls back to `half`, creating a duplex mismatch.

### Verify Speed & Duplex

```ios
SW1# show interfaces status                      ! Summary: Port, Status, VLAN, Duplex, Speed, Type
SW1# show interfaces fa0/1                       ! Detailed: line/protocol state, speed, duplex, errors, collisions
SW1# show interfaces fa0/1 status
SW1# show running-config interface fa0/1
```

---

## 10. Link Aggregation / EtherChannel (LACP)

Bundles multiple physical links between switches into one logical **Port-Channel** for higher bandwidth and redundancy. All member ports must have matching **speed, duplex, trunk/access mode, native VLAN, and allowed VLANs**.

### 10.1 Configure LACP EtherChannel + Trunk (Both Switches)

```ios
! 1. Assign physical member interfaces to channel-group 1 using LACP active
SW1(config)# interface range gi0/1 - 2
SW1(config-if-range)# channel-group 1 mode active
SW1(config-if-range)# no shutdown
SW1(config-if-range)# exit

! 2. Configure the logical Port-Channel interface as a trunk
SW1(config)# interface port-channel 1
SW1(config-if)# description LACP Trunk to SW2
SW1(config-if)# switchport trunk encapsulation dot1q    ! Omit on 2960 L2 switches
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk allowed vlan 10,20
SW1(config-if)# exit
```

*(Repeat identical settings on `SW2`.)*

### 10.2 EtherChannel Modes Quick Table

| Mode | Protocol | Behavior | Valid Peer Modes |
| :--- | :--- | :--- | :--- |
| `active` | LACP (IEEE 802.3ad) | Actively negotiates | `active`, `passive` |
| `passive` | LACP (IEEE 802.3ad) | Waits to negotiate | `active` |
| `desirable` | PAgP (Cisco) | Actively negotiates | `desirable`, `auto` |
| `auto` | PAgP (Cisco) | Waits to negotiate | `desirable` |
| `on` | Static (none) | Forces channel on without negotiation | `on` only |

> Never mix LACP (`active`/`passive`) with PAgP (`desirable`/`auto`) or `on` on opposite ends.

### 10.3 Verify EtherChannel

```ios
SW1# show etherchannel summary                   ! Look for (SU) = Layer 2 Up, (P) = Bundled in Port-Channel
SW1# show etherchannel detail
SW1# show interfaces port-channel 1
SW1# show interfaces trunk
```

---

## 11. Switch Security

### 11.1 Device Access & Password Hardening

```ios
SW1(config)# enable secret StrongEnablePass!
SW1(config)# service password-encryption
SW1(config)# security passwords min-length 8     ! Enforce minimum password length (IOS-dependent)
SW1(config)# login block-for 120 attempts 3 within 60   ! Brute-force lockout (IOS-dependent)
SW1(config)# banner motd # Authorized access only! #

! Restrict SSH/VTY access to the Management subnet only
SW1(config)# access-list 10 permit 172.16.2.160 0.0.0.7
SW1(config)# line vty 0 15
SW1(config-line)# access-class 10 in
SW1(config-line)# login local
SW1(config-line)# transport input ssh
SW1(config-line)# exec-timeout 5 0
SW1(config-line)# exit
```

### 11.2 Port Security (End-Device Access Ports Only)

> **Important:** Apply port security **only on access ports facing end devices** — never on inter-switch trunks or EtherChannel links.

```ios
SW1(config)# interface fa0/1
SW1(config-if)# switchport mode access           ! Required before enabling port security
SW1(config-if)# switchport port-security         ! Enable port security on the interface
SW1(config-if)# switchport port-security maximum 1
SW1(config-if)# switchport port-security mac-address sticky
SW1(config-if)# switchport port-security violation restrict
SW1(config-if)# exit
```

*(Static MAC address alternative instead of `sticky`:)*

```ios
SW1(config-if)# switchport port-security mac-address aaaa.bbbb.cccc
```

#### Violation Modes Comparison

| Mode | Drops Unauthorized Frames? | Sends Syslog / SNMP Trap? | Shuts Down Port (`err-disabled`)? | Increments Violation Counter? |
| :--- | :---: | :---: | :---: | :---: |
| `protect` | Yes | No | No | No |
| `restrict` | Yes | Yes | No | Yes |
| `shutdown` *(default)* | Yes | Yes | Yes | Yes |

#### Recover an `err-disabled` Port

```ios
! Manual recovery
SW1(config)# interface fa0/1
SW1(config-if)# shutdown
SW1(config-if)# no shutdown
SW1(config-if)# exit

! Optional: automatic recovery after 300 seconds
SW1(config)# errdisable recovery cause psecure-violation
SW1(config)# errdisable recovery interval 300
```

#### Verify & Clear Port Security

```ios
SW1# show port-security
SW1# show port-security interface fa0/1
SW1# show port-security address
SW1# clear port-security sticky                  ! Clears dynamically learned sticky MACs
```

### 11.3 Unused Ports & Native VLAN Hardening

```ios
! Park unused ports in a dedicated blackhole VLAN and shut them down
SW1(config)# vlan 999
SW1(config-vlan)# name Unused_Ports
SW1(config-vlan)# exit

SW1(config)# interface range fa0/21 - 23
SW1(config-if-range)# description Disabled - Unused Port
SW1(config-if-range)# switchport mode access
SW1(config-if-range)# switchport access vlan 999
SW1(config-if-range)# switchport nonegotiate
SW1(config-if-range)# shutdown
SW1(config-if-range)# exit

! On trunk ports, move native VLAN away from VLAN 1 (use a dedicated VLAN) and disable DTP
SW1(config)# vlan 998
SW1(config-vlan)# name Native_Trunk
SW1(config-vlan)# exit
SW1(config)# interface gi0/1
SW1(config-if)# switchport trunk native vlan 998
SW1(config-if)# switchport nonegotiate
SW1(config-if)# exit
```

### 11.4 Spanning Tree Protection (PortFast & BPDU Guard)

Apply on **end-device access ports** so hosts get immediate connectivity (PortFast) and rogue switches plugged into user ports are shut down (BPDU Guard).

```ios
! Per-interface
SW1(config)# interface range fa0/1 - 20
SW1(config-if-range)# spanning-tree portfast
SW1(config-if-range)# spanning-tree bpduguard enable
SW1(config-if-range)# exit

! Or globally for all access ports
SW1(config)# spanning-tree portfast default
SW1(config)# spanning-tree portfast bpduguard default
```

### 11.5 Dynamic ARP Inspection (DAI) & DHCP Snooping

DAI prevents ARP spoofing/poisoning by validating ARP packets against the **DHCP Snooping binding table** (configure DHCP Snooping in [Section 7.4](#74-dhcp-snooping-switch-security-against-rogue-dhcp-servers) first).

```ios
SW1(config)# ip arp inspection vlan 10,20

! Mark uplink/trunk port as trusted
SW1(config)# interface gi0/1
SW1(config-if)# ip arp inspection trust
SW1(config-if)# exit

! Rate-limit untrusted access ports
SW1(config)# interface range fa0/1 - 20
SW1(config-if-range)# ip arp inspection limit rate 15
SW1(config-if-range)# exit
```

### 11.6 Storm Control & CDP Hardening

```ios
! Limit broadcast storms on access ports (20% of interface bandwidth)
SW1(config)# interface range fa0/1 - 20
SW1(config-if-range)# storm-control broadcast level 20.00
SW1(config-if-range)# exit

! Disable Cisco Discovery Protocol (CDP) on untrusted ports or globally
SW1(config)# interface range fa0/1 - 20
SW1(config-if-range)# no cdp enable
SW1(config-if-range)# exit

SW1(config)# no cdp run                          ! Global disable (disables CDP on all ports)
```

---

## 12. Verification, MAC Table & Troubleshooting Cheat Sheet

| Category | Command | Purpose |
| :--- | :--- | :--- |
| General | `show running-config` | View active config in RAM |
| General | `show startup-config` | View saved config in NVRAM |
| General | `show version` | IOS version, model, uptime, serial |
| General | `show clock` | Current system date/time |
| Interfaces | `show ip interface brief` | Quick IP & up/down status of SVIs/ports |
| Interfaces | `show interfaces status` | Port status, VLAN, duplex, speed, type |
| Interfaces | `show interfaces fa0/1` | Detailed counters, speed, duplex, errors |
| MAC / ARP | `show mac address-table` | Learned MAC-to-port-to-VLAN mappings |
| MAC / ARP | `show mac address-table dynamic` | Dynamically learned MACs only |
| MAC / ARP | `clear mac address-table dynamic` | Flush dynamic MAC entries |
| MAC / ARP | `show arp` | IP-to-MAC ARP table |
| VLAN / Trunk | `show vlan brief` | VLAN IDs, names, and access port membership |
| VLAN / Trunk | `show interfaces trunk` | Active trunks, native VLAN, allowed VLANs |
| VLAN / Trunk | `show interfaces fa0/1 switchport` | Access/trunk/DTP operational & admin mode |
| EtherChannel | `show etherchannel summary` | Port-Channel status and member ports |
| Routing | `show ip route` | Layer 3 routing table (L3 switch/router) |
| DHCP | `show ip dhcp binding` | Active DHCP leases (L3 switch/router) |
| DHCP | `show ip dhcp pool` | DHCP pool stats and ranges |
| DHCP | `show ip dhcp snooping` | Snooping status & trusted interfaces |
| DHCP | `show ip dhcp snooping binding` | Learned snooping bindings |
| DNS | `show hosts` | Static and cached DNS host entries |
| Security | `show port-security` | Summary of all port-security interfaces |
| Security | `show port-security interface fa0/1` | Violation mode, max MACs, violation count |
| Security | `show port-security address` | Static/sticky/dynamic secure MAC list |
| Security | `show ip ssh` / `show ssh` | SSH version/settings and active sessions |
| Security | `show ip arp inspection` | DAI status and statistics |
| Security | `show interfaces err-disabled` | Ports shut down by security/error triggers |
| Neighbors | `show cdp neighbors` | Directly connected Cisco devices |
| Connectivity | `ping <ip-or-hostname>` | Test Layer 3 reachability |
| Connectivity | `traceroute <ip-or-hostname>` | Trace hop-by-hop path |

---

## 13. All-in-One Quick Start Template

Copy, adjust the hostnames, VLANs, interfaces, IPs, and passwords, then paste into Privileged EXEC mode (`SW1#`).

```ios
configure terminal

! --- Basic ---
hostname SW1
! Use "no ip domain-lookup" only if you want to disable DNS resolution for mistyped commands
clock timezone ICT 7
banner motd # Authorized access only! #
enable secret StrongEnablePass!
service password-encryption
username admin privilege 15 secret P@ssw0rd123

! --- Console ---
line console 0
 login local
 logging synchronous
 exec-timeout 5 0
exit

! --- DNS Client ---
ip domain-lookup
ip domain-name itc.edu.kh
ip name-server 8.8.8.8

! --- VLANs ---
vlan 10
 name Student
exit
vlan 20
 name Teacher
exit
vlan 99
 name Management
exit
vlan 998
 name Native_Trunk
exit
vlan 999
 name Unused_Ports
exit

! --- Management SVI & Default Gateway ---
interface vlan 99
 description Switch Management
 ip address 192.168.99.2 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1

! --- SSH v2 ---
! Note: run "crypto key generate rsa" separately if pasting (it prompts for 1024/2048 modulus)
crypto key generate rsa
ip ssh version 2
line vty 0 15
 login local
 transport input ssh
 logging synchronous
 exec-timeout 5 0
exit

! --- Access Ports + Speed/Duplex + Port Security + PortFast/BPDU Guard ---
interface range fa0/1 - 10
 description Student PCs
 switchport mode access
 switchport access vlan 10
 speed 100
 duplex full
 switchport port-security
 switchport port-security maximum 1
 switchport port-security mac-address sticky
 switchport port-security violation restrict
 spanning-tree portfast
 spanning-tree bpduguard enable
 no shutdown
exit

interface range fa0/11 - 20
 description Teacher PCs
 switchport mode access
 switchport access vlan 20
 switchport port-security
 switchport port-security maximum 1
 switchport port-security mac-address sticky
 switchport port-security violation restrict
 spanning-tree portfast
 spanning-tree bpduguard enable
 no shutdown
exit

interface fa0/24
 description Management PC
 switchport mode access
 switchport access vlan 99
 no shutdown
exit

! --- Unused Ports ---
interface range fa0/21 - 23
 description Unused
 switchport mode access
 switchport access vlan 999
 switchport nonegotiate
 shutdown
exit

! --- LACP Trunk Uplink ---
interface range gi0/1 - 2
 channel-group 1 mode active
 no shutdown
exit
interface port-channel 1
 description LACP Trunk to SW2
 switchport mode trunk
 switchport trunk native vlan 998
 switchport trunk allowed vlan 10,20,99
 switchport nonegotiate
exit

! --- DHCP Snooping ---
ip dhcp snooping
ip dhcp snooping vlan 10,20
no ip dhcp snooping information option
interface port-channel 1
 ip dhcp snooping trust
exit
interface range fa0/1 - 20
 ip dhcp snooping limit rate 15
exit

end
clock set 08:30:00 21 DEC 2026
copy running-config startup-config
```

---

# Router Configuration Commands

## 1. CLI Modes & Navigation

| Mode | Prompt | Enter Command |
| :--- | :--- | :--- |
| User EXEC | `Router>` | Default after login |
| Privileged EXEC | `Router#` | `enable` |
| Global Configuration | `Router(config)#` | `configure terminal` (`conf t`) |
| Interface Configuration | `Router(config-if)#` | `interface gi0/0/0` |
| Sub-Interface Configuration | `Router(config-subif)#` | `interface gi0/0/0.10` |
| Line Configuration | `Router(config-line)#` | `line console 0` / `line vty 0 4` |
| Router Protocol Configuration | `Router(config-router)#` | `router rip` |
| DHCP Pool Configuration | `Router(dhcp-config)#` | `ip dhcp pool POOL_NAME` |

### Navigation & Shortcuts

```ios
Router> enable                     ! Enter Privileged EXEC mode
Router# disable                    ! Return to User EXEC mode
Router# configure terminal         ! Enter Global Configuration mode
Router(config)# exit               ! Move back one mode
Router(config-if)# end             ! Jump directly to Privileged EXEC mode (or Ctrl+Z)
```

- `?` — Show available commands or arguments for the current position.
- `Tab` — Auto-complete a partially typed command.
- `Ctrl + Z` — Return directly to Privileged EXEC mode (`Router#`).
- `Ctrl + Shift + 6` — Abort a hung ping, traceroute, or DNS lookup.
- `Up / Down` arrows — Cycle through command history.
- Prefix any command with `no` to remove or disable it (e.g., `no shutdown`, `no ip route ...`).

---

## 2. Basic Router Configuration

### 2.1 Hostname & Banner

```ios
Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# banner motd # Authorized users only! #
```

### 2.2 Clock, Timezone & NTP

> **Note:** On real Cisco IOS and Packet Tracer, `clock set` runs in **Privileged EXEC** mode (`R1#`), while `clock timezone` runs in **Global Configuration** mode (`R1(config)#`).

```ios
R1(config)# clock timezone ICT 7
R1(config)# ntp server 192.168.10.10             ! Optional: automatic time sync
R1(config)# exit

R1# clock set 08:30:00 21 DEC 2026               ! Manual date/time (Privileged EXEC)
R1# show clock
```

### 2.3 Passwords & Local User Accounts

```ios
R1(config)# enable secret StrongEnablePass!      ! Encrypted privileged EXEC password (preferred)
R1(config)# service password-encryption          ! Encrypts plaintext passwords in running-config
R1(config)# no ip domain-lookup                  ! Prevents mistyped commands from triggering DNS lookup

! Create a local administrator account (privilege 15 = full access)
R1(config)# username admin privilege 15 secret P@ssw0rd123
```

> Avoid `enable password` because it uses weaker protection than `enable secret`. If both are set, `enable secret` takes precedence.

### 2.4 Console Line Configuration

```ios
R1(config)# line console 0
R1(config-line)# login local                     ! Authenticate using local username/secret database
R1(config-line)# logging synchronous             ! Prevents log messages from interrupting typing
R1(config-line)# exec-timeout 5 0                ! Auto-logout after 5 minutes 0 seconds
R1(config-line)# exit
```

*(Alternative password-only console login:)*

```ios
R1(config)# line console 0
R1(config-line)# password ConsolePass123
R1(config-line)# login
R1(config-line)# exit
```

---

## 3. Saving, Backup, Restore & Factory Reset

| File | Storage | Description |
| :--- | :--- | :--- |
| `running-config` | RAM | Active configuration; lost on reboot if not saved |
| `startup-config` | NVRAM | Saved configuration; loaded automatically at boot |

### 3.1 Save & Verify

```ios
R1# copy running-config startup-config           ! Save RAM config to NVRAM
R1# write memory                                 ! Shorter equivalent (or: wr)
R1# show running-config                          ! View active config
R1# show startup-config                          ! View saved config
```

### 3.2 Backup & Restore via TFTP

```ios
! Verify reachability first
R1# ping 192.168.10.50

! Backup running-config to TFTP server (prompts for IP & filename)
R1# copy running-config tftp

! Restore config from TFTP server (prompts for IP & filename)
R1# copy tftp running-config
R1# copy running-config startup-config
```

### 3.3 Erase / Reset Router to Factory Defaults

```ios
R1# erase startup-config                         ! Delete NVRAM startup configuration
R1# reload                                       ! Reboot router (answer 'no' if asked to save)
```

---

## 4. Remote Access via SSH (and Telnet Reference)

Prerequisites: a non-default `hostname`, an `ip domain-name`, a local user account, and generated RSA keys.

### 4.1 Enable SSH v2 (Recommended)

```ios
R1(config)# hostname R1
R1(config)# ip domain-name example.com           ! Newer IOS 16/17 uses: ip domain name example.com
R1(config)# username admin privilege 15 secret P@ssw0rd123

R1(config)# crypto key generate rsa              ! Enter modulus size: 1024 or 2048
R1(config)# ip ssh version 2
R1(config)# ip ssh time-out 60                   ! Optional: login timeout in seconds
R1(config)# ip ssh authentication-retries 3      ! Optional: max login attempts

R1(config)# line vty 0 4                         ! Routers typically have VTY lines 0–4
R1(config-line)# login local                     ! Authenticate against local user database
R1(config-line)# transport input ssh             ! Allow SSH only (blocks insecure Telnet)
R1(config-line)# logging synchronous
R1(config-line)# exec-timeout 5 0
R1(config-line)# exit
```

### 4.2 Telnet (Reference Only — Insecure, Plaintext)

```ios
R1(config)# line vty 0 4
R1(config-line)# login local
R1(config-line)# transport input telnet          ! Unencrypted (port 23) — avoid in production
R1(config-line)# exit
```

### 4.3 Test & Verify SSH

```ios
! From a PC Command Prompt or another Cisco device
ssh -l admin 192.168.10.1

! On the router
R1# show ip ssh
R1# show ssh
```

---

## 5. Router Interfaces (Physical, Speed/Duplex & Loopback)

> **Interface Naming:** ISR 4321/4331 routers use 3-part names (`Gi0/0/0`, `Gi0/0/1`); older 1941/2911 models use 2-part names (`Gi0/0`, `Gi0/1`). Unlike switch ports, router interfaces are **administratively down by default** and require `no shutdown`.

### 5.1 Configure Physical LAN & WAN Interfaces

```ios
! LAN Interface (e.g., Teacher Network)
R1(config)# interface gi0/0/0
R1(config-if)# description Connect to Teacher Switch
R1(config-if)# ip address 192.168.2.1 255.255.255.128
R1(config-if)# no shutdown
R1(config-if)# exit

! LAN Interface (e.g., Student Network)
R1(config)# interface gi0/0/1
R1(config-if)# description Connect to Student Switch
R1(config-if)# ip address 192.168.0.1 255.255.254.0
R1(config-if)# no shutdown
R1(config-if)# exit

! Disable an unused interface
R1(config)# interface gi0/0/2
R1(config-if)# description Unused Interface
R1(config-if)# shutdown
R1(config-if)# exit
```

### 5.2 Speed, Duplex & Loopback Interface

```ios
! Match speed/duplex on both ends (or leave auto on both ends)
R1(config)# interface gi0/0/0
R1(config-if)# speed 1000                        ! Options depend on port: 10 | 100 | 1000 | auto
R1(config-if)# duplex full                       ! Options: full | half | auto
R1(config-if)# exit

! Virtual Loopback interface (useful for testing and router ID)
R1(config)# interface loopback 0
R1(config-if)# description Router Management / Loopback
R1(config-if)# ip address 10.255.255.1 255.255.255.255
R1(config-if)# exit
```

### 5.3 Verify Interfaces

```ios
R1# show ip interface brief                      ! Quick IP & Layer 1/2 status
R1# show interfaces gi0/0/0                      ! Detailed stats, speed, duplex, errors
R1# show interfaces status                       ! Summary table (IOS-dependent on routers)
```

---

## 6. Inter-VLAN Routing (Router-on-a-Stick)

One physical router interface carries multiple VLANs over an **802.1Q trunk** to the switch using logical sub-interfaces. Each sub-interface IP serves as the default gateway for its VLAN.

> **Prerequisite:** Configure the connected switch port as a trunk allowing all required VLANs (see Switch Reference, Section 5.3).

### 6.1 Configure Sub-Interfaces

```ios
! VLAN 10 Sub-Interface (Teacher)
R1(config)# interface gi0/0/0.10
R1(config-subif)# description Gateway for VLAN 10 (Teacher)
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 192.168.10.1 255.255.255.0
R1(config-subif)# exit

! VLAN 20 Sub-Interface (Staff)
R1(config)# interface gi0/0/0.20
R1(config-subif)# description Gateway for VLAN 20 (Staff)
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 192.168.20.1 255.255.255.0
R1(config-subif)# exit

! Optional: Dedicated Native VLAN Sub-Interface (must match switch trunk native vlan)
R1(config)# interface gi0/0/0.998
R1(config-subif)# description Native VLAN 998
R1(config-subif)# encapsulation dot1Q 998 native
R1(config-subif)# exit

! Enable the physical parent interface
R1(config)# interface gi0/0/0
R1(config-if)# description 802.1Q Trunk to SW1
R1(config-if)# no shutdown
R1(config-if)# exit
```

### 6.2 Verify Router-on-a-Stick

```ios
R1# show ip interface brief
R1# show ip route
```

---

## 7. Static, Default & Basic Dynamic Routing (RIPv2)

### 7.1 Static Route & Default Route

```ios
! Static route using next-hop IP address (recommended on Ethernet links)
R1(config)# ip route 192.168.30.0 255.255.255.0 10.0.0.2

! Default route (Gateway of Last Resort toward ISP / core router)
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1

! Floating static backup route (higher administrative distance = 5)
R1(config)# ip route 192.168.30.0 255.255.255.0 10.0.1.2 5

! Remove a static route
R1(config)# no ip route 192.168.30.0 255.255.255.0 10.0.0.2
```

### 7.2 Basic Dynamic Routing — RIPv2 (Quick Reference)

```ios
R1(config)# router rip
R1(config-router)# version 2                     ! Supports VLSM / subnet masks
R1(config-router)# no auto-summary               ! Disable classful summarization
R1(config-router)# network 192.168.10.0
R1(config-router)# network 10.0.0.0
R1(config-router)# passive-interface gi0/0/0     ! Do not advertise updates toward user LANs
R1(config-router)# default-information originate ! Optional: advertise default route to peers
R1(config-router)# exit
```

### 7.3 Verify Routing

```ios
R1# show ip route
R1# show ip route static
R1# show ip protocols
```

---

## 8. DHCP Configuration (Client, Server Pools & Relay)

### 8.1 Router Interface as a DHCP Client (ISP / WAN Link)

```ios
R1(config)# interface gi0/0/1
R1(config-if)# description WAN Uplink (DHCP)
R1(config-if)# ip address dhcp                   ! Obtain IPv4 address & gateway from ISP
R1(config-if)# no shutdown
R1(config-if)# exit
```

### 8.2 DHCP Server Pools

```ios
! 1. Exclude static IPs (gateways, servers, printers, switches)
R1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10
R1(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.10

! 2. Create DHCP pool for VLAN 10
R1(config)# ip dhcp pool VLAN10_POOL
R1(dhcp-config)# network 192.168.10.0 255.255.255.0
R1(dhcp-config)# default-router 192.168.10.1
R1(dhcp-config)# dns-server 8.8.8.8              ! Or internal DNS server (e.g., 192.168.10.50)
R1(dhcp-config)# domain-name itc.edu.kh          ! Optional: DNS domain suffix
R1(dhcp-config)# lease 7                         ! Lease duration in days (may be omitted in older PT)
R1(dhcp-config)# exit

! 3. Create DHCP pool for VLAN 20
R1(config)# ip dhcp pool VLAN20_POOL
R1(dhcp-config)# network 192.168.20.0 255.255.255.0
R1(dhcp-config)# default-router 192.168.20.1
R1(dhcp-config)# dns-server 8.8.8.8
R1(dhcp-config)# domain-name itc.edu.kh
R1(dhcp-config)# exit
```

*(Disable/enable IOS DHCP service globally with `no service dhcp` / `service dhcp`.)*

### 8.3 DHCP Relay Agent (`ip helper-address`)

Apply on the client subnet's router interface or sub-interface when the DHCP server resides on another network.

```ios
R1(config)# interface gi0/0/0.10
R1(config-subif)# ip helper-address 192.168.99.10 ! Forward DHCP broadcasts to central server
R1(config-subif)# exit
```

### 8.4 Verify DHCP

```ios
R1# show ip dhcp binding                         ! Active leases (IP, MAC, expiry)
R1# show ip dhcp pool                            ! Pool utilization and ranges
R1# show ip dhcp server statistics               ! Packet counters (DISCOVER/OFFER/REQUEST/ACK)
R1# clear ip dhcp binding *                      ! Clear all dynamic leases (use with care)
```

---

## 9. DNS Configuration

### 9.1 Router as a DNS Client

```ios
R1(config)# ip domain-lookup                     ! Enable DNS lookup (enabled by default)
R1(config)# ip domain-name itc.edu.kh            ! Default domain suffix
R1(config)# ip name-server 8.8.8.8               ! Primary DNS server
R1(config)# ip name-server 1.1.1.1               ! Secondary DNS server
```

*(To prevent mistyped CLI commands from stalling on DNS lookup, disable it with `no ip domain-lookup`.)*

### 9.2 Static Host-to-IP Mapping

```ios
R1(config)# ip host SW1 192.168.99.2
R1(config)# ip host www.itc.edu.kh 192.168.10.50
```

### 9.3 IOS Basic DNS Server (Optional)

> In Packet Tracer, DNS records (A, CNAME, etc.) are normally configured on **Server-PT → Services → DNS**. On real Cisco IOS routers that support serving DNS:

```ios
R1(config)# ip dns server                        ! Enable DNS server on the router
R1(config)# ip host www.itc.edu.kh 192.168.10.50
R1(config)# ip name-server 8.8.8.8               ! Upstream DNS forwarder
```

### 9.4 Verify & Test DNS

```ios
R1# show hosts                                   ! Static & cached host entries
R1# ping www.itc.edu.kh
R1# traceroute www.itc.edu.kh
R1# clear host *                                 ! Flush dynamic DNS cache

! On a Windows / Packet Tracer PC Command Prompt
nslookup www.itc.edu.kh
ipconfig /all
```

---

## 10. NAT/PAT & Basic Access Control Lists (ACLs)

### 10.1 PAT (NAT Overload — Many Private IPs Share One Public IP)

```ios
! 1. Mark inside (LAN) and outside (WAN) interfaces
R1(config)# interface gi0/0/0
R1(config-if)# ip nat inside
R1(config-if)# exit

R1(config)# interface gi0/0/1
R1(config-if)# ip nat outside
R1(config-if)# exit

! 2. Define which internal subnet(s) may be translated
R1(config)# access-list 1 permit 192.168.0.0 0.0.255.255

! 3. Enable PAT overloading on the WAN interface
R1(config)# ip nat inside source list 1 interface gi0/0/1 overload
```

*(Static NAT for publishing an internal server:)*

```ios
R1(config)# ip nat inside source static 192.168.10.50 203.0.113.10
```

### 10.2 Standard & Extended ACLs

> **Placement Tip:** Place **Standard ACLs** close to the *destination*; place **Extended ACLs** close to the *source*. Every ACL ends with an implicit `deny any`.

```ios
! Named Standard ACL — allow only Management subnet to reach VTY/SSH
R1(config)# ip access-list standard MGMT_ONLY
R1(config-std-nacl)# permit 192.168.99.0 0.0.0.255
R1(config-std-nacl)# deny any log
R1(config-std-nacl)# exit

! Named Extended ACL — block Telnet from VLAN 10 while permitting all other IP traffic
R1(config)# ip access-list extended BLOCK_TELNET
R1(config-ext-nacl)# deny tcp 192.168.10.0 0.0.0.255 any eq 23
R1(config-ext-nacl)# permit ip any any
R1(config-ext-nacl)# exit

! Apply Extended ACL inbound on VLAN 10 sub-interface
R1(config)# interface gi0/0/0.10
R1(config-subif)# ip access-group BLOCK_TELNET in
R1(config-subif)# exit
```

### 10.3 Verify NAT & ACLs

```ios
R1# show ip nat translations
R1# show ip nat statistics
R1# clear ip nat translation *
R1# show access-lists
```

---

## 11. Router Security & Hardening

```ios
! Strong passwords & brute-force login protection (IOS-dependent)
R1(config)# enable secret StrongEnablePass!
R1(config)# service password-encryption
R1(config)# security passwords min-length 8
R1(config)# login block-for 120 attempts 3 within 60
R1(config)# banner motd # Authorized users only! #

! Restrict VTY remote access to Management subnet + SSH v2 only
R1(config)# line vty 0 4
R1(config-line)# access-class MGMT_ONLY in
R1(config-line)# login local
R1(config-line)# transport input ssh
R1(config-line)# exec-timeout 5 0
R1(config-line)# exit

! Disable unnecessary management services & CDP on WAN/untrusted links
R1(config)# no ip http server
R1(config)# no ip http secure-server

R1(config)# interface gi0/0/1
R1(config-if)# no cdp enable
R1(config-if)# exit
```

*(To disable CDP globally across the entire router: `no cdp run`.)*

---

## 12. Verification & Troubleshooting Cheat Sheet

| Category | Command | Purpose |
| :--- | :--- | :--- |
| General | `show running-config` | View active config in RAM |
| General | `show startup-config` | View saved config in NVRAM |
| General | `show version` | IOS version, model, uptime, interfaces |
| General | `show clock` | Current system date/time |
| Interfaces | `show ip interface brief` | Quick IP & up/up status of all interfaces |
| Interfaces | `show interfaces gi0/0/0` | Detailed stats, speed, duplex, errors |
| Routing | `show ip route` | Full IPv4 routing table |
| Routing | `show ip route static` | Static routes only |
| Routing | `show ip protocols` | Active dynamic routing protocols |
| ARP | `show arp` | IP-to-MAC ARP table |
| DHCP | `show ip dhcp binding` | Active DHCP client leases |
| DHCP | `show ip dhcp pool` | Pool ranges and utilization |
| DHCP | `show ip dhcp server statistics` | DHCP message counters |
| DNS | `show hosts` | Static & cached DNS host mappings |
| NAT | `show ip nat translations` | Active NAT/PAT translation table |
| NAT | `show ip nat statistics` | NAT hits, misses, and pool info |
| ACL | `show access-lists` | ACL rules and packet match counters |
| Security | `show ip ssh` / `show ssh` | SSH version/settings and active sessions |
| Neighbors | `show cdp neighbors` | Directly connected Cisco devices |
| Connectivity | `ping <ip-or-hostname>` | Test Layer 3 reachability |
| Connectivity | `traceroute <ip-or-hostname>` | Trace hop-by-hop routing path |

---

## 13. All-in-One Quick Start Template

Copy, adjust hostnames, sub-interfaces, IPs, and credentials, then paste into Privileged EXEC mode (`R1#`).

```ios
configure terminal

! --- Basic ---
hostname R1
! Use "no ip domain-lookup" only if you want to disable DNS lookup for mistyped commands
clock timezone ICT 7
banner motd # Authorized users only! #
enable secret StrongEnablePass!
service password-encryption
username admin privilege 15 secret P@ssw0rd123

! --- Console ---
line console 0
 login local
 logging synchronous
 exec-timeout 5 0
exit

! --- DNS Client ---
ip domain-lookup
ip domain-name itc.edu.kh
ip name-server 8.8.8.8

! --- SSH v2 ---
! Note: run "crypto key generate rsa" separately if pasting (it prompts for 1024/2048 modulus)
crypto key generate rsa
ip ssh version 2
line vty 0 4
 login local
 transport input ssh
 logging synchronous
 exec-timeout 5 0
exit

! --- Router-on-a-Stick LAN Sub-Interfaces ---
interface gi0/0/0.10
 description VLAN 10 Student Gateway
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
 ip nat inside
exit

interface gi0/0/0.20
 description VLAN 20 Teacher Gateway
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
 ip nat inside
exit

interface gi0/0/0.99
 description VLAN 99 Management Gateway
 encapsulation dot1Q 99
 ip address 192.168.99.1 255.255.255.0
 ip nat inside
exit

interface gi0/0/0.998
 description Native VLAN 998
 encapsulation dot1Q 998 native
exit

interface gi0/0/0
 description 802.1Q Trunk to SW1
 no shutdown
exit

! --- WAN Interface, Default Route & PAT ---
interface gi0/0/1
 description WAN Uplink
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no cdp enable
 no shutdown
exit
ip route 0.0.0.0 0.0.0.0 203.0.113.1
access-list 1 permit 192.168.0.0 0.0.255.255
ip nat inside source list 1 interface gi0/0/1 overload

! --- DHCP Server Pools ---
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp excluded-address 192.168.20.1 192.168.20.10

ip dhcp pool VLAN10_POOL
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
 domain-name itc.edu.kh
exit

ip dhcp pool VLAN20_POOL
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 8.8.8.8
 domain-name itc.edu.kh
exit

! --- Security & Hardening ---
ip access-list standard MGMT_ONLY
 permit 192.168.99.0 0.0.0.255
 deny any log
exit

line vty 0 4
 access-class MGMT_ONLY in
exit

no ip http server
no ip http secure-server

end
clock set 08:30:00 21 DEC 2026
copy running-config startup-config
```
