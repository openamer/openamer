// Public surface of the contribution-driven shell. The app root renders exactly
// one thing -- the controller -- so that is the only value it needs from here;
// the wired pane surfaces are re-exported for the layout code, and the rest of
// this directory stays internal.
export { ContribController } from './controller'
export { ContribWiring, WiredPane } from './wiring'
