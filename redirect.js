// Sends any path on the org site to the same path on the project site, unless it is already there.
if (!/^\/websnob(\/|$)/.test(location.pathname)) {
  location.replace("/websnob" + location.pathname + location.search + location.hash);
}
