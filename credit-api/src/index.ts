export default {
  async fetch(request: Request): Promise<Response> {

    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/credit/process") {

      const body = await request.json();

      const { ticketId, dni, monto, callbackUrl } = body;

      const score = calculateScore(dni, monto);

      const result = {
        ticketId,
        score,
        finalStatus: score >= 60 ? "Aprobado" : "Rechazado"
      };

      return new Response(JSON.stringify(result), {
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response("Not Found", { status: 404 });
  }
};

function calculateScore(dni: string, monto: number): number {

  let score = 70;

  if (monto > 50000) {
    score -= 30;
  }

  if (dni.length > 8) {
    score += 20;
  }

  const sum = dni
    .split("")
    .map(Number)
    .reduce((a, b) => a + b, 0);

  if (sum % 2 === 0) {
    score -= 20;
  }

  return score;
}