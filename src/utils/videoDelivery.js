/**
 * Decide whether a video should wait for an explicit play request.
 * Browsers without connection information retain normal playback.
 */
export function shouldDeferVideo(
  connection = typeof navigator === "undefined"
    ? null
    : navigator.connection,
) {
  if (!connection) {
    return false;
  }

  if (connection.saveData === true) {
    return true;
  }

  return ["slow-2g", "2g", "3g"].includes(
    connection.effectiveType,
  );
}
