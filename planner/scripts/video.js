/* Video ID helper */
function vidId(n) {
  let u = '';
  try {
    u = VID[n] || '';
  } catch (e) {}
  return (u.match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1];
}
