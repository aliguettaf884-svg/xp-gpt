export function checkText(text) {
  const patterns = [
    /virus/i,
    /malware/i,
    /ddos/i,
    /exploit/i,
    /backdoor/i,
    /ransomware/i,
    /zero[- ]day/i
  ];
  for (let p of patterns) {
    if (p.test(text)) return { allowed: false, reason: p.toString() };
  }
  return { allowed: true };
}