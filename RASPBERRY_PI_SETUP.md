# Diverse Brain Raspberry Pi Setup

This document describes the setup process for running the **Diverse Brain Quiz** on a Raspberry Pi using Raspberry Pi OS Lite.

---

## Table of Contents

* [System Requirements](#system-requirements)
* [Initial Configuration](#initial-configuration)
* [Install Required Packages](#install-required-packages)
* [Bluetooth Setup](#bluetooth-setup)
* [Minimal X Startup](#minimal-x-startup)
* [Application Setup](#application-setup)
* [Create a Systemd Service for Nuxt.js](#create-a-systemd-service-for-nuxtjs)
* [Auto-Start X on Login](#auto-start-x-on-login)
* [Update Procedure](#update-procedure)
* [Notes](#notes)

---

## System Requirements

* **Hardware**: Raspberry Pi (recommended: Pi 5 with cooling)
* **OS**: Raspberry Pi OS Lite (freshly installed)
* **User**: `diversebrain`
* **Network**: WLAN preconfigured during SD card flash

---

## Initial Configuration

### Enable Auto Login

```bash
sudo raspi-config
# Navigate to:
# System Options → Boot / Auto Login → Console Autologin
```

> Ensures the Pi automatically logs in as `diversebrain` on boot.

---

## Install Required Packages

```bash
# Update package lists and upgrade installed packages
sudo apt update && sudo apt upgrade -y

# Add Node.js repository
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# Install required packages
sudo apt install -y \
  xserver-xorg x11-xserver-utils xinit xinput \ # X server and utilities
  chromium-browser unclutter \                 # Browser and cursor hiding
  git curl fonts-noto-color-emoji \           # Git, curl, and emoji fonts
  pulseaudio pulseaudio-utils bluez-tools pulseaudio-module-bluetooth \ # Audio and Bluetooth
  nodejs                                     # Node.js runtime
```

---

## Bluetooth Setup

```bash
pulseaudio --start           # Start PulseAudio for audio playback
bluetoothctl                 # Enter Bluetooth control mode
```

Inside `bluetoothctl`:

```bash
power on                     # Turn on Bluetooth adapter
agent on                     # Enable pairing agent
default-agent                 # Set it as default
scan on                      # Start scanning for devices
pair AA:BB:CC:DD:EE:FF       # Pair with your speaker
trust AA:BB:CC:DD:EE:FF      # Trust the device to auto-connect
connect AA:BB:CC:DD:EE:FF    # Connect to the device
```

> Replace `AA:BB:CC:DD:EE:FF` with your Bluetooth device's MAC address.

---

## Minimal X Startup (Display Server)

Create an `.xinitrc` file:

```bash
nano /home/diversebrain/.xinitrc
```

Insert the following:

```bash
#!/bin/bash

# Disable screen blanking and power management
xset s off
xset -dpms
xset s noblank

# Configure monitors 
# screen names as well as supported resolutions and rotations may vary
# check xrandr for compatibility
xrandr \
  --output HDMI-2 --mode 1920x1080 --pos 0x0 --rotate normal \ # Primary (touch) screen
  --output HDMI-1 --mode 1920x1080 --pos 1920x0 --rotate left  # Secondary (vertical) screen

# Start audio server
pulseaudio --start
# Wait for Bluetooth speaker and touchscreen to initialize
# could be handled more robust but I cannot be bothered
sleep 10

# Connect to Bluetooth speaker automatically (replace with your Bluetooth device's MAC address)
bluetoothctl <<EOF
connect AA:BB:CC:DD:EE:FF
EOF

# Hide mouse cursor when idle
unclutter -idle 0 &

# Map touch input device to the touch screen
# check device id with xinput list and screen name with xrandr
xinput map-to-output 6 HDMI-2

# Launch Chromium on screen 1 in kiosk mode
chromium-browser --incognito --user-data-dir=$HOME/.config/chromium-screen1 \
  --disable-translate --disable-extensions --noerrdialogs \
  --disable-infobars --disable-session-crashed-bubble \
  --disable-component-update --overscroll-history-navigation=0 \
  --disable-pinch --disk-cache-dir=/tmp/chromium \
  --window-position=0,0 --window-size=1920,1080 --app=http://localhost:3000/ &

# Launch Chromium on screen 2 in kiosk mode
chromium-browser --incognito --user-data-dir=$HOME/.config/chromium-screen2 \
  --disable-translate --disable-extensions --noerrdialogs \
  --disable-infobars --disable-session-crashed-bubble \
  --disable-component-update --overscroll-history-navigation=0 \
  --disable-pinch --disk-cache-dir=/tmp/chromium \
  --window-position=1920,0 --window-size=1080x1920 --app=http://localhost:3000/scores
```

Make it executable:

```bash
chmod +x /home/diversebrain/.xinitrc
```

---

## Application Setup

```bash
# Clone this repo

# Navigate to project directory
cd diverse-brain-quiz

# Install dependencies
npm install

# Build project for production
npm run build
```
---

## Create a Systemd Service for Nuxt.js

```bash
sudo nano /etc/systemd/system/nuxt.service
```

Insert:

```ini
[Unit]
Description=Nuxt.js Server
After=network.target

[Service]
User=diversebrain
WorkingDirectory=/home/diversebrain/diverse-brain-quiz
ExecStart=/usr/bin/npm run start
Restart=always
Environment=HOST=0.0.0.0
Environment=PORT=3000

[Install]
WantedBy=multi-user.target
```

Reload and start the service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable nuxt
sudo systemctl start nuxt
```

---

## Auto-Start X on Login

```bash
nano /home/diversebrain/.profile
```

Add at the end:

```bash
if [ -z "$DISPLAY" ] && [ "$(tty)" = "/dev/tty1" ]; then
  startx
fi
```

> Automatically starts X server on first virtual console login.

---

## Update Procedure

```bash
cd ~/diverse-brain-quiz
# Pull latest changes from repo
git pull
# Install any new dependencies
npm install
# Rebuild project
npm run build
# Restart the service
sudo systemctl restart nuxt
```
