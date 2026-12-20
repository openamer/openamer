// The app root is the contribution-driven shell: panes, titlebar and statusbar
// items, keybinds, palette commands, routes and themes all register through the
// contribution registry (src/contrib), so core surfaces use the same calls a
// plugin does. The root renders the controller and nothing else.
export { ContribController as default } from './contrib'
