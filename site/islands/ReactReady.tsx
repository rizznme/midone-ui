// Renders nothing. A page with a React island gets the script React's hot reload needs
// in development; the docs pages mount React demos without one, so they carry this.
export default function ReactReady() {
  return null;
}
