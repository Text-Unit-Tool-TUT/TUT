const exit = () => {
  console.log('killing myself');
  process.exit();
};

let TIMEOUT_ID: NodeJS.Timeout | null = null;

export function scheduleRestart(time: number = 1000) {
  if (TIMEOUT_ID) clearTimeout(TIMEOUT_ID);
  TIMEOUT_ID = setTimeout(exit, time);
}
