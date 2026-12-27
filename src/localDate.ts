/** 用设备本地日历生成表单日期，避免转 UTC 后跨日。 */
export function localDate(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return [date.getFullYear(), month, day].join("-");
}
