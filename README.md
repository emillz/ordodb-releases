<p align="center">
  <img src="screenshots/icon.png" alt="OrdoDB" width="128">
</p>

<h1 align="center">OrdoDB</h1>

<p align="center">
  <b>A fast, friendly database client that keeps you safe on production.</b><br>
  MySQL · MariaDB · PostgreSQL · SQLite · SQL Server · DuckDB · libSQL / Turso · Cloudflare D1 and more
</p>

<p align="center">
  <a href="https://github.com/emillz/ordodb-releases/releases/latest"><b>Download for Mac, Windows and Linux</b></a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="#installing">Installing</a>
  ·
  <a href="https://github.com/emillz/ordodb-releases/issues">Report a problem</a>
</p>

<img src="media/ordodb-demo.webp" alt="OrdoDB tour: browsing 48,000 orders, editing, the production warning and a chart" width="100%">

<p align="center"><a href="https://emillz.github.io/ordodb-releases/media/ordodb-demo.mp4">Watch the full-size video</a></p>

## Why OrdoDB

- **Fast with big tables.** Open tables with hundreds of thousands of rows
  and keep scrolling. Saving a change updates only the rows you touched
  instead of reloading the whole table.
- **Safe on production.** Mark a connection as *Production* and OrdoDB
  colours it red, asks before risky changes, can block writes entirely,
  and keeps an **undo copy** of rows before you change or delete them.
- **Backups and sync built in.** Schedule backups (to a folder, SFTP or
  S3-compatible storage) or copy a live database to your local one
  every night, without writing a script.
- **One app for all your databases.** MySQL, MariaDB, PostgreSQL, SQLite,
  SQL Server, SingleStore, CockroachDB, Redshift, Greenplum, DuckDB,
  libSQL / Turso and Cloudflare D1.
- **Free, private and offline.** No account, no sign-up and no tracking.
  Passwords are stored encrypted by your system (the macOS Keychain or
  Windows' own protection).

## Features

### Edit data like a spreadsheet

Double-click a cell to change it, add or duplicate rows,
and set a cell back to NULL or its default value. Changes are highlighted
until you press **Commit**, and you can review the exact SQL first.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-3-editing.png">
  <img src="screenshots/light-3-editing.png" alt="Unsaved changes highlighted before commit" width="100%">
</picture>

### Write and run SQL

A SQL editor with highlighting, autocomplete of table and column names,
formatting, **Explain**, saved queries and history. Results can be copied,
exported, or turned into a chart in one click.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-5-query.png">
  <img src="screenshots/light-5-query.png" alt="SQL editor with results" width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-5b-chart.png">
  <img src="screenshots/light-5b-chart.png" alt="Turning a query result into a bar chart" width="100%">
</picture>

### See and change the structure

Add, edit and move columns, indexes and foreign keys without writing
`ALTER TABLE`. If the database refuses a change, OrdoDB explains why in
plain English and keeps the form open so you can fix it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-4-structure.png">
  <img src="screenshots/light-4-structure.png" alt="Table structure: columns, indexes and foreign keys" width="100%">
</picture>

### Relationship diagram

See every table and how they connect. Drag tables around, zoom, and save
the diagram as an SVG.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-6-diagram.png">
  <img src="screenshots/light-6-diagram.png" alt="Relationship diagram of a database" width="100%">
</picture>

### Live server dashboard

Queries per second, connections, network traffic, the largest tables and
the processes running right now, updated every few seconds.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-7-dashboard.png">
  <img src="screenshots/light-7-dashboard.png" alt="Live server activity dashboard" width="100%">
</picture>

### Organised connections

Group connections, give each one a colour and an environment (Local,
Staging, Production…), connect through **SSH** or with **SSL**, and open
several databases side by side.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/dark-1-connections.png">
  <img src="screenshots/light-1-connections.png" alt="Connections grouped and labelled by environment" width="100%">
</picture>

### And more

- **Import and export** CSV, TSV, JSON, Excel (.xlsx), SQL, XML, HTML and
  Markdown, for one table or many at once.
- **Bring your connections with you** from TablePlus, Sequel Ace,
  Sequel Pro, Beekeeper Studio, DBeaver, MySQL Workbench, Navicat and
  HeidiSQL.
- **Schema compare:** see the structure differences between two databases
  (for example staging and production) and get the SQL to make them match.
- **Work with many tables at once:** select several tables in the sidebar
  (Shift + ↑/↓) to open, export, copy, empty or delete them together.
- **Ask AI** (optional, powered by Claude with your own Anthropic API key) to write or
  explain a query.
- **Light and dark mode**, and it updates itself.

## Download

Get the newest version from the
**[Releases page](https://github.com/emillz/ordodb-releases/releases/latest)**.

| System | File to download |
|---|---|
| **Mac** (Intel and Apple Silicon) | the file ending in `-mac-universal.dmg` |
| **Windows** 10 and 11 (64-bit) | the file ending in `-windows-setup.exe` |
| **Linux** (any distribution) | the file ending in `.AppImage` |
| **Debian / Ubuntu** | the file ending in `.deb` |

### Installing

- **Mac with Homebrew:**
  ```
  brew tap emillz/ordodb
  brew trust emillz/ordodb
  brew install --cask ordodb
  ```
  The first time you open it, follow the Mac steps below.
- **Mac:** open the `.dmg` and drag OrdoDB into Applications, then open it.
  The first time, macOS says *"OrdoDB" can't be opened because Apple cannot
  check it for malicious software* and will not open it. This is because
  OrdoDB is not yet signed with an Apple Developer ID; the file is not
  damaged. Click **Done** (or **OK**), then use **one** of these ways:

  **Open Anyway** (macOS 13 Ventura and newer)
  1. Open **System Settings → Privacy & Security**.
  2. Scroll down to the message about OrdoDB and click **Open Anyway**.
  3. Confirm with your Mac password, then click **Open Anyway** again.

  **Open Anyway** (macOS 12 Monterey and older)
  1. Open **System Preferences → Security & Privacy → General**.
  2. Next to *"OrdoDB" was blocked…*, click **Open Anyway**.
  3. Click **Open** in the message that follows.

  **Right-click** (macOS 14 Sonoma and older)
  1. In Finder, open **Applications**.
  2. **Right-click** (or Control-click) **OrdoDB** and choose **Open**.
  3. Click **Open** in the message that follows.

  **Terminal** (any macOS version, if the ways above do not appear)
  ```
  xattr -dr com.apple.quarantine /Applications/OrdoDB.app
  ```
  Then open OrdoDB as usual.

  You only need to do this once for each version you download.
- **Windows:** run the setup file. If Windows SmartScreen appears, choose
  **More info** → **Run anyway**.
- **Linux AppImage:** make it executable (`chmod +x OrdoDB-*.AppImage`) and
  run it.
- **Debian / Ubuntu:** `sudo apt install ./OrdoDB-*.deb`

## Updates

OrdoDB checks for new versions by itself (menu: **Check for Updates…**).
On Windows and with the Linux AppImage, updates download in the background
and install when you restart OrdoDB. On Mac, OrdoDB tells you when a new
version is out and opens this page.

## Reporting problems

Open an issue in this repository with your OrdoDB version (shown in
**About OrdoDB**), your system, and what happened.
