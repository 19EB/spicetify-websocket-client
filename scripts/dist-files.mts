// Text files shipped alongside the standalone host, shared by build-dist and release.

export const readmeText = `Spotify Websocket Client - standalone
=====================================

Controls Spotify and streams player events over a websocket. Works with any websocket
server. Does not use Spicetify and does not modify any Spotify files.


REQUIREMENTS
------------
Spotify desktop, installed from spotify.com. The Microsoft Store build is sandboxed
and will not accept the required launch flag.

Nothing else - the host is a single self-contained executable.


SETUP
-----
1. Open websocket-client.ini and set address / port / endpoint to match the websocket
   server you want Spotify to connect to.
2. Close Spotify completely, including the tray icon on Windows.
3. Run start.cmd  (or spotify-ws-host.exe directly). This opens Spotify for you.

IMPORTANT: always open Spotify this way, not from the Start menu, Dock, taskbar or a
shortcut. If Spotify is opened any other way, the client is not loaded. Pin a shortcut
to start.cmd and use that instead of your normal Spotify shortcut.


WHAT HAPPENS ON FIRST RUN
-------------------------
Spotify only accepts the remote-debugging flag at launch, and it enforces a single
instance. So if Spotify is already running, the host CLOSES AND REOPENS IT. Your
playback will stop for a few seconds. Set  restart = false  in the [spotify] section
if you would rather it refuse than restart Spotify for you.

On Windows the host runs in the background with no window. It re-injects the client
whenever Spotify reloads, and exits on its own shortly after you close Spotify. Errors
are shown in a message box. Running start.cmd again replaces the running host, which
is also how to pick up changes to websocket-client.ini.

To see Spotify's log lines, set  debug = true  in the [host] section. The host then
opens a console window; closing that window stops the host. On macOS and Linux the
host always logs to the terminal that started it.


NOTES
-----
- The client reconnects on its own if the websocket server restarts, backing off up to
  30 seconds between attempts. It keeps retrying indefinitely.
- While running, Spotify listens on a local debug port (127.0.0.1:9223 by default). It
  is not reachable from other machines, but any program on this computer could use it
  to control Spotify. Change it with debugPort, and close Spotify when you are done
  if that matters to you.
- Nothing about your Spotify installation is modified. Stop the host and everything is
  back to normal on the next Spotify restart.
- Advanced: dropping a client.js next to the executable overrides the embedded client.


TROUBLESHOOTING
---------------
"could not find Spotify"
    Set  executable = <full path to Spotify.exe>  in the [spotify] section.

"Spotify did not open the debug port"
    Usually the Microsoft Store build. Reinstall Spotify from spotify.com.

"no page target matching xpui appeared"
    Spotify was still starting up. Run it again.

Connects but your app sees nothing
    Check the endpoint in the .ini matches your server's path exactly.
`;

// The exe has no console of its own, so start it detached and let this window close.
export const startCmd = ["@echo off", 'cd /d "%~dp0"', 'start "" spotify-ws-host.exe', ""].join("\r\n");

export const startSh = ["#!/usr/bin/env bash", 'cd "$(dirname "$0")"', "exec ./spotify-ws-host", ""].join("\n");
