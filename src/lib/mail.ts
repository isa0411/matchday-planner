// В разработке код печатается в консоль сервера. Для продакшена подключите Resend или Postmark.
export async function sendCode(email: string, code: string) {
  if (!process.env.EMAIL_API_KEY) {
    console.log(`[DEV] Код подтверждения для ${email}: ${code}`);
    return;
  }
  throw new Error("TODO: подключить почтовый сервис");
}
