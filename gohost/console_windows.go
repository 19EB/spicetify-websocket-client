//go:build windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"unsafe"
)

// The Windows binary is built with -H windowsgui, so it starts without a console window.
// Debug mode opens one on demand, and fatal errors fall back to a message box.

var (
	kernel32         = syscall.NewLazyDLL("kernel32.dll")
	user32           = syscall.NewLazyDLL("user32.dll")
	procAllocConsole = kernel32.NewProc("AllocConsole")
	procSetTitle     = kernel32.NewProc("SetConsoleTitleW")
	procCreateMutex  = kernel32.NewProc("CreateMutexW")
	procMessageBox   = user32.NewProc("MessageBoxW")

	// Held for the life of the process; Windows releases it on exit.
	instanceMutex uintptr
)

const errorAlreadyExists = 183

func showConsole() {
	if ok, _, _ := procAllocConsole.Call(); ok == 0 {
		return
	}
	title, _ := syscall.UTF16PtrFromString("Spotify Websocket Host (debug)")
	procSetTitle.Call(uintptr(unsafe.Pointer(title)))

	out, err := os.OpenFile("CONOUT$", os.O_RDWR, 0)
	if err != nil {
		return
	}
	os.Stdout = out
	os.Stderr = out
}

// With no window there is nothing telling you a host is already running, so a new launch
// ends any previous one and takes over. Spotify keeps running, and the client replaces
// its previously injected copy when this host injects again.
func replacePreviousInstance() {
	name, _ := syscall.UTF16PtrFromString("Local\\spotify-ws-host")
	handle, _, err := procCreateMutex.Call(0, 0, uintptr(unsafe.Pointer(name)))
	if handle == 0 || err != syscall.Errno(errorAlreadyExists) {
		instanceMutex = handle
		return
	}
	// Our handle keeps the mutex alive once the old host is gone, so it carries on
	// marking this process as the running one.
	instanceMutex = handle

	exe, exeErr := os.Executable()
	if exeErr != nil {
		return
	}
	logf("stopping previous host")
	_ = hideWindow(exec.Command(
		"taskkill", "/F",
		"/IM", filepath.Base(exe),
		"/FI", fmt.Sprintf("PID ne %d", os.Getpid()),
	)).Run()
}

func showError(message string) {
	text, _ := syscall.UTF16PtrFromString(message)
	caption, _ := syscall.UTF16PtrFromString("Spotify Websocket Host")
	procMessageBox.Call(0, uintptr(unsafe.Pointer(text)), uintptr(unsafe.Pointer(caption)), 0x10) // MB_ICONERROR
}
