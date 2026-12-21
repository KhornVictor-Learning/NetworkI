/* ==========================================================================
   Cisco Switch & Router Commands Reference — Interactive Neo-Brutalism App
   Reads readme.md live over HTTP(S), falls back seamlessly on file://
   Supports data-device="home" | "switch" | "router"
   ========================================================================== */

(() => {
  "use strict";

  // Exact snapshot of readme.md injected for offline file:// compatibility
  const EMBEDDED_README = "# Switch Configuration Commands\n\n## 1. CLI Modes \u0026 Navigation\n\n| Mode | Prompt | Enter Command |\n| :--- | :--- | :--- |\n| User EXEC | `Switch\u003e` | Default after login |\n| Privileged EXEC | `Switch#` | `enable` |\n| Global Configuration | `Switch(config)#` | `configure terminal` (`conf t`) |\n| Interface Configuration | `Switch(config-if)#` | `interface fa0/1` |\n| Interface Range | `Switch(config-if-range)#` | `interface range fa0/1 - 5` |\n| VLAN Configuration | `Switch(config-vlan)#` | `vlan 10` |\n| Line Configuration | `Switch(config-line)#` | `line console 0` / `line vty 0 15` |\n| DHCP Pool Configuration | `Switch(dhcp-config)#` | `ip dhcp pool POOL_NAME` |\n\n### Navigation \u0026 Shortcuts\n\n```ios\nSwitch\u003e enable                     ! Enter Privileged EXEC mode\nSwitch# disable                    ! Return to User EXEC mode\nSwitch# configure terminal         ! Enter Global Configuration mode\nSwitch(config)# exit               ! Move back one mode\nSwitch(config-if)# end             ! Jump directly to Privileged EXEC mode (or Ctrl+Z)\n```\n\n- `?` — Show available commands or arguments for the current position.\n- `Tab` — Auto-complete a partially typed command.\n- `Ctrl + Z` — Return directly to Privileged EXEC mode (`Switch#`).\n- `Ctrl + Shift + 6` — Abort a hung ping, traceroute, or DNS lookup.\n- `Up / Down` arrows — Cycle through command history.\n- Prefix any command with `no` to remove or disable it (e.g., `no shutdown`, `no vlan 10`).\n\n---\n\n## 2. Basic Switch Configuration\n\n### 2.1 Hostname \u0026 Banner\n\n```ios\nSwitch\u003e enable\nSwitch# configure terminal\nSwitch(config)# hostname SW1\nSW1(config)# banner motd # Authorized access only! #\n```\n\n### 2.2 Clock, Timezone \u0026 NTP\n\n\u003e **Note:** On real Cisco IOS and Packet Tracer, `clock set` runs in **Privileged EXEC** mode (`SW1#`), while `clock timezone` runs in **Global Configuration** mode (`SW1(config)#`).\n\n```ios\nSW1(config)# clock timezone ICT 7\nSW1(config)# ntp server 192.168.1.10             ! Optional: automatic time sync\nSW1(config)# exit\n\nSW1# clock set 08:30:00 21 DEC 2026              ! Manual date/time (Privileged EXEC)\nSW1# show clock\n```\n\n### 2.3 Passwords \u0026 Local User Accounts\n\n```ios\nSW1(config)# enable secret StrongEnablePass!     ! Encrypted privileged EXEC password (preferred)\nSW1(config)# service password-encryption         ! Encrypts plaintext passwords in running-config\nSW1(config)# no ip domain-lookup                 ! Prevents mistyped commands from triggering DNS lookup\n\n! Create a local administrator account (privilege 15 = full access)\nSW1(config)# username admin privilege 15 secret P@ssw0rd123\n```\n\n\u003e Avoid `enable password` in production because it is weaker than `enable secret` (which uses hashing). If both are set, `enable secret` takes precedence.\n\n### 2.4 Console Line Configuration\n\n```ios\nSW1(config)# line console 0\nSW1(config-line)# login local                    ! Authenticate using local username/secret database\nSW1(config-line)# logging synchronous            ! Prevents log messages from interrupting typing\nSW1(config-line)# exec-timeout 5 0               ! Auto-logout after 5 minutes 0 seconds\nSW1(config-line)# exit\n```\n\n*(Alternative without local usernames — password-only console login:)*\n\n```ios\nSW1(config)# line console 0\nSW1(config-line)# password ConsolePass123\nSW1(config-line)# login\nSW1(config-line)# exit\n```\n\n### 2.5 Interface Descriptions \u0026 Enabling/Disabling Ports\n\n```ios\nSW1(config)# interface fa0/1\nSW1(config-if)# description Connect to Student PC1\nSW1(config-if)# no shutdown                      ! Enable interface\nSW1(config-if)# exit\n\n! Disable unused ports\nSW1(config)# interface range fa0/21 - 23\nSW1(config-if-range)# description Unused Port\nSW1(config-if-range)# shutdown                   ! Administratively disable\nSW1(config-if-range)# exit\n```\n\n---\n\n## 3. Saving, Backup, Restore \u0026 Factory Reset\n\n| File | Storage | Description |\n| :--- | :--- | :--- |\n| `running-config` | RAM | Active configuration; lost on reboot if not saved |\n| `startup-config` | NVRAM | Saved configuration; loaded automatically at boot |\n| `vlan.dat` | Flash | Stores VLAN database on VTP server/client switches |\n\n### 3.1 Save \u0026 Verify\n\n```ios\nSW1# copy running-config startup-config          ! Save RAM config to NVRAM\nSW1# write memory                                ! Shorter equivalent (or: wr)\nSW1# show running-config                         ! View active config\nSW1# show startup-config                         ! View saved config\n```\n\n### 3.2 Backup \u0026 Restore via TFTP\n\n```ios\n! Verify reachability first\nSW1# ping 192.168.99.50\n\n! Backup running-config to TFTP server (prompts for IP \u0026 filename)\nSW1# copy running-config tftp\n\n! Restore config from TFTP server (prompts for IP \u0026 filename)\nSW1# copy tftp running-config\nSW1# copy running-config startup-config\n```\n\n### 3.3 Erase / Reset Switch to Factory Defaults\n\n```ios\nSW1# erase startup-config                        ! Delete NVRAM startup configuration\nSW1# delete flash:vlan.dat                       ! Delete stored VLAN database\nSW1# reload                                      ! Reboot switch (answer \u0027no\u0027 if asked to save)\n```\n\n---\n\n## 4. Management VLAN (SVI), Default Gateway \u0026 SSH\n\n### 4.1 Management SVI \u0026 Default Gateway\n\nA Layer 2 switch does **not** put IP addresses on physical ports; instead, assign an IP address to a Switch Virtual Interface (SVI) for remote management.\n\n```ios\nSW1(config)# vlan 99\nSW1(config-vlan)# name Management\nSW1(config-vlan)# exit\n\nSW1(config)# interface vlan 99\nSW1(config-if)# description Switch Management SVI\nSW1(config-if)# ip address 172.16.2.162 255.255.255.248\nSW1(config-if)# no shutdown\nSW1(config-if)# exit\n\n! Required so the switch can be managed from other subnets/VLANs\nSW1(config)# ip default-gateway 172.16.2.161\n```\n\n### 4.2 Enable SSH v2 (Recommended over Telnet)\n\nPrerequisites: a non-default `hostname`, an `ip domain-name`, a local user account, and generated RSA keys.\n\n```ios\nSW1(config)# hostname SW1\nSW1(config)# ip domain-name example.com          ! Newer IOS 16/17 uses: ip domain name example.com\nSW1(config)# username admin privilege 15 secret P@ssw0rd123\n\nSW1(config)# crypto key generate rsa             ! Enter modulus size: 1024 or 2048\nSW1(config)# ip ssh version 2\nSW1(config)# ip ssh time-out 60                  ! Optional: login timeout in seconds\nSW1(config)# ip ssh authentication-retries 3     ! Optional: max login attempts\n\nSW1(config)# line vty 0 15                       ! Switches usually have VTY 0–15 (routers 0–4)\nSW1(config-line)# login local                    ! Use local username/secret\nSW1(config-line)# transport input ssh            ! Allow SSH only (blocks insecure Telnet)\nSW1(config-line)# logging synchronous\nSW1(config-line)# exec-timeout 5 0\nSW1(config-line)# exit\n```\n\n### 4.3 Telnet (Reference Only — Insecure, Plaintext)\n\n```ios\nSW1(config)# line vty 0 15\nSW1(config-line)# login local\nSW1(config-line)# transport input telnet         ! Unencrypted (port 23) — avoid in production\nSW1(config-line)# exit\n```\n\n*(Use `transport input ssh telnet` only if a lab explicitly requires both, or `transport input none` to block all remote VTY access.)*\n\n### 4.4 Test \u0026 Verify SSH\n\n```ios\n! From a PC Command Prompt or another Cisco device\nssh -l admin 172.16.2.162\n\n! On the switch\nSW1# show ip ssh\nSW1# show ssh\nSW1# show ip interface brief\n```\n\n---\n\n## 5. VLANs, Access Ports \u0026 Trunking (802.1Q)\n\n### 5.1 Create, Name \u0026 Delete VLANs\n\n```ios\nSW1(config)# vlan 10\nSW1(config-vlan)# name Student\nSW1(config-vlan)# exit\n\nSW1(config)# vlan 20\nSW1(config-vlan)# name Teacher\nSW1(config-vlan)# exit\n\nSW1(config)# vlan 30\nSW1(config-vlan)# name Staff\nSW1(config-vlan)# exit\n\nSW1(config)# vlan 99\nSW1(config-vlan)# name Management\nSW1(config-vlan)# exit\n\n! Remove a VLAN\nSW1(config)# no vlan 30\n```\n\n### 5.2 Assign Access Ports\n\n```ios\n! Single access port\nSW1(config)# interface fa0/24\nSW1(config-if)# description Management Port\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 99\nSW1(config-if)# no shutdown\nSW1(config-if)# exit\n\n! Range of access ports\nSW1(config)# interface range fa0/1 - 5\nSW1(config-if-range)# description Connect to Student PC\nSW1(config-if-range)# switchport mode access\nSW1(config-if-range)# switchport access vlan 10\nSW1(config-if-range)# no shutdown\nSW1(config-if-range)# exit\n\n! Optional: Voice VLAN for IP phone + PC on the same port\nSW1(config)# vlan 150\nSW1(config-vlan)# name Voice\nSW1(config-vlan)# exit\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport voice vlan 150\nSW1(config-if)# exit\n```\n\n### 5.3 Configure 802.1Q Trunk Ports\n\n```ios\nSW1(config)# interface gi0/1\nSW1(config-if)# description Trunk to SW2\nSW1(config-if)# switchport trunk encapsulation dot1q   ! Needed on L3 switches (e.g., 3560); omit on 2960\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk native vlan 998       ! Optional: dedicated native VLAN, match on BOTH ends\nSW1(config-if)# switchport trunk allowed vlan 10,20,99 ! Restrict VLANs allowed on the trunk\nSW1(config-if)# switchport nonegotiate                 ! Disable DTP auto-negotiation (best practice)\nSW1(config-if)# no shutdown\nSW1(config-if)# exit\n```\n\n#### Modifying Allowed VLANs Without Overwriting\n\n```ios\nSW1(config-if)# switchport trunk allowed vlan add 30\nSW1(config-if)# switchport trunk allowed vlan remove 30\nSW1(config-if)# switchport trunk allowed vlan all\n```\n\n### 5.4 Verify VLANs \u0026 Trunks\n\n```ios\nSW1# show vlan brief\nSW1# show interfaces trunk\nSW1# show interfaces fa0/1 switchport\nSW1# show interfaces status\n```\n\n---\n\n## 6. Inter-VLAN Routing (Layer 3 Switch \u0026 ROAS Reference)\n\n### 6.1 Layer 3 (Multilayer) Switch Using SVIs\n\n```ios\nL3-SW(config)# ip routing                        ! Enable Layer 3 IP routing globally\n\nL3-SW(config)# vlan 10\nL3-SW(config-vlan)# name Teacher\nL3-SW(config-vlan)# exit\nL3-SW(config)# vlan 20\nL3-SW(config-vlan)# name Staff\nL3-SW(config-vlan)# exit\n\n! Create SVIs (these act as the default gateways for each VLAN)\nL3-SW(config)# interface vlan 10\nL3-SW(config-if)# ip address 192.168.10.1 255.255.255.0\nL3-SW(config-if)# no shutdown\nL3-SW(config-if)# exit\n\nL3-SW(config)# interface vlan 20\nL3-SW(config-if)# ip address 192.168.20.1 255.255.255.0\nL3-SW(config-if)# no shutdown\nL3-SW(config-if)# exit\n\n! Optional: Convert a switch port into a routed Layer 3 port (e.g., uplink to router/ISP)\nL3-SW(config)# interface gi0/1\nL3-SW(config-if)# no switchport\nL3-SW(config-if)# ip address 10.0.0.2 255.255.255.252\nL3-SW(config-if)# no shutdown\nL3-SW(config-if)# exit\n\n! Default route toward upstream router\nL3-SW(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.1\n```\n\n### 6.2 Router-on-a-Stick (ROAS) — Companion Reference\n\nOn the **switch**, configure the link to the router as a trunk (see Section 5.3). On the **router**:\n\n```ios\nRouter(config)# interface gi0/0/0.10\nRouter(config-subif)# encapsulation dot1Q 10\nRouter(config-subif)# ip address 192.168.10.1 255.255.255.0\nRouter(config-subif)# exit\n\nRouter(config)# interface gi0/0/0.20\nRouter(config-subif)# encapsulation dot1Q 20\nRouter(config-subif)# ip address 192.168.20.1 255.255.255.0\nRouter(config-subif)# exit\n\nRouter(config)# interface gi0/0/0\nRouter(config-if)# no shutdown                   ! Must enable the physical parent interface\nRouter(config-if)# exit\n```\n\n### 6.3 Verify Routing\n\n```ios\nL3-SW# show ip route\nL3-SW# show ip interface brief\n```\n\n---\n\n## 7. DHCP Configuration (Client, Server, Relay \u0026 Snooping)\n\n\u003e **Important (Layer 2 vs. Layer 3 / Router):**\n\u003e - **Layer 2 switches** (e.g., Cisco 2960 in Packet Tracer) are normally configured as **DHCP Clients** (for their SVI) and enforce **DHCP Snooping**.\n\u003e - **DHCP Server pools** and **DHCP Relay (`ip helper-address`)** are configured on a **Layer 3 switch** (e.g., 3560/3650) or a **Router**.\n\n### 7.1 Switch as a DHCP Client (Management SVI)\n\n```ios\nSW1(config)# interface vlan 99\nSW1(config-if)# ip address dhcp                  ! Request IPv4 address via DHCP\nSW1(config-if)# no shutdown\nSW1(config-if)# exit\n```\n\n### 7.2 DHCP Server Pool (Layer 3 Switch / Router)\n\n```ios\n! 1. Exclude static IPs (gateways, servers, printers, switches) BEFORE/WITH pool creation\nL3-SW(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10\nL3-SW(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.10\n\n! 2. Create DHCP pool for VLAN 10\nL3-SW(config)# ip dhcp pool VLAN10_POOL\nL3-SW(dhcp-config)# network 192.168.10.0 255.255.255.0\nL3-SW(dhcp-config)# default-router 192.168.10.1\nL3-SW(dhcp-config)# dns-server 8.8.8.8           ! Or internal DNS server IP (e.g., 192.168.10.5)\nL3-SW(dhcp-config)# domain-name itc.edu.kh       ! Optional: DNS suffix sent to clients\nL3-SW(dhcp-config)# lease 7                      ! Lease duration in days (may be omitted in older PT images)\nL3-SW(dhcp-config)# exit\n\n! 3. Create DHCP pool for VLAN 20\nL3-SW(config)# ip dhcp pool VLAN20_POOL\nL3-SW(dhcp-config)# network 192.168.20.0 255.255.255.0\nL3-SW(dhcp-config)# default-router 192.168.20.1\nL3-SW(dhcp-config)# dns-server 8.8.8.8\nL3-SW(dhcp-config)# domain-name itc.edu.kh\nL3-SW(dhcp-config)# exit\n```\n\n*(Note: To disable the IOS DHCP service completely, run `no service dhcp` in Global Config; re-enable with `service dhcp`.)*\n\n### 7.3 DHCP Relay Agent (`ip helper-address`)\n\nUse when clients and the DHCP server are in **different VLANs/subnets**. Apply on the client VLAN\u0027s gateway interface (L3 switch SVI or Router sub-interface).\n\n```ios\nL3-SW(config)# interface vlan 10\nL3-SW(config-if)# ip helper-address 192.168.99.10   ! IP of the centralized DHCP server\nL3-SW(config-if)# exit\n```\n\n### 7.4 DHCP Snooping (Switch Security Against Rogue DHCP Servers)\n\nAll ports are **untrusted** by default once snooping is enabled. Mark uplinks toward the legitimate DHCP server (or trunks leading to it) as **trusted**, and rate-limit untrusted access ports.\n\n```ios\n! Global settings\nSW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10,20\nSW1(config)# no ip dhcp snooping information option   ! Disables Option 82 (often needed on L2 access switches / PT)\n\n! Trust ONLY the port leading to the legitimate DHCP server / upstream router\nSW1(config)# interface gi0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config-if)# exit\n\n! Rate-limit untrusted client ports (packets per second)\nSW1(config)# interface range fa0/1 - 20\nSW1(config-if-range)# ip dhcp snooping limit rate 15\nSW1(config-if-range)# exit\n```\n\n### 7.5 Verify DHCP\n\n```ios\nL3-SW# show ip dhcp binding                      ! Assigned IPs, MACs, and lease expiry\nL3-SW# show ip dhcp pool                         ! Pool utilization and ranges\nL3-SW# show ip dhcp server statistics            ! Packet counters (DISCOVER/OFFER/REQUEST/ACK)\nL3-SW# clear ip dhcp binding *                   ! Clear all dynamic leases (use with care)\n\nSW1# show ip dhcp snooping                       ! Global status and trusted ports\nSW1# show ip dhcp snooping binding               ! Snooping MAC-to-IP-to-VLAN-to-Port table\n```\n\n---\n\n## 8. DNS Configuration\n\n### 8.1 Switch as a DNS Client (Resolve Hostnames from CLI)\n\n```ios\nSW1(config)# ip domain-lookup                    ! Enable DNS lookup (enabled by default)\nSW1(config)# ip domain-name itc.edu.kh           ! Default domain suffix appended to short names\nSW1(config)# ip name-server 8.8.8.8              ! Primary DNS server\nSW1(config)# ip name-server 1.1.1.1              ! Secondary DNS server (or put both on one line)\n```\n\n*(To stop mistyped CLI commands from stalling while attempting DNS lookup, disable lookup instead:)*\n\n```ios\nSW1(config)# no ip domain-lookup\n```\n\n### 8.2 Static Host-to-IP Mapping (Local Hosts Table)\n\nWorks even without an external DNS server:\n\n```ios\nSW1(config)# ip host SW2 172.16.2.163\nSW1(config)# ip host R1 172.16.2.161\nSW1(config)# ip host srv1.itc.edu.kh 192.168.10.50\n```\n\n### 8.3 IOS Basic DNS Server (Optional — Router / L3 Switch)\n\n\u003e In Packet Tracer labs, DNS records (A, CNAME, etc.) are normally configured on a **Server-PT → Services → DNS**. On real Cisco IOS routers/L3 switches that support DNS serving:\n\n```ios\nR1(config)# ip dns server                        ! Enable IOS DNS server\nR1(config)# ip host www.itc.edu.kh 192.168.10.50\nR1(config)# ip name-server 8.8.8.8               ! Upstream forwarder for unknown domains\n```\n\n### 8.4 Advertise DNS to Clients via DHCP\n\n```ios\nL3-SW(config)# ip dhcp pool VLAN10_POOL\nL3-SW(dhcp-config)# dns-server 192.168.10.50 8.8.8.8\nL3-SW(dhcp-config)# domain-name itc.edu.kh\nL3-SW(dhcp-config)# exit\n```\n\n### 8.5 Verify \u0026 Test DNS\n\n```ios\nSW1# show hosts                                  ! Static \u0026 cached host-to-IP mappings\nSW1# ping srv1.itc.edu.kh                        ! Test name resolution + reachability\nSW1# traceroute www.itc.edu.kh\nSW1# clear host *                                ! Clear dynamic DNS cache entries\n\n! On a Windows PC / Packet Tracer PC Command Prompt\nnslookup www.itc.edu.kh\nipconfig /all\n```\n\n---\n\n## 9. Interface Speed, Duplex \u0026 Status\n\nUse matching speed and duplex settings on both ends of a link (or `auto` on both ends) to avoid **duplex mismatches** (late collisions, FCS errors, severe slowdowns).\n\n```ios\nSW1(config)# interface fa0/1\nSW1(config-if)# speed 100                        ! Options depend on port: 10 | 100 | 1000 | auto\nSW1(config-if)# duplex full                      ! Options: full | half | auto\nSW1(config-if)# description Link to PC1 (100/Full)\nSW1(config-if)# no shutdown\nSW1(config-if)# exit\n```\n\n### Common Notes\n\n- **FastEthernet (`Fa`)** supports `speed 10 | 100 | auto`.\n- **GigabitEthernet (`Gi`)** typically supports `speed 10 | 100 | 1000 | auto` (some fiber SFPs are fixed `1000`).\n- **Auto-MDIX** (automatic crossover detection, enabled by default on modern Catalyst switches):\n  ```ios\n  SW1(config-if)# speed auto\n  SW1(config-if)# duplex auto\n  SW1(config-if)# mdix auto\n  ```\n- Remember: **Do not** hardcode `full` on one side and leave `auto` on the other — the `auto` side falls back to `half`, creating a duplex mismatch.\n\n### Verify Speed \u0026 Duplex\n\n```ios\nSW1# show interfaces status                      ! Summary: Port, Status, VLAN, Duplex, Speed, Type\nSW1# show interfaces fa0/1                       ! Detailed: line/protocol state, speed, duplex, errors, collisions\nSW1# show interfaces fa0/1 status\nSW1# show running-config interface fa0/1\n```\n\n---\n\n## 10. Link Aggregation / EtherChannel (LACP)\n\nBundles multiple physical links between switches into one logical **Port-Channel** for higher bandwidth and redundancy. All member ports must have matching **speed, duplex, trunk/access mode, native VLAN, and allowed VLANs**.\n\n### 10.1 Configure LACP EtherChannel + Trunk (Both Switches)\n\n```ios\n! 1. Assign physical member interfaces to channel-group 1 using LACP active\nSW1(config)# interface range gi0/1 - 2\nSW1(config-if-range)# channel-group 1 mode active\nSW1(config-if-range)# no shutdown\nSW1(config-if-range)# exit\n\n! 2. Configure the logical Port-Channel interface as a trunk\nSW1(config)# interface port-channel 1\nSW1(config-if)# description LACP Trunk to SW2\nSW1(config-if)# switchport trunk encapsulation dot1q    ! Omit on 2960 L2 switches\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20\nSW1(config-if)# exit\n```\n\n*(Repeat identical settings on `SW2`.)*\n\n### 10.2 EtherChannel Modes Quick Table\n\n| Mode | Protocol | Behavior | Valid Peer Modes |\n| :--- | :--- | :--- | :--- |\n| `active` | LACP (IEEE 802.3ad) | Actively negotiates | `active`, `passive` |\n| `passive` | LACP (IEEE 802.3ad) | Waits to negotiate | `active` |\n| `desirable` | PAgP (Cisco) | Actively negotiates | `desirable`, `auto` |\n| `auto` | PAgP (Cisco) | Waits to negotiate | `desirable` |\n| `on` | Static (none) | Forces channel on without negotiation | `on` only |\n\n\u003e Never mix LACP (`active`/`passive`) with PAgP (`desirable`/`auto`) or `on` on opposite ends.\n\n### 10.3 Verify EtherChannel\n\n```ios\nSW1# show etherchannel summary                   ! Look for (SU) = Layer 2 Up, (P) = Bundled in Port-Channel\nSW1# show etherchannel detail\nSW1# show interfaces port-channel 1\nSW1# show interfaces trunk\n```\n\n---\n\n## 11. Switch Security\n\n### 11.1 Device Access \u0026 Password Hardening\n\n```ios\nSW1(config)# enable secret StrongEnablePass!\nSW1(config)# service password-encryption\nSW1(config)# security passwords min-length 8     ! Enforce minimum password length (IOS-dependent)\nSW1(config)# login block-for 120 attempts 3 within 60   ! Brute-force lockout (IOS-dependent)\nSW1(config)# banner motd # Authorized access only! #\n\n! Restrict SSH/VTY access to the Management subnet only\nSW1(config)# access-list 10 permit 172.16.2.160 0.0.0.7\nSW1(config)# line vty 0 15\nSW1(config-line)# access-class 10 in\nSW1(config-line)# login local\nSW1(config-line)# transport input ssh\nSW1(config-line)# exec-timeout 5 0\nSW1(config-line)# exit\n```\n\n### 11.2 Port Security (End-Device Access Ports Only)\n\n\u003e **Important:** Apply port security **only on access ports facing end devices** — never on inter-switch trunks or EtherChannel links.\n\n```ios\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access           ! Required before enabling port security\nSW1(config-if)# switchport port-security         ! Enable port security on the interface\nSW1(config-if)# switchport port-security maximum 1\nSW1(config-if)# switchport port-security mac-address sticky\nSW1(config-if)# switchport port-security violation restrict\nSW1(config-if)# exit\n```\n\n*(Static MAC address alternative instead of `sticky`:)*\n\n```ios\nSW1(config-if)# switchport port-security mac-address aaaa.bbbb.cccc\n```\n\n#### Violation Modes Comparison\n\n| Mode | Drops Unauthorized Frames? | Sends Syslog / SNMP Trap? | Shuts Down Port (`err-disabled`)? | Increments Violation Counter? |\n| :--- | :---: | :---: | :---: | :---: |\n| `protect` | Yes | No | No | No |\n| `restrict` | Yes | Yes | No | Yes |\n| `shutdown` *(default)* | Yes | Yes | Yes | Yes |\n\n#### Recover an `err-disabled` Port\n\n```ios\n! Manual recovery\nSW1(config)# interface fa0/1\nSW1(config-if)# shutdown\nSW1(config-if)# no shutdown\nSW1(config-if)# exit\n\n! Optional: automatic recovery after 300 seconds\nSW1(config)# errdisable recovery cause psecure-violation\nSW1(config)# errdisable recovery interval 300\n```\n\n#### Verify \u0026 Clear Port Security\n\n```ios\nSW1# show port-security\nSW1# show port-security interface fa0/1\nSW1# show port-security address\nSW1# clear port-security sticky                  ! Clears dynamically learned sticky MACs\n```\n\n### 11.3 Unused Ports \u0026 Native VLAN Hardening\n\n```ios\n! Park unused ports in a dedicated blackhole VLAN and shut them down\nSW1(config)# vlan 999\nSW1(config-vlan)# name Unused_Ports\nSW1(config-vlan)# exit\n\nSW1(config)# interface range fa0/21 - 23\nSW1(config-if-range)# description Disabled - Unused Port\nSW1(config-if-range)# switchport mode access\nSW1(config-if-range)# switchport access vlan 999\nSW1(config-if-range)# switchport nonegotiate\nSW1(config-if-range)# shutdown\nSW1(config-if-range)# exit\n\n! On trunk ports, move native VLAN away from VLAN 1 (use a dedicated VLAN) and disable DTP\nSW1(config)# vlan 998\nSW1(config-vlan)# name Native_Trunk\nSW1(config-vlan)# exit\nSW1(config)# interface gi0/1\nSW1(config-if)# switchport trunk native vlan 998\nSW1(config-if)# switchport nonegotiate\nSW1(config-if)# exit\n```\n\n### 11.4 Spanning Tree Protection (PortFast \u0026 BPDU Guard)\n\nApply on **end-device access ports** so hosts get immediate connectivity (PortFast) and rogue switches plugged into user ports are shut down (BPDU Guard).\n\n```ios\n! Per-interface\nSW1(config)# interface range fa0/1 - 20\nSW1(config-if-range)# spanning-tree portfast\nSW1(config-if-range)# spanning-tree bpduguard enable\nSW1(config-if-range)# exit\n\n! Or globally for all access ports\nSW1(config)# spanning-tree portfast default\nSW1(config)# spanning-tree portfast bpduguard default\n```\n\n### 11.5 Dynamic ARP Inspection (DAI) \u0026 DHCP Snooping\n\nDAI prevents ARP spoofing/poisoning by validating ARP packets against the **DHCP Snooping binding table** (configure DHCP Snooping in [Section 7.4](#74-dhcp-snooping-switch-security-against-rogue-dhcp-servers) first).\n\n```ios\nSW1(config)# ip arp inspection vlan 10,20\n\n! Mark uplink/trunk port as trusted\nSW1(config)# interface gi0/1\nSW1(config-if)# ip arp inspection trust\nSW1(config-if)# exit\n\n! Rate-limit untrusted access ports\nSW1(config)# interface range fa0/1 - 20\nSW1(config-if-range)# ip arp inspection limit rate 15\nSW1(config-if-range)# exit\n```\n\n### 11.6 Storm Control \u0026 CDP Hardening\n\n```ios\n! Limit broadcast storms on access ports (20% of interface bandwidth)\nSW1(config)# interface range fa0/1 - 20\nSW1(config-if-range)# storm-control broadcast level 20.00\nSW1(config-if-range)# exit\n\n! Disable Cisco Discovery Protocol (CDP) on untrusted ports or globally\nSW1(config)# interface range fa0/1 - 20\nSW1(config-if-range)# no cdp enable\nSW1(config-if-range)# exit\n\nSW1(config)# no cdp run                          ! Global disable (disables CDP on all ports)\n```\n\n---\n\n## 12. Verification, MAC Table \u0026 Troubleshooting Cheat Sheet\n\n| Category | Command | Purpose |\n| :--- | :--- | :--- |\n| General | `show running-config` | View active config in RAM |\n| General | `show startup-config` | View saved config in NVRAM |\n| General | `show version` | IOS version, model, uptime, serial |\n| General | `show clock` | Current system date/time |\n| Interfaces | `show ip interface brief` | Quick IP \u0026 up/down status of SVIs/ports |\n| Interfaces | `show interfaces status` | Port status, VLAN, duplex, speed, type |\n| Interfaces | `show interfaces fa0/1` | Detailed counters, speed, duplex, errors |\n| MAC / ARP | `show mac address-table` | Learned MAC-to-port-to-VLAN mappings |\n| MAC / ARP | `show mac address-table dynamic` | Dynamically learned MACs only |\n| MAC / ARP | `clear mac address-table dynamic` | Flush dynamic MAC entries |\n| MAC / ARP | `show arp` | IP-to-MAC ARP table |\n| VLAN / Trunk | `show vlan brief` | VLAN IDs, names, and access port membership |\n| VLAN / Trunk | `show interfaces trunk` | Active trunks, native VLAN, allowed VLANs |\n| VLAN / Trunk | `show interfaces fa0/1 switchport` | Access/trunk/DTP operational \u0026 admin mode |\n| EtherChannel | `show etherchannel summary` | Port-Channel status and member ports |\n| Routing | `show ip route` | Layer 3 routing table (L3 switch/router) |\n| DHCP | `show ip dhcp binding` | Active DHCP leases (L3 switch/router) |\n| DHCP | `show ip dhcp pool` | DHCP pool stats and ranges |\n| DHCP | `show ip dhcp snooping` | Snooping status \u0026 trusted interfaces |\n| DHCP | `show ip dhcp snooping binding` | Learned snooping bindings |\n| DNS | `show hosts` | Static and cached DNS host entries |\n| Security | `show port-security` | Summary of all port-security interfaces |\n| Security | `show port-security interface fa0/1` | Violation mode, max MACs, violation count |\n| Security | `show port-security address` | Static/sticky/dynamic secure MAC list |\n| Security | `show ip ssh` / `show ssh` | SSH version/settings and active sessions |\n| Security | `show ip arp inspection` | DAI status and statistics |\n| Security | `show interfaces err-disabled` | Ports shut down by security/error triggers |\n| Neighbors | `show cdp neighbors` | Directly connected Cisco devices |\n| Connectivity | `ping \u003cip-or-hostname\u003e` | Test Layer 3 reachability |\n| Connectivity | `traceroute \u003cip-or-hostname\u003e` | Trace hop-by-hop path |\n\n---\n\n## 13. All-in-One Quick Start Template\n\nCopy, adjust the hostnames, VLANs, interfaces, IPs, and passwords, then paste into Privileged EXEC mode (`SW1#`).\n\n```ios\nconfigure terminal\n\n! --- Basic ---\nhostname SW1\n! Use \"no ip domain-lookup\" only if you want to disable DNS resolution for mistyped commands\nclock timezone ICT 7\nbanner motd # Authorized access only! #\nenable secret StrongEnablePass!\nservice password-encryption\nusername admin privilege 15 secret P@ssw0rd123\n\n! --- Console ---\nline console 0\n login local\n logging synchronous\n exec-timeout 5 0\nexit\n\n! --- DNS Client ---\nip domain-lookup\nip domain-name itc.edu.kh\nip name-server 8.8.8.8\n\n! --- VLANs ---\nvlan 10\n name Student\nexit\nvlan 20\n name Teacher\nexit\nvlan 99\n name Management\nexit\nvlan 998\n name Native_Trunk\nexit\nvlan 999\n name Unused_Ports\nexit\n\n! --- Management SVI \u0026 Default Gateway ---\ninterface vlan 99\n description Switch Management\n ip address 192.168.99.2 255.255.255.0\n no shutdown\nexit\nip default-gateway 192.168.99.1\n\n! --- SSH v2 ---\n! Note: run \"crypto key generate rsa\" separately if pasting (it prompts for 1024/2048 modulus)\ncrypto key generate rsa\nip ssh version 2\nline vty 0 15\n login local\n transport input ssh\n logging synchronous\n exec-timeout 5 0\nexit\n\n! --- Access Ports + Speed/Duplex + Port Security + PortFast/BPDU Guard ---\ninterface range fa0/1 - 10\n description Student PCs\n switchport mode access\n switchport access vlan 10\n speed 100\n duplex full\n switchport port-security\n switchport port-security maximum 1\n switchport port-security mac-address sticky\n switchport port-security violation restrict\n spanning-tree portfast\n spanning-tree bpduguard enable\n no shutdown\nexit\n\ninterface range fa0/11 - 20\n description Teacher PCs\n switchport mode access\n switchport access vlan 20\n switchport port-security\n switchport port-security maximum 1\n switchport port-security mac-address sticky\n switchport port-security violation restrict\n spanning-tree portfast\n spanning-tree bpduguard enable\n no shutdown\nexit\n\ninterface fa0/24\n description Management PC\n switchport mode access\n switchport access vlan 99\n no shutdown\nexit\n\n! --- Unused Ports ---\ninterface range fa0/21 - 23\n description Unused\n switchport mode access\n switchport access vlan 999\n switchport nonegotiate\n shutdown\nexit\n\n! --- LACP Trunk Uplink ---\ninterface range gi0/1 - 2\n channel-group 1 mode active\n no shutdown\nexit\ninterface port-channel 1\n description LACP Trunk to SW2\n switchport mode trunk\n switchport trunk native vlan 998\n switchport trunk allowed vlan 10,20,99\n switchport nonegotiate\nexit\n\n! --- DHCP Snooping ---\nip dhcp snooping\nip dhcp snooping vlan 10,20\nno ip dhcp snooping information option\ninterface port-channel 1\n ip dhcp snooping trust\nexit\ninterface range fa0/1 - 20\n ip dhcp snooping limit rate 15\nexit\n\nend\nclock set 08:30:00 21 DEC 2026\ncopy running-config startup-config\n```\n\n---\n\n# Router Configuration Commands\n\n## 1. CLI Modes \u0026 Navigation\n\n| Mode | Prompt | Enter Command |\n| :--- | :--- | :--- |\n| User EXEC | `Router\u003e` | Default after login |\n| Privileged EXEC | `Router#` | `enable` |\n| Global Configuration | `Router(config)#` | `configure terminal` (`conf t`) |\n| Interface Configuration | `Router(config-if)#` | `interface gi0/0/0` |\n| Sub-Interface Configuration | `Router(config-subif)#` | `interface gi0/0/0.10` |\n| Line Configuration | `Router(config-line)#` | `line console 0` / `line vty 0 4` |\n| Router Protocol Configuration | `Router(config-router)#` | `router rip` |\n| DHCP Pool Configuration | `Router(dhcp-config)#` | `ip dhcp pool POOL_NAME` |\n\n### Navigation \u0026 Shortcuts\n\n```ios\nRouter\u003e enable                     ! Enter Privileged EXEC mode\nRouter# disable                    ! Return to User EXEC mode\nRouter# configure terminal         ! Enter Global Configuration mode\nRouter(config)# exit               ! Move back one mode\nRouter(config-if)# end             ! Jump directly to Privileged EXEC mode (or Ctrl+Z)\n```\n\n- `?` — Show available commands or arguments for the current position.\n- `Tab` — Auto-complete a partially typed command.\n- `Ctrl + Z` — Return directly to Privileged EXEC mode (`Router#`).\n- `Ctrl + Shift + 6` — Abort a hung ping, traceroute, or DNS lookup.\n- `Up / Down` arrows — Cycle through command history.\n- Prefix any command with `no` to remove or disable it (e.g., `no shutdown`, `no ip route ...`).\n\n---\n\n## 2. Basic Router Configuration\n\n### 2.1 Hostname \u0026 Banner\n\n```ios\nRouter\u003e enable\nRouter# configure terminal\nRouter(config)# hostname R1\nR1(config)# banner motd # Authorized users only! #\n```\n\n### 2.2 Clock, Timezone \u0026 NTP\n\n\u003e **Note:** On real Cisco IOS and Packet Tracer, `clock set` runs in **Privileged EXEC** mode (`R1#`), while `clock timezone` runs in **Global Configuration** mode (`R1(config)#`).\n\n```ios\nR1(config)# clock timezone ICT 7\nR1(config)# ntp server 192.168.10.10             ! Optional: automatic time sync\nR1(config)# exit\n\nR1# clock set 08:30:00 21 DEC 2026               ! Manual date/time (Privileged EXEC)\nR1# show clock\n```\n\n### 2.3 Passwords \u0026 Local User Accounts\n\n```ios\nR1(config)# enable secret StrongEnablePass!      ! Encrypted privileged EXEC password (preferred)\nR1(config)# service password-encryption          ! Encrypts plaintext passwords in running-config\nR1(config)# no ip domain-lookup                  ! Prevents mistyped commands from triggering DNS lookup\n\n! Create a local administrator account (privilege 15 = full access)\nR1(config)# username admin privilege 15 secret P@ssw0rd123\n```\n\n\u003e Avoid `enable password` because it uses weaker protection than `enable secret`. If both are set, `enable secret` takes precedence.\n\n### 2.4 Console Line Configuration\n\n```ios\nR1(config)# line console 0\nR1(config-line)# login local                     ! Authenticate using local username/secret database\nR1(config-line)# logging synchronous             ! Prevents log messages from interrupting typing\nR1(config-line)# exec-timeout 5 0                ! Auto-logout after 5 minutes 0 seconds\nR1(config-line)# exit\n```\n\n*(Alternative password-only console login:)*\n\n```ios\nR1(config)# line console 0\nR1(config-line)# password ConsolePass123\nR1(config-line)# login\nR1(config-line)# exit\n```\n\n---\n\n## 3. Saving, Backup, Restore \u0026 Factory Reset\n\n| File | Storage | Description |\n| :--- | :--- | :--- |\n| `running-config` | RAM | Active configuration; lost on reboot if not saved |\n| `startup-config` | NVRAM | Saved configuration; loaded automatically at boot |\n\n### 3.1 Save \u0026 Verify\n\n```ios\nR1# copy running-config startup-config           ! Save RAM config to NVRAM\nR1# write memory                                 ! Shorter equivalent (or: wr)\nR1# show running-config                          ! View active config\nR1# show startup-config                          ! View saved config\n```\n\n### 3.2 Backup \u0026 Restore via TFTP\n\n```ios\n! Verify reachability first\nR1# ping 192.168.10.50\n\n! Backup running-config to TFTP server (prompts for IP \u0026 filename)\nR1# copy running-config tftp\n\n! Restore config from TFTP server (prompts for IP \u0026 filename)\nR1# copy tftp running-config\nR1# copy running-config startup-config\n```\n\n### 3.3 Erase / Reset Router to Factory Defaults\n\n```ios\nR1# erase startup-config                         ! Delete NVRAM startup configuration\nR1# reload                                       ! Reboot router (answer \u0027no\u0027 if asked to save)\n```\n\n---\n\n## 4. Remote Access via SSH (and Telnet Reference)\n\nPrerequisites: a non-default `hostname`, an `ip domain-name`, a local user account, and generated RSA keys.\n\n### 4.1 Enable SSH v2 (Recommended)\n\n```ios\nR1(config)# hostname R1\nR1(config)# ip domain-name example.com           ! Newer IOS 16/17 uses: ip domain name example.com\nR1(config)# username admin privilege 15 secret P@ssw0rd123\n\nR1(config)# crypto key generate rsa              ! Enter modulus size: 1024 or 2048\nR1(config)# ip ssh version 2\nR1(config)# ip ssh time-out 60                   ! Optional: login timeout in seconds\nR1(config)# ip ssh authentication-retries 3      ! Optional: max login attempts\n\nR1(config)# line vty 0 4                         ! Routers typically have VTY lines 0–4\nR1(config-line)# login local                     ! Authenticate against local user database\nR1(config-line)# transport input ssh             ! Allow SSH only (blocks insecure Telnet)\nR1(config-line)# logging synchronous\nR1(config-line)# exec-timeout 5 0\nR1(config-line)# exit\n```\n\n### 4.2 Telnet (Reference Only — Insecure, Plaintext)\n\n```ios\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input telnet          ! Unencrypted (port 23) — avoid in production\nR1(config-line)# exit\n```\n\n### 4.3 Test \u0026 Verify SSH\n\n```ios\n! From a PC Command Prompt or another Cisco device\nssh -l admin 192.168.10.1\n\n! On the router\nR1# show ip ssh\nR1# show ssh\n```\n\n---\n\n## 5. Router Interfaces (Physical, Speed/Duplex \u0026 Loopback)\n\n\u003e **Interface Naming:** ISR 4321/4331 routers use 3-part names (`Gi0/0/0`, `Gi0/0/1`); older 1941/2911 models use 2-part names (`Gi0/0`, `Gi0/1`). Unlike switch ports, router interfaces are **administratively down by default** and require `no shutdown`.\n\n### 5.1 Configure Physical LAN \u0026 WAN Interfaces\n\n```ios\n! LAN Interface (e.g., Teacher Network)\nR1(config)# interface gi0/0/0\nR1(config-if)# description Connect to Teacher Switch\nR1(config-if)# ip address 192.168.2.1 255.255.255.128\nR1(config-if)# no shutdown\nR1(config-if)# exit\n\n! LAN Interface (e.g., Student Network)\nR1(config)# interface gi0/0/1\nR1(config-if)# description Connect to Student Switch\nR1(config-if)# ip address 192.168.0.1 255.255.254.0\nR1(config-if)# no shutdown\nR1(config-if)# exit\n\n! Disable an unused interface\nR1(config)# interface gi0/0/2\nR1(config-if)# description Unused Interface\nR1(config-if)# shutdown\nR1(config-if)# exit\n```\n\n### 5.2 Speed, Duplex \u0026 Loopback Interface\n\n```ios\n! Match speed/duplex on both ends (or leave auto on both ends)\nR1(config)# interface gi0/0/0\nR1(config-if)# speed 1000                        ! Options depend on port: 10 | 100 | 1000 | auto\nR1(config-if)# duplex full                       ! Options: full | half | auto\nR1(config-if)# exit\n\n! Virtual Loopback interface (useful for testing and router ID)\nR1(config)# interface loopback 0\nR1(config-if)# description Router Management / Loopback\nR1(config-if)# ip address 10.255.255.1 255.255.255.255\nR1(config-if)# exit\n```\n\n### 5.3 Verify Interfaces\n\n```ios\nR1# show ip interface brief                      ! Quick IP \u0026 Layer 1/2 status\nR1# show interfaces gi0/0/0                      ! Detailed stats, speed, duplex, errors\nR1# show interfaces status                       ! Summary table (IOS-dependent on routers)\n```\n\n---\n\n## 6. Inter-VLAN Routing (Router-on-a-Stick)\n\nOne physical router interface carries multiple VLANs over an **802.1Q trunk** to the switch using logical sub-interfaces. Each sub-interface IP serves as the default gateway for its VLAN.\n\n\u003e **Prerequisite:** Configure the connected switch port as a trunk allowing all required VLANs (see Switch Reference, Section 5.3).\n\n### 6.1 Configure Sub-Interfaces\n\n```ios\n! VLAN 10 Sub-Interface (Teacher)\nR1(config)# interface gi0/0/0.10\nR1(config-subif)# description Gateway for VLAN 10 (Teacher)\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 192.168.10.1 255.255.255.0\nR1(config-subif)# exit\n\n! VLAN 20 Sub-Interface (Staff)\nR1(config)# interface gi0/0/0.20\nR1(config-subif)# description Gateway for VLAN 20 (Staff)\nR1(config-subif)# encapsulation dot1Q 20\nR1(config-subif)# ip address 192.168.20.1 255.255.255.0\nR1(config-subif)# exit\n\n! Optional: Dedicated Native VLAN Sub-Interface (must match switch trunk native vlan)\nR1(config)# interface gi0/0/0.998\nR1(config-subif)# description Native VLAN 998\nR1(config-subif)# encapsulation dot1Q 998 native\nR1(config-subif)# exit\n\n! Enable the physical parent interface\nR1(config)# interface gi0/0/0\nR1(config-if)# description 802.1Q Trunk to SW1\nR1(config-if)# no shutdown\nR1(config-if)# exit\n```\n\n### 6.2 Verify Router-on-a-Stick\n\n```ios\nR1# show ip interface brief\nR1# show ip route\n```\n\n---\n\n## 7. Static, Default \u0026 Basic Dynamic Routing (RIPv2)\n\n### 7.1 Static Route \u0026 Default Route\n\n```ios\n! Static route using next-hop IP address (recommended on Ethernet links)\nR1(config)# ip route 192.168.30.0 255.255.255.0 10.0.0.2\n\n! Default route (Gateway of Last Resort toward ISP / core router)\nR1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1\n\n! Floating static backup route (higher administrative distance = 5)\nR1(config)# ip route 192.168.30.0 255.255.255.0 10.0.1.2 5\n\n! Remove a static route\nR1(config)# no ip route 192.168.30.0 255.255.255.0 10.0.0.2\n```\n\n### 7.2 Basic Dynamic Routing — RIPv2 (Quick Reference)\n\n```ios\nR1(config)# router rip\nR1(config-router)# version 2                     ! Supports VLSM / subnet masks\nR1(config-router)# no auto-summary               ! Disable classful summarization\nR1(config-router)# network 192.168.10.0\nR1(config-router)# network 10.0.0.0\nR1(config-router)# passive-interface gi0/0/0     ! Do not advertise updates toward user LANs\nR1(config-router)# default-information originate ! Optional: advertise default route to peers\nR1(config-router)# exit\n```\n\n### 7.3 Verify Routing\n\n```ios\nR1# show ip route\nR1# show ip route static\nR1# show ip protocols\n```\n\n---\n\n## 8. DHCP Configuration (Client, Server Pools \u0026 Relay)\n\n### 8.1 Router Interface as a DHCP Client (ISP / WAN Link)\n\n```ios\nR1(config)# interface gi0/0/1\nR1(config-if)# description WAN Uplink (DHCP)\nR1(config-if)# ip address dhcp                   ! Obtain IPv4 address \u0026 gateway from ISP\nR1(config-if)# no shutdown\nR1(config-if)# exit\n```\n\n### 8.2 DHCP Server Pools\n\n```ios\n! 1. Exclude static IPs (gateways, servers, printers, switches)\nR1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10\nR1(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.10\n\n! 2. Create DHCP pool for VLAN 10\nR1(config)# ip dhcp pool VLAN10_POOL\nR1(dhcp-config)# network 192.168.10.0 255.255.255.0\nR1(dhcp-config)# default-router 192.168.10.1\nR1(dhcp-config)# dns-server 8.8.8.8              ! Or internal DNS server (e.g., 192.168.10.50)\nR1(dhcp-config)# domain-name itc.edu.kh          ! Optional: DNS domain suffix\nR1(dhcp-config)# lease 7                         ! Lease duration in days (may be omitted in older PT)\nR1(dhcp-config)# exit\n\n! 3. Create DHCP pool for VLAN 20\nR1(config)# ip dhcp pool VLAN20_POOL\nR1(dhcp-config)# network 192.168.20.0 255.255.255.0\nR1(dhcp-config)# default-router 192.168.20.1\nR1(dhcp-config)# dns-server 8.8.8.8\nR1(dhcp-config)# domain-name itc.edu.kh\nR1(dhcp-config)# exit\n```\n\n*(Disable/enable IOS DHCP service globally with `no service dhcp` / `service dhcp`.)*\n\n### 8.3 DHCP Relay Agent (`ip helper-address`)\n\nApply on the client subnet\u0027s router interface or sub-interface when the DHCP server resides on another network.\n\n```ios\nR1(config)# interface gi0/0/0.10\nR1(config-subif)# ip helper-address 192.168.99.10 ! Forward DHCP broadcasts to central server\nR1(config-subif)# exit\n```\n\n### 8.4 Verify DHCP\n\n```ios\nR1# show ip dhcp binding                         ! Active leases (IP, MAC, expiry)\nR1# show ip dhcp pool                            ! Pool utilization and ranges\nR1# show ip dhcp server statistics               ! Packet counters (DISCOVER/OFFER/REQUEST/ACK)\nR1# clear ip dhcp binding *                      ! Clear all dynamic leases (use with care)\n```\n\n---\n\n## 9. DNS Configuration\n\n### 9.1 Router as a DNS Client\n\n```ios\nR1(config)# ip domain-lookup                     ! Enable DNS lookup (enabled by default)\nR1(config)# ip domain-name itc.edu.kh            ! Default domain suffix\nR1(config)# ip name-server 8.8.8.8               ! Primary DNS server\nR1(config)# ip name-server 1.1.1.1               ! Secondary DNS server\n```\n\n*(To prevent mistyped CLI commands from stalling on DNS lookup, disable it with `no ip domain-lookup`.)*\n\n### 9.2 Static Host-to-IP Mapping\n\n```ios\nR1(config)# ip host SW1 192.168.99.2\nR1(config)# ip host www.itc.edu.kh 192.168.10.50\n```\n\n### 9.3 IOS Basic DNS Server (Optional)\n\n\u003e In Packet Tracer, DNS records (A, CNAME, etc.) are normally configured on **Server-PT → Services → DNS**. On real Cisco IOS routers that support serving DNS:\n\n```ios\nR1(config)# ip dns server                        ! Enable DNS server on the router\nR1(config)# ip host www.itc.edu.kh 192.168.10.50\nR1(config)# ip name-server 8.8.8.8               ! Upstream DNS forwarder\n```\n\n### 9.4 Verify \u0026 Test DNS\n\n```ios\nR1# show hosts                                   ! Static \u0026 cached host entries\nR1# ping www.itc.edu.kh\nR1# traceroute www.itc.edu.kh\nR1# clear host *                                 ! Flush dynamic DNS cache\n\n! On a Windows / Packet Tracer PC Command Prompt\nnslookup www.itc.edu.kh\nipconfig /all\n```\n\n---\n\n## 10. NAT/PAT \u0026 Basic Access Control Lists (ACLs)\n\n### 10.1 PAT (NAT Overload — Many Private IPs Share One Public IP)\n\n```ios\n! 1. Mark inside (LAN) and outside (WAN) interfaces\nR1(config)# interface gi0/0/0\nR1(config-if)# ip nat inside\nR1(config-if)# exit\n\nR1(config)# interface gi0/0/1\nR1(config-if)# ip nat outside\nR1(config-if)# exit\n\n! 2. Define which internal subnet(s) may be translated\nR1(config)# access-list 1 permit 192.168.0.0 0.0.255.255\n\n! 3. Enable PAT overloading on the WAN interface\nR1(config)# ip nat inside source list 1 interface gi0/0/1 overload\n```\n\n*(Static NAT for publishing an internal server:)*\n\n```ios\nR1(config)# ip nat inside source static 192.168.10.50 203.0.113.10\n```\n\n### 10.2 Standard \u0026 Extended ACLs\n\n\u003e **Placement Tip:** Place **Standard ACLs** close to the *destination*; place **Extended ACLs** close to the *source*. Every ACL ends with an implicit `deny any`.\n\n```ios\n! Named Standard ACL — allow only Management subnet to reach VTY/SSH\nR1(config)# ip access-list standard MGMT_ONLY\nR1(config-std-nacl)# permit 192.168.99.0 0.0.0.255\nR1(config-std-nacl)# deny any log\nR1(config-std-nacl)# exit\n\n! Named Extended ACL — block Telnet from VLAN 10 while permitting all other IP traffic\nR1(config)# ip access-list extended BLOCK_TELNET\nR1(config-ext-nacl)# deny tcp 192.168.10.0 0.0.0.255 any eq 23\nR1(config-ext-nacl)# permit ip any any\nR1(config-ext-nacl)# exit\n\n! Apply Extended ACL inbound on VLAN 10 sub-interface\nR1(config)# interface gi0/0/0.10\nR1(config-subif)# ip access-group BLOCK_TELNET in\nR1(config-subif)# exit\n```\n\n### 10.3 Verify NAT \u0026 ACLs\n\n```ios\nR1# show ip nat translations\nR1# show ip nat statistics\nR1# clear ip nat translation *\nR1# show access-lists\n```\n\n---\n\n## 11. Router Security \u0026 Hardening\n\n```ios\n! Strong passwords \u0026 brute-force login protection (IOS-dependent)\nR1(config)# enable secret StrongEnablePass!\nR1(config)# service password-encryption\nR1(config)# security passwords min-length 8\nR1(config)# login block-for 120 attempts 3 within 60\nR1(config)# banner motd # Authorized users only! #\n\n! Restrict VTY remote access to Management subnet + SSH v2 only\nR1(config)# line vty 0 4\nR1(config-line)# access-class MGMT_ONLY in\nR1(config-line)# login local\nR1(config-line)# transport input ssh\nR1(config-line)# exec-timeout 5 0\nR1(config-line)# exit\n\n! Disable unnecessary management services \u0026 CDP on WAN/untrusted links\nR1(config)# no ip http server\nR1(config)# no ip http secure-server\n\nR1(config)# interface gi0/0/1\nR1(config-if)# no cdp enable\nR1(config-if)# exit\n```\n\n*(To disable CDP globally across the entire router: `no cdp run`.)*\n\n---\n\n## 12. Verification \u0026 Troubleshooting Cheat Sheet\n\n| Category | Command | Purpose |\n| :--- | :--- | :--- |\n| General | `show running-config` | View active config in RAM |\n| General | `show startup-config` | View saved config in NVRAM |\n| General | `show version` | IOS version, model, uptime, interfaces |\n| General | `show clock` | Current system date/time |\n| Interfaces | `show ip interface brief` | Quick IP \u0026 up/up status of all interfaces |\n| Interfaces | `show interfaces gi0/0/0` | Detailed stats, speed, duplex, errors |\n| Routing | `show ip route` | Full IPv4 routing table |\n| Routing | `show ip route static` | Static routes only |\n| Routing | `show ip protocols` | Active dynamic routing protocols |\n| ARP | `show arp` | IP-to-MAC ARP table |\n| DHCP | `show ip dhcp binding` | Active DHCP client leases |\n| DHCP | `show ip dhcp pool` | Pool ranges and utilization |\n| DHCP | `show ip dhcp server statistics` | DHCP message counters |\n| DNS | `show hosts` | Static \u0026 cached DNS host mappings |\n| NAT | `show ip nat translations` | Active NAT/PAT translation table |\n| NAT | `show ip nat statistics` | NAT hits, misses, and pool info |\n| ACL | `show access-lists` | ACL rules and packet match counters |\n| Security | `show ip ssh` / `show ssh` | SSH version/settings and active sessions |\n| Neighbors | `show cdp neighbors` | Directly connected Cisco devices |\n| Connectivity | `ping \u003cip-or-hostname\u003e` | Test Layer 3 reachability |\n| Connectivity | `traceroute \u003cip-or-hostname\u003e` | Trace hop-by-hop routing path |\n\n---\n\n## 13. All-in-One Quick Start Template\n\nCopy, adjust hostnames, sub-interfaces, IPs, and credentials, then paste into Privileged EXEC mode (`R1#`).\n\n```ios\nconfigure terminal\n\n! --- Basic ---\nhostname R1\n! Use \"no ip domain-lookup\" only if you want to disable DNS lookup for mistyped commands\nclock timezone ICT 7\nbanner motd # Authorized users only! #\nenable secret StrongEnablePass!\nservice password-encryption\nusername admin privilege 15 secret P@ssw0rd123\n\n! --- Console ---\nline console 0\n login local\n logging synchronous\n exec-timeout 5 0\nexit\n\n! --- DNS Client ---\nip domain-lookup\nip domain-name itc.edu.kh\nip name-server 8.8.8.8\n\n! --- SSH v2 ---\n! Note: run \"crypto key generate rsa\" separately if pasting (it prompts for 1024/2048 modulus)\ncrypto key generate rsa\nip ssh version 2\nline vty 0 4\n login local\n transport input ssh\n logging synchronous\n exec-timeout 5 0\nexit\n\n! --- Router-on-a-Stick LAN Sub-Interfaces ---\ninterface gi0/0/0.10\n description VLAN 10 Student Gateway\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0\n ip nat inside\nexit\n\ninterface gi0/0/0.20\n description VLAN 20 Teacher Gateway\n encapsulation dot1Q 20\n ip address 192.168.20.1 255.255.255.0\n ip nat inside\nexit\n\ninterface gi0/0/0.99\n description VLAN 99 Management Gateway\n encapsulation dot1Q 99\n ip address 192.168.99.1 255.255.255.0\n ip nat inside\nexit\n\ninterface gi0/0/0.998\n description Native VLAN 998\n encapsulation dot1Q 998 native\nexit\n\ninterface gi0/0/0\n description 802.1Q Trunk to SW1\n no shutdown\nexit\n\n! --- WAN Interface, Default Route \u0026 PAT ---\ninterface gi0/0/1\n description WAN Uplink\n ip address 203.0.113.2 255.255.255.252\n ip nat outside\n no cdp enable\n no shutdown\nexit\nip route 0.0.0.0 0.0.0.0 203.0.113.1\naccess-list 1 permit 192.168.0.0 0.0.255.255\nip nat inside source list 1 interface gi0/0/1 overload\n\n! --- DHCP Server Pools ---\nip dhcp excluded-address 192.168.10.1 192.168.10.10\nip dhcp excluded-address 192.168.20.1 192.168.20.10\n\nip dhcp pool VLAN10_POOL\n network 192.168.10.0 255.255.255.0\n default-router 192.168.10.1\n dns-server 8.8.8.8\n domain-name itc.edu.kh\nexit\n\nip dhcp pool VLAN20_POOL\n network 192.168.20.0 255.255.255.0\n default-router 192.168.20.1\n dns-server 8.8.8.8\n domain-name itc.edu.kh\nexit\n\n! --- Security \u0026 Hardening ---\nip access-list standard MGMT_ONLY\n permit 192.168.99.0 0.0.0.255\n deny any log\nexit\n\nline vty 0 4\n access-class MGMT_ONLY in\nexit\n\nno ip http server\nno ip http secure-server\n\nend\nclock set 08:30:00 21 DEC 2026\ncopy running-config startup-config\n```\n";

  const DEVICE = document.body.dataset.device || "switch";

  const STORAGE_KEY_STARRED = `networks1_${DEVICE}_starred_v1`;
  const STORAGE_KEY_MASTERED = `networks1_${DEVICE}_mastered_v1`;
  const STORAGE_KEY_PREFS = "networks1_ui_prefs_v1";

  const ACCENTS = ["coral", "purple", "teal", "yellow", "sky", "peach"];

  // Device-specific metadata & section categories
  const DEVICE_CONFIG = {
    switch: {
      headingMatch: /^#\s+Switch Configuration Commands\s*$/im,
      sectionCategories: {
        1: ["basics"],
        2: ["basics"],
        3: ["basics"],
        4: ["basics", "security"],
        5: ["vlan"],
        6: ["vlan"],
        7: ["services", "security"],
        8: ["services"],
        9: ["basics", "vlan"],
        10: ["vlan"],
        11: ["security"],
        12: ["basics", "vlan", "services", "security"],
        13: ["basics", "vlan", "services", "security"],
      },
      categoryLabels: {
        basics: "Basics",
        vlan: "VLAN & LACP",
        services: "DHCP / DNS",
        security: "Security",
      },
      defaultVars: {
        hostname: "SW1",
        domain: "itc.edu.kh",
        adminUser: "admin",
        adminPass: "P@ssw0rd123",
        enableSecret: "StrongEnablePass!",
        mgmtIp: "192.168.99.2",
        mgmtMask: "255.255.255.0",
        gateway: "192.168.99.1",
        dnsServer: "8.8.8.8",
      },
      customizerFields: [
        { key: "hostname", label: "Hostname" },
        { key: "domain", label: "Domain Name" },
        { key: "adminUser", label: "SSH Username" },
        { key: "adminPass", label: "SSH Secret" },
        { key: "enableSecret", label: "Enable Secret" },
        { key: "mgmtIp", label: "VLAN 99 IP" },
        { key: "mgmtMask", label: "Subnet Mask" },
        { key: "gateway", label: "Default Gateway" },
        { key: "dnsServer", label: "DNS Server" },
      ],
      applyVars(raw, v) {
        return raw
          .replace(/\bSW1\b/g, v.hostname || "SW1")
          .replace(/itc\.edu\.kh/g, v.domain || "itc.edu.kh")
          .replace(
            /username admin privilege 15 secret P@ssw0rd123/g,
            `username ${v.adminUser || "admin"} privilege 15 secret ${v.adminPass || "P@ssw0rd123"}`
          )
          .replace(/enable secret StrongEnablePass!/g, `enable secret ${v.enableSecret || "StrongEnablePass!"}`)
          .replace(
            /ip address 192\.168\.99\.2 255\.255\.255\.0/g,
            `ip address ${v.mgmtIp || "192.168.99.2"} ${v.mgmtMask || "255.255.255.0"}`
          )
          .replace(/ip default-gateway 192\.168\.99\.1/g, `ip default-gateway ${v.gateway || "192.168.99.1"}`)
          .replace(/ip name-server 8\.8\.8\.8/g, `ip name-server ${v.dnsServer || "8.8.8.8"}`);
      },
    },
    router: {
      headingMatch: /^#\s+Router Configuration Commands\s*$/im,
      sectionCategories: {
        1: ["basics"],
        2: ["basics"],
        3: ["basics"],
        4: ["basics", "security"],
        5: ["basics", "routing"],
        6: ["routing"],
        7: ["routing"],
        8: ["services"],
        9: ["services"],
        10: ["security"],
        11: ["security"],
        12: ["basics", "routing", "services", "security"],
        13: ["basics", "routing", "services", "security"],
      },
      categoryLabels: {
        basics: "Basics",
        routing: "Routing & ROAS",
        services: "DHCP / DNS",
        security: "NAT & ACL",
      },
      defaultVars: {
        hostname: "R1",
        domain: "itc.edu.kh",
        adminUser: "admin",
        adminPass: "P@ssw0rd123",
        enableSecret: "StrongEnablePass!",
        wanIp: "203.0.113.2",
        wanMask: "255.255.255.252",
        ispNextHop: "203.0.113.1",
        dnsServer: "8.8.8.8",
      },
      customizerFields: [
        { key: "hostname", label: "Hostname" },
        { key: "domain", label: "Domain Name" },
        { key: "adminUser", label: "SSH Username" },
        { key: "adminPass", label: "SSH Secret" },
        { key: "enableSecret", label: "Enable Secret" },
        { key: "wanIp", label: "WAN Interface IP" },
        { key: "wanMask", label: "WAN Subnet Mask" },
        { key: "ispNextHop", label: "ISP Next-Hop IP" },
        { key: "dnsServer", label: "DNS Server" },
      ],
      applyVars(raw, v) {
        return raw
          .replace(/\bR1\b/g, v.hostname || "R1")
          .replace(/itc\.edu\.kh/g, v.domain || "itc.edu.kh")
          .replace(
            /username admin privilege 15 secret P@ssw0rd123/g,
            `username ${v.adminUser || "admin"} privilege 15 secret ${v.adminPass || "P@ssw0rd123"}`
          )
          .replace(/enable secret StrongEnablePass!/g, `enable secret ${v.enableSecret || "StrongEnablePass!"}`)
          .replace(
            /ip address 203\.0\.113\.2 255\.255\.255\.252/g,
            `ip address ${v.wanIp || "203.0.113.2"} ${v.wanMask || "255.255.255.252"}`
          )
          .replace(/ip route 0\.0\.0\.0 0\.0\.0\.0 203\.0\.113\.1/g, `ip route 0.0.0.0 0.0.0.0 ${v.ispNextHop || "203.0.113.1"}`)
          .replace(/ip name-server 8\.8\.8\.8/g, `ip name-server ${v.dnsServer || "8.8.8.8"}`)
          .replace(/dns-server 8\.8\.8\.8/g, `dns-server ${v.dnsServer || "8.8.8.8"}`);
      },
    },
  };

  /* ------------------------------------------------------------------------
     Helper: load raw markdown (live fetch on HTTP(S), embedded fallback offline)
     ------------------------------------------------------------------------ */
  async function loadReadmeText() {
    let md = EMBEDDED_README;
    let sourceMsg = "Loaded offline snapshot of readme.md";

    if (location.protocol === "http:" || location.protocol === "https:") {
      try {
        const res = await fetch("readme.md", { cache: "no-store" });
        if (res.ok) {
          md = await res.text();
          sourceMsg = "Loaded live from readme.md";
        }
      } catch {
        sourceMsg = "Using embedded readme.md snapshot";
      }
    }
    return { md, sourceMsg };
  }

  function downloadReadmeFile(md) {
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "readme.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ------------------------------------------------------------------------
     Landing Page Mode (index.html)
     ------------------------------------------------------------------------ */
  if (DEVICE === "home") {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");
    let timer = null;

    const showHomeToast = (msg) => {
      if (!toast || !toastText) return;
      toastText.textContent = msg;
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("show"), 1800);
    };

    const btn = document.getElementById("landingDownloadBtn");
    if (btn) {
      btn.addEventListener("click", async () => {
        const { md } = await loadReadmeText();
        downloadReadmeFile(md);
        showHomeToast("Downloaded readme.md");
      });
    }
    return;
  }

  /* ------------------------------------------------------------------------
     Device Reference Mode (switch.html / router.html)
     ------------------------------------------------------------------------ */
  const cfg = DEVICE_CONFIG[DEVICE] || DEVICE_CONFIG.switch;

  const state = {
    sections: [],
    activeCategory: "all",
    searchQuery: "",
    onlyStarred: false,
    allCollapsed: false,
    stripPrompts: true,
    stripComments: true,
    wrapCode: false,
    starred: loadSet(STORAGE_KEY_STARRED),
    mastered: loadSet(STORAGE_KEY_MASTERED),
    templateVars: { ...cfg.defaultVars },
    rawMarkdown: "",
    toastTimer: null,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_PREFS) || "{}");
    if (typeof saved.stripPrompts === "boolean") state.stripPrompts = saved.stripPrompts;
    if (typeof saved.stripComments === "boolean") state.stripComments = saved.stripComments;
    if (typeof saved.wrapCode === "boolean") state.wrapCode = saved.wrapCode;
  } catch {
    // Ignore storage errors
  }

  const el = {
    sectionsRoot: document.getElementById("sectionsRoot"),
    tocList: document.getElementById("tocList"),
    emptyState: document.getElementById("emptyState"),
    searchInput: document.getElementById("searchInput"),
    searchHint: document.getElementById("searchHint"),
    categoryTabs: document.getElementById("categoryTabs"),
    stripPromptsToggle: document.getElementById("stripPromptsToggle"),
    stripCommentsToggle: document.getElementById("stripCommentsToggle"),
    wrapLinesToggle: document.getElementById("wrapLinesToggle"),
    bookmarkFilterBtn: document.getElementById("bookmarkFilterBtn"),
    expandAllBtn: document.getElementById("expandAllBtn"),
    downloadReadmeBtn: document.getElementById("downloadReadmeBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    clearEmptyBtn: document.getElementById("clearEmptyBtn"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    sidebarNav: document.getElementById("sidebarNav"),
    mobileCountPill: document.getElementById("mobileCountPill"),
    sectionCountChip: document.getElementById("sectionCountChip"),
    matchCountBadge: document.getElementById("matchCountBadge"),
    studyProgressText: document.getElementById("studyProgressText"),
    meterMastered: document.getElementById("meterMastered"),
    meterBookmarks: document.getElementById("meterBookmarks"),
    meterVisible: document.getElementById("meterVisible"),
    legendMastered: document.getElementById("legendMastered"),
    legendStarred: document.getElementById("legendStarred"),
    legendVisible: document.getElementById("legendVisible"),
    sourceStatus: document.getElementById("sourceStatus"),
    fabTop: document.getElementById("fabTop"),
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toastText"),
  };

  /* ------------------------------------------------------------------------
     Storage Helpers
     ------------------------------------------------------------------------ */
  function loadSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || "[]");
      return new Set(Array.isArray(arr) ? arr.map(String) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      // Ignore quota/privacy errors
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY_PREFS,
        JSON.stringify({
          stripPrompts: state.stripPrompts,
          stripComments: state.stripComments,
          wrapCode: state.wrapCode,
        })
      );
    } catch {
      // Ignore
    }
  }

  /* ------------------------------------------------------------------------
     HTML / Inline Markdown Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function renderInline(text) {
    // Protect inline code spans with placeholders so **bold** wrapping `code` parses cleanly
    const codeTokens = [];
    const withPlaceholders = text.replace(/`([^`]+)`/g, (_, rawCode) => {
      const looksLikeCommand =
        /^(show |clear |ping |traceroute |ssh |nslookup |ipconfig|copy |write |erase |delete |reload|enable|disable|configure|exit|end|no |vlan |name |interface |switchport|ip |duplex |speed |mdix |channel-group|spanning-tree|storm-control|banner |clock |hostname|username|service |crypto |line |transport |login |exec-timeout|logging |access-list|errdisable|security |router |version |network |passive-interface|default-information|encapsulation |permit |deny |wr\b|conf t\b)/i.test(
          rawCode.trim()
        );
      const html = looksLikeCommand
        ? `<code class="inline-code copyable" role="button" tabindex="0" data-inline-copy="${escapeHtml(
            rawCode
          )}" title="Click to copy command">${escapeHtml(rawCode)}</code>`
        : `<code class="inline-code">${escapeHtml(rawCode)}</code>`;
      const token = `\uE000${codeTokens.length}\uE001`;
      codeTokens.push(html);
      return token;
    });

    let out = formatTextSegment(withPlaceholders);
    out = out.replace(/\uE000(\d+)\uE001/g, (_, idx) => codeTokens[Number(idx)]);
    return out;
  }

  function formatTextSegment(seg) {
    let out = escapeHtml(seg);
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      if (url.startsWith("#74-")) {
        return `<a href="#section-7">${label}</a>`;
      }
      if (url.startsWith("#")) {
        return `<a href="${url}">${label}</a>`;
      }
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    });
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return out;
  }

  /* ------------------------------------------------------------------------
     Cisco IOS Syntax Highlighter & Copy Sanitizer
     ------------------------------------------------------------------------ */
  const IOS_MAIN_KEYWORDS = new Set([
    "enable", "disable", "configure", "terminal", "exit", "end", "no",
    "hostname", "banner", "motd", "clock", "ntp", "service", "username",
    "line", "console", "vty", "interface", "range", "vlan", "name",
    "switchport", "ip", "crypto", "key", "generate", "rsa", "ssh",
    "speed", "duplex", "mdix", "channel-group", "spanning-tree",
    "storm-control", "access-list", "errdisable", "security", "login",
    "transport", "exec-timeout", "logging", "description", "shutdown",
    "copy", "write", "memory", "show", "erase", "delete", "reload",
    "ping", "traceroute", "clear", "network", "default-router",
    "dns-server", "domain-name", "lease", "encapsulation", "nslookup",
    "ipconfig", "wr", "router", "rip", "version", "auto-summary",
    "passive-interface", "default-information", "permit", "deny",
  ]);

  const IOS_SUB_KEYWORDS = new Set([
    "secret", "privilege", "password-encryption", "domain-lookup",
    "domain-name", "name-server", "default-gateway", "address", "dhcp",
    "excluded-address", "pool", "helper-address", "snooping", "trust",
    "limit", "rate", "information", "option", "route", "routing",
    "host", "dns", "server", "mode", "access", "trunk", "voice",
    "native", "allowed", "add", "remove", "all", "nonegotiate", "dot1q",
    "dot1Q", "port-security", "maximum", "mac-address", "sticky",
    "violation", "protect", "restrict", "portfast", "bpduguard",
    "default", "arp", "inspection", "broadcast", "level", "cdp", "run",
    "active", "passive", "desirable", "auto", "on", "full", "half",
    "synchronous", "local", "input", "telnet", "time-out",
    "authentication-retries", "timezone", "set", "recovery", "cause",
    "interval", "block-for", "attempts", "within", "passwords",
    "min-length", "access-class", "access-group", "in", "out", "brief",
    "status", "binding", "statistics", "summary", "detail", "hosts",
    "dynamic", "address-table", "running-config", "startup-config", "tftp",
    "neighbors", "err-disabled", "psecure-violation", "nat", "inside",
    "outside", "source", "list", "overload", "static", "standard",
    "extended", "tcp", "udp", "any", "eq", "log", "originate",
    "protocols", "translations", "http", "secure-server", "loopback",
  ]);

  function findInlineCommentIndex(line) {
    if (/^\s*banner\s+motd\s+#/i.test(line)) return -1;
    const match = line.match(/\s+!(?:\s|$)/);
    return match ? match.index : -1;
  }

  function highlightIosLine(rawLine) {
    if (!rawLine.trim()) return "";

    if (/^\s*!/.test(rawLine)) {
      return `<span class="tok-comment">${escapeHtml(rawLine)}</span>`;
    }

    let indent = "";
    let rest = rawLine;
    const indentMatch = rest.match(/^(\s+)/);
    if (indentMatch) {
      indent = indentMatch[1];
      rest = rest.slice(indent.length);
    }

    let promptHtml = "";
    const promptMatch = rest.match(/^([A-Za-z0-9_-]+(?:\([a-z0-9-]+\))?[#>]\s+)/);
    if (promptMatch) {
      promptHtml = `<span class="tok-prompt">${escapeHtml(promptMatch[1])}</span>`;
      rest = rest.slice(promptMatch[1].length);
    }

    let commentHtml = "";
    const bangIdx = findInlineCommentIndex(rest);
    if (bangIdx !== -1) {
      commentHtml = `<span class="tok-comment">${escapeHtml(rest.slice(bangIdx))}</span>`;
      rest = rest.slice(0, bangIdx);
    }

    return indent + promptHtml + highlightIosCodePart(rest) + commentHtml;
  }

  function highlightIosCodePart(code) {
    if (/^banner\s+motd\s+#.*#/i.test(code.trim())) {
      const m = code.match(/^(\s*banner\s+motd\s+)(#[^#]*#)(.*)$/i);
      if (m) {
        return (
          `<span class="tok-keyword">banner</span> <span class="tok-keyword">motd</span> ` +
          `<span class="tok-banner">${escapeHtml(m[2])}</span>${escapeHtml(m[3])}`
        );
      }
    }

    return code
      .split(/(\s+)/)
      .map((tok) => {
        if (!tok || /^\s+$/.test(tok)) return tok;

        if (/^<[^>]+>$/.test(tok)) {
          return `<span class="tok-placeholder">${escapeHtml(tok)}</span>`;
        }
        if (/^\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?$/.test(tok)) {
          return `<span class="tok-ip">${escapeHtml(tok)}</span>`;
        }
        if (/^(?:fa|gi|fastethernet|gigabitethernet|g|f)\d+\/\d+(?:\/\d+)?(?:\.\d+)?$/i.test(tok)) {
          return `<span class="tok-iface">${escapeHtml(tok)}</span>`;
        }

        const lower = tok.toLowerCase();
        if (IOS_MAIN_KEYWORDS.has(lower)) {
          return `<span class="tok-keyword">${escapeHtml(tok)}</span>`;
        }
        if (IOS_SUB_KEYWORDS.has(lower)) {
          return `<span class="tok-subkw">${escapeHtml(tok)}</span>`;
        }
        return escapeHtml(tok);
      })
      .join("");
  }

  function highlightCode(rawCode, lang) {
    if ((lang || "").toLowerCase() === "ios" || !lang) {
      return rawCode.split("\n").map(highlightIosLine).join("\n");
    }
    return escapeHtml(rawCode);
  }

  function sanitizeForCopy(rawCode) {
    const lines = rawCode.split("\n");
    const out = [];

    for (let line of lines) {
      if (state.stripComments) {
        if (/^\s*!/.test(line)) continue;
        const idx = findInlineCommentIndex(line);
        if (idx !== -1) line = line.slice(0, idx).replace(/\s+$/, "");
      }
      if (state.stripPrompts) {
        line = line.replace(/^(\s*)[A-Za-z0-9_-]+(?:\([a-z0-9-]+\))?[#>]\s+/, "$1");
      }
      out.push(line);
    }

    return out
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/^\n+|\n+$/g, "");
  }

  /* ------------------------------------------------------------------------
     Extract Active Device Slice from Multi-Part readme.md
     ------------------------------------------------------------------------ */
  function extractDeviceMarkdown(fullMd) {
    const normalized = fullMd.replace(/\r\n/g, "\n");
    const lines = normalized.split("\n");
    let startIdx = -1;
    let endIdx = lines.length;

    for (let i = 0; i < lines.length; i++) {
      if (startIdx === -1) {
        if (cfg.headingMatch.test(lines[i])) {
          startIdx = i + 1;
        }
      } else if (/^#\s+/.test(lines[i])) {
        endIdx = i;
        break;
      }
    }

    if (startIdx === -1) {
      return normalized; // Fallback: single-device markdown
    }
    return lines.slice(startIdx, endIdx).join("\n");
  }

  function parseDeviceMarkdown(deviceMd) {
    const lines = deviceMd.replace(/\r\n/g, "\n").split("\n");
    const sections = [];
    let current = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      const h2 = line.match(/^##\s+(\d+)\.\s+(.+)$/);
      if (h2) {
        if (current) sections.push(current);
        const num = Number(h2[1]);
        current = {
          num,
          id: `section-${num}`,
          title: h2[2].trim(),
          rawLines: [],
          accent: ACCENTS[(num - 1) % ACCENTS.length],
          categories: cfg.sectionCategories[num] || ["basics"],
        };
        continue;
      }

      if (current) current.rawLines.push(line);
    }

    if (current) sections.push(current);

    for (const sec of sections) {
      while (
        sec.rawLines.length &&
        (/^\s*$/.test(sec.rawLines[sec.rawLines.length - 1]) ||
          /^\s*---\s*$/.test(sec.rawLines[sec.rawLines.length - 1]))
      ) {
        sec.rawLines.pop();
      }
      sec.blocks = parseBlocks(sec.rawLines);
      sec.searchText = sec.title.toLowerCase() + " " + sec.rawLines.join("\n").toLowerCase();
    }

    return sections;
  }

  function parseBlocks(lines) {
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (/^\s*$/.test(line) || /^\s*---\s*$/.test(line)) {
        i++;
        continue;
      }

      const fence = line.match(/^```(\w*)\s*$/);
      if (fence) {
        const lang = fence[1] || "ios";
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        blocks.push({ type: "code", lang, content: codeLines.join("\n") });
        continue;
      }

      const h3 = line.match(/^###\s+(.+)$/);
      if (h3) {
        blocks.push({ type: "h3", text: h3[1].trim() });
        i++;
        continue;
      }

      const h4 = line.match(/^####\s+(.+)$/);
      if (h4) {
        blocks.push({ type: "h4", text: h4[1].trim() });
        i++;
        continue;
      }

      if (/^>\s?/.test(line)) {
        const qLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          qLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        blocks.push({ type: "quote", lines: qLines });
        continue;
      }

      if (/^\|/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1])) {
        const headerCells = splitTableRow(line);
        const alignCells = splitTableRow(lines[i + 1]);
        i += 2;
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        blocks.push({ type: "table", headers: headerCells, aligns: alignCells, rows });
        continue;
      }

      if (/^-\s+/.test(line)) {
        const items = [];
        while (i < lines.length && (/^-\s+/.test(lines[i]) || /^\s{2,}/.test(lines[i]))) {
          if (/^-\s+/.test(lines[i])) {
            items.push({ text: lines[i].replace(/^-\s+/, ""), code: null });
            i++;
          } else if (/^\s{2,}```(\w*)/.test(lines[i])) {
            const lang = (lines[i].match(/```(\w*)/) || [])[1] || "ios";
            const codeLines = [];
            i++;
            while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
              codeLines.push(lines[i].replace(/^ {2}/, ""));
              i++;
            }
            i++;
            if (items.length) {
              items[items.length - 1].code = { lang, content: codeLines.join("\n") };
            }
          } else {
            if (items.length) items[items.length - 1].text += " " + lines[i].trim();
            i++;
          }
        }
        blocks.push({ type: "list", items });
        continue;
      }

      const pLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^```/.test(lines[i]) &&
        !/^#{3,4}\s/.test(lines[i]) &&
        !/^>\s?/.test(lines[i]) &&
        !/^\|/.test(lines[i]) &&
        !/^-\s+/.test(lines[i]) &&
        !/^\s*---\s*$/.test(lines[i])
      ) {
        pLines.push(lines[i]);
        i++;
      }
      if (pLines.length) blocks.push({ type: "p", text: pLines.join(" ") });
    }

    return blocks;
  }

  function splitTableRow(line) {
    return line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */
  const codeStore = new Map();

  function renderCodeBlock(block, codeId, isTemplate = false) {
    const effective = isTemplate ? cfg.applyVars(block.content, state.templateVars) : block.content;
    const highlighted = highlightCode(effective, block.lang);
    const label = block.lang ? `Cisco ${block.lang.toUpperCase()}` : "CLI";

    return `
      <div class="code-card" data-code-id="${codeId}" ${isTemplate ? 'data-template="true"' : ""}>
        <div class="code-header">
          <div class="code-header-left">
            <span class="term-dots" aria-hidden="true"><span></span><span></span><span></span></span>
            <span class="code-lang-pill">${escapeHtml(label)}</span>
          </div>
          <div class="code-header-actions">
            <button type="button" class="copy-btn" data-copy-id="${codeId}">
              <span aria-hidden="true">⧉</span>
              <span class="copy-btn-label">Copy</span>
            </button>
          </div>
        </div>
        <pre class="code-pre"><code>${highlighted}</code></pre>
      </div>
    `;
  }

  function renderQuote(block) {
    const joined = block.lines.join(" ");
    let variant = "callout";
    if (/important|avoid|never/i.test(joined)) variant = "callout callout-warn";
    else if (/tip:/i.test(joined)) variant = "callout callout-tip";

    const htmlParts = [];
    let listBuf = [];

    const flushList = () => {
      if (listBuf.length) {
        htmlParts.push(`<ul>${listBuf.map((li) => `<li>${renderInline(li)}</li>`).join("")}</ul>`);
        listBuf = [];
      }
    };

    for (const q of block.lines) {
      if (/^-\s+/.test(q)) {
        listBuf.push(q.replace(/^-\s+/, ""));
      } else {
        flushList();
        if (q.trim()) htmlParts.push(`<p>${renderInline(q)}</p>`);
      }
    }
    flushList();

    return `<aside class="${variant}">${htmlParts.join("")}</aside>`;
  }

  function renderCustomizerPanel() {
    const fieldsHtml = cfg.customizerFields
      .map(
        (f) => `
          <div class="var-field">
            <label for="var_${f.key}">${escapeHtml(f.label)}</label>
            <input id="var_${f.key}" data-var="${f.key}" value="${escapeHtml(state.templateVars[f.key] || "")}" />
          </div>
        `
      )
      .join("");

    return `
      <div class="customizer-box" id="templateCustomizer">
        <div class="customizer-head">
          <span class="customizer-title">⚡ Live Template Customizer</span>
          <button type="button" class="neo-btn neo-btn-white neo-btn-sm" id="resetVarsBtn">Reset Defaults</button>
        </div>
        <div class="customizer-grid">${fieldsHtml}</div>
      </div>
    `;
  }

  function renderSections() {
    codeStore.clear();
    const parts = [];

    for (const sec of state.sections) {
      const idStr = String(sec.num);
      const isStarred = state.starred.has(idStr);
      const isMastered = state.mastered.has(idStr);
      const isVisible = sectionMatchesFilters(sec);

      const tagsHtml = sec.categories
        .map((c) => `<span class="meta-tag">${cfg.categoryLabels[c] || c}</span>`)
        .join("");

      const bodyParts = [];
      if (sec.num === 13) bodyParts.push(renderCustomizerPanel());

      sec.blocks.forEach((b, idx) => {
        if (b.type === "h3") {
          bodyParts.push(`<h3>${renderInline(b.text)}</h3>`);
        } else if (b.type === "h4") {
          bodyParts.push(`<h4>${renderInline(b.text)}</h4>`);
        } else if (b.type === "p") {
          bodyParts.push(`<p>${renderInline(b.text)}</p>`);
        } else if (b.type === "quote") {
          bodyParts.push(renderQuote(b));
        } else if (b.type === "code") {
          const codeId = `code-${sec.num}-${idx}`;
          const isTemplate = sec.num === 13;
          codeStore.set(codeId, { content: b.content, isTemplate });
          bodyParts.push(renderCodeBlock(b, codeId, isTemplate));
        } else if (b.type === "list") {
          const lis = b.items.map((item, liIdx) => {
            let extra = "";
            if (item.code) {
              const codeId = `code-${sec.num}-${idx}-${liIdx}`;
              codeStore.set(codeId, { content: item.code.content, isTemplate: false });
              extra = renderCodeBlock(item.code, codeId, false);
            }
            return `<li>${renderInline(item.text)}${extra}</li>`;
          });
          bodyParts.push(`<ul>${lis.join("")}</ul>`);
        } else if (b.type === "table") {
          const ths = b.headers.map((h) => `<th>${renderInline(h)}</th>`).join("");
          const trs = b.rows
            .map((row) => {
              const tds = row
                .map((cell, cIdx) => {
                  const sep = (b.aligns[cIdx] || "").trim();
                  const align =
                    sep.startsWith(":") && sep.endsWith(":")
                      ? "center"
                      : sep.endsWith(":")
                      ? "right"
                      : "left";
                  return `<td style="text-align:${align}">${renderInline(cell)}</td>`;
                })
                .join("");
              return `<tr>${tds}</tr>`;
            })
            .join("");
          bodyParts.push(
            `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`
          );
        }
      });

      parts.push(`
        <section class="section-card${isVisible ? "" : " hidden"}${state.allCollapsed ? " collapsed" : ""}" id="${sec.id}" data-section-num="${sec.num}">
          <header class="section-header accent-${sec.accent}">
            <div class="section-title-group">
              <span class="section-num-badge bg-${sec.accent}">${String(sec.num).padStart(2, "0")}</span>
              <div>
                <h2 class="section-heading">${escapeHtml(sec.title)}</h2>
                <div class="section-meta-tags">${tagsHtml}</div>
              </div>
            </div>
            <div class="section-actions">
              <button type="button" class="icon-action-btn${isMastered ? " mastered" : ""}" data-master="${sec.num}" title="Mark section mastered">
                <span aria-hidden="true">${isMastered ? "✓" : "○"}</span>
                <span>${isMastered ? "Done" : "Mark"}</span>
              </button>
              <button type="button" class="icon-action-btn${isStarred ? " starred" : ""}" data-star="${sec.num}" title="Star section for review" aria-label="Star section ${sec.num}">
                <span aria-hidden="true">${isStarred ? "★" : "☆"}</span>
              </button>
              <button type="button" class="icon-action-btn" data-collapse="${sec.num}" title="Collapse or expand section" aria-label="Toggle section ${sec.num}">
                <span aria-hidden="true">▾</span>
              </button>
            </div>
          </header>
          <div class="section-body">${bodyParts.join("")}</div>
        </section>
      `);
    }

    el.sectionsRoot.innerHTML = parts.join("");
    renderSidebarToc();
    updateCountersAndProgress();
    bindTemplateCustomizer();
    applySearchHighlights();
  }

  function renderSidebarToc() {
    el.tocList.innerHTML = state.sections
      .map((sec) => {
        const idStr = String(sec.num);
        const isStarred = state.starred.has(idStr);
        const isMastered = state.mastered.has(idStr);
        const visible = sectionMatchesFilters(sec);
        const flags = `${isMastered ? '<span title="Mastered">✓</span>' : ""}${
          isStarred ? '<span title="Starred">★</span>' : ""
        }`;
        return `
          <a href="#${sec.id}" class="menu-item${visible ? "" : " is-hidden"}" data-toc-num="${sec.num}">
            <span class="menu-num bg-${sec.accent}">${String(sec.num).padStart(2, "0")}</span>
            <span class="menu-text">${escapeHtml(sec.title)}</span>
            <span class="menu-flags">${flags}</span>
          </a>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Filtering, Search & Progress
     ------------------------------------------------------------------------ */
  function sectionMatchesFilters(sec) {
    if (state.activeCategory !== "all" && !sec.categories.includes(state.activeCategory)) {
      return false;
    }
    if (state.onlyStarred && !state.starred.has(String(sec.num))) {
      return false;
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      return q.split(/\s+/).every((t) => sec.searchText.includes(t));
    }
    return true;
  }

  function updateVisibility() {
    let visibleCount = 0;
    for (const sec of state.sections) {
      const card = document.getElementById(sec.id);
      const tocItem = el.tocList.querySelector(`[data-toc-num="${sec.num}"]`);
      const match = sectionMatchesFilters(sec);
      if (match) visibleCount++;
      if (card) card.classList.toggle("hidden", !match);
      if (tocItem) tocItem.classList.toggle("is-hidden", !match);
    }

    el.emptyState.classList.toggle("hidden", visibleCount > 0);
    updateCountersAndProgress(visibleCount);
    applySearchHighlights();
  }

  function updateCountersAndProgress(visibleCountOverride) {
    const total = state.sections.length || 1;
    const visible =
      typeof visibleCountOverride === "number"
        ? visibleCountOverride
        : state.sections.filter(sectionMatchesFilters).length;
    const masteredCount = state.mastered.size;
    const starredCount = state.starred.size;

    el.sectionCountChip.textContent = String(total);
    el.matchCountBadge.textContent = `${visible} / ${total}`;
    el.mobileCountPill.textContent = `${visible} section${visible === 1 ? "" : "s"}`;
    el.studyProgressText.textContent = `${masteredCount} mastered`;

    el.legendMastered.textContent = String(masteredCount);
    el.legendStarred.textContent = String(starredCount);
    el.legendVisible.textContent = String(visible);

    el.meterMastered.style.width = `${Math.round((masteredCount / total) * 100)}%`;
    el.meterBookmarks.style.width = `${Math.round((starredCount / total) * 100)}%`;
    el.meterVisible.style.width = `${Math.round((visible / total) * 100)}%`;
  }

  function applySearchHighlights() {
    el.sectionsRoot.querySelectorAll("mark.hl").forEach((m) => {
      m.replaceWith(document.createTextNode(m.textContent));
    });
    el.sectionsRoot.normalize();

    const q = state.searchQuery.trim();
    if (q.length < 2) return;

    const terms = q
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .map(escapeRegex);
    if (!terms.length) return;

    const re = new RegExp(`(${terms.join("|")})`, "gi");
    const walker = document.createTreeWalker(el.sectionsRoot, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest(".code-pre, .customizer-box, .section-actions, button")) {
          return NodeFilter.FILTER_REJECT;
        }
        return re.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      re.lastIndex = 0;
      nodes.push(current);
    }

    for (const node of nodes.slice(0, 180)) {
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      const val = node.nodeValue;
      let match;
      while ((match = re.exec(val)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
        }
        const mark = document.createElement("mark");
        mark.className = "hl";
        mark.textContent = match[0];
        frag.appendChild(mark);
        lastIdx = re.lastIndex;
      }
      if (lastIdx < val.length) {
        frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      }
      node.replaceWith(frag);
    }
  }

  /* ------------------------------------------------------------------------
     Clipboard & Toast
     ------------------------------------------------------------------------ */
  async function copyText(text, successMsg = "Copied!") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(successMsg);
  }

  function showToast(msg) {
    el.toastText.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.toast.classList.remove("show"), 1800);
  }

  /* ------------------------------------------------------------------------
     Template Customizer Events
     ------------------------------------------------------------------------ */
  function bindTemplateCustomizer() {
    const box = document.getElementById("templateCustomizer");
    if (!box) return;

    const refreshTemplateCode = () => {
      const card = el.sectionsRoot.querySelector('.code-card[data-template="true"]');
      if (!card) return;
      const entry = codeStore.get(card.dataset.codeId);
      if (!entry) return;
      const updated = cfg.applyVars(entry.content, state.templateVars);
      const codeEl = card.querySelector("pre code");
      if (codeEl) codeEl.innerHTML = highlightCode(updated, "ios");
    };

    box.querySelectorAll("input[data-var]").forEach((input) => {
      input.addEventListener("input", () => {
        state.templateVars[input.dataset.var] = input.value;
        refreshTemplateCode();
      });
    });

    const resetBtn = document.getElementById("resetVarsBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.templateVars = { ...cfg.defaultVars };
        box.querySelectorAll("input[data-var]").forEach((input) => {
          input.value = state.templateVars[input.dataset.var] || "";
        });
        refreshTemplateCode();
        showToast("Template reset");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-tab");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      el.categoryTabs.querySelectorAll(".seg-tab").forEach((t) => {
        t.classList.toggle("active", t === btn);
      });
      updateVisibility();
    });

    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      el.searchHint.classList.toggle("hidden", !!state.searchQuery);
      updateVisibility();
    });

    el.stripPromptsToggle.checked = state.stripPrompts;
    el.stripCommentsToggle.checked = state.stripComments;
    el.wrapLinesToggle.checked = state.wrapCode;
    document.body.classList.toggle("wrap-code", state.wrapCode);

    el.stripPromptsToggle.addEventListener("change", () => {
      state.stripPrompts = el.stripPromptsToggle.checked;
      savePrefs();
      showToast(state.stripPrompts ? "Prompts stripped on copy" : "Full prompts copied");
    });

    el.stripCommentsToggle.addEventListener("change", () => {
      state.stripComments = el.stripCommentsToggle.checked;
      savePrefs();
      showToast(state.stripComments ? "! comments stripped on copy" : "! comments included on copy");
    });

    el.wrapLinesToggle.addEventListener("change", () => {
      state.wrapCode = el.wrapLinesToggle.checked;
      document.body.classList.toggle("wrap-code", state.wrapCode);
      savePrefs();
    });

    el.bookmarkFilterBtn.addEventListener("click", () => {
      state.onlyStarred = !state.onlyStarred;
      el.bookmarkFilterBtn.classList.toggle("active", state.onlyStarred);
      updateVisibility();
      showToast(state.onlyStarred ? "Showing starred sections" : "Showing all sections");
    });

    el.expandAllBtn.addEventListener("click", () => {
      state.allCollapsed = !state.allCollapsed;
      el.sectionsRoot.querySelectorAll(".section-card").forEach((card) => {
        card.classList.toggle("collapsed", state.allCollapsed);
      });
      showToast(state.allCollapsed ? "Sections collapsed" : "Sections expanded");
    });

    el.downloadReadmeBtn.addEventListener("click", () => {
      downloadReadmeFile(state.rawMarkdown);
      showToast("Downloaded readme.md");
    });

    const resetAllFilters = () => {
      state.activeCategory = "all";
      state.searchQuery = "";
      state.onlyStarred = false;
      el.searchInput.value = "";
      el.searchHint.classList.remove("hidden");
      el.bookmarkFilterBtn.classList.remove("active");
      el.categoryTabs.querySelectorAll(".seg-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.category === "all");
      });
      updateVisibility();
    };
    el.resetFiltersBtn.addEventListener("click", resetAllFilters);
    el.clearEmptyBtn.addEventListener("click", resetAllFilters);

    el.mobileMenuBtn.addEventListener("click", () => {
      const open = el.sidebarNav.classList.toggle("open");
      el.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });

    el.tocList.addEventListener("click", (e) => {
      if (e.target.closest(".menu-item") && window.innerWidth <= 900) {
        el.sidebarNav.classList.remove("open");
        el.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    el.sectionsRoot.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".copy-btn");
      if (copyBtn) {
        const entry = codeStore.get(copyBtn.dataset.copyId);
        if (!entry) return;
        const raw = entry.isTemplate ? cfg.applyVars(entry.content, state.templateVars) : entry.content;
        copyText(sanitizeForCopy(raw), state.stripPrompts ? "Copied clean commands!" : "Copied snippet!");
        copyBtn.classList.add("copied");
        const label = copyBtn.querySelector(".copy-btn-label");
        if (label) label.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          if (label) label.textContent = "Copy";
        }, 1500);
        return;
      }

      const inlineEl = e.target.closest("[data-inline-copy]");
      if (inlineEl) {
        copyText(inlineEl.dataset.inlineCopy, `Copied: ${inlineEl.dataset.inlineCopy}`);
        return;
      }

      const starBtn = e.target.closest("[data-star]");
      if (starBtn) {
        const id = starBtn.dataset.star;
        if (state.starred.has(id)) state.starred.delete(id);
        else state.starred.add(id);
        saveSet(STORAGE_KEY_STARRED, state.starred);
        const active = state.starred.has(id);
        starBtn.classList.toggle("starred", active);
        starBtn.querySelector("span").textContent = active ? "★" : "☆";
        renderSidebarToc();
        updateVisibility();
        return;
      }

      const masterBtn = e.target.closest("[data-master]");
      if (masterBtn) {
        const id = masterBtn.dataset.master;
        if (state.mastered.has(id)) state.mastered.delete(id);
        else state.mastered.add(id);
        saveSet(STORAGE_KEY_MASTERED, state.mastered);
        const active = state.mastered.has(id);
        masterBtn.classList.toggle("mastered", active);
        const spans = masterBtn.querySelectorAll("span");
        spans[0].textContent = active ? "✓" : "○";
        spans[1].textContent = active ? "Done" : "Mark";
        renderSidebarToc();
        updateCountersAndProgress();
        return;
      }

      const collapseBtn = e.target.closest("[data-collapse]");
      if (collapseBtn) {
        const card = collapseBtn.closest(".section-card");
        if (card) card.classList.toggle("collapsed");
      }
    });

    el.sectionsRoot.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const inlineEl = e.target.closest("[data-inline-copy]");
        if (inlineEl) {
          e.preventDefault();
          copyText(inlineEl.dataset.inlineCopy, `Copied: ${inlineEl.dataset.inlineCopy}`);
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === "Escape") {
        if (document.activeElement === el.searchInput && el.searchInput.value) {
          el.searchInput.value = "";
          state.searchQuery = "";
          el.searchHint.classList.remove("hidden");
          updateVisibility();
        } else {
          el.searchInput.blur();
          el.sidebarNav.classList.remove("open");
        }
      }
    });

    const onScroll = () => {
      el.fabTop.classList.toggle("hidden", window.scrollY < 400);
      let activeId = null;
      const cards = el.sectionsRoot.querySelectorAll(".section-card:not(.hidden)");
      for (const card of cards) {
        if (card.getBoundingClientRect().top <= 160) activeId = card.dataset.sectionNum;
      }
      el.tocList.querySelectorAll(".menu-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.tocNum === activeId);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    el.fabTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  async function init() {
    const { md, sourceMsg } = await loadReadmeText();
    el.sourceStatus.title = sourceMsg;
    state.rawMarkdown = md;
    state.sections = parseDeviceMarkdown(extractDeviceMarkdown(md));
    renderSections();
    bindEvents();

    document.querySelectorAll('a[href^="#section-"]').forEach((link) => {
      link.addEventListener("click", () => {
        const target = document.getElementById(link.getAttribute("href").slice(1));
        if (target) {
          if (target.classList.contains("hidden")) {
            state.activeCategory = "all";
            state.onlyStarred = false;
            state.searchQuery = "";
            el.searchInput.value = "";
            el.categoryTabs.querySelectorAll(".seg-tab").forEach((t) => {
              t.classList.toggle("active", t.dataset.category === "all");
            });
            updateVisibility();
          }
          target.classList.remove("collapsed");
        }
      });
    });
  }

  init();
})();
