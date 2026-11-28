//go:build !windows

package main

// Outside Windows the host always runs in whatever terminal started it, so there is no
// window to show or hide.

func showConsole() {}

func replacePreviousInstance() {}

func showError(message string) {}
