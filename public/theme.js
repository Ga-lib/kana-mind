// Runs before first paint so the page never flashes the wrong colours. src/lib/theme.ts takes over after load.
;(function () {
  var mode = 'omakase'
  try {
    mode = localStorage.getItem('kanamind:theme') || mode
  } catch (e) {
    /* storage blocked: follow the device */
  }
  var dark = mode === 'sumi' || (mode !== 'washi' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
})()
