interface Env {
  EMAIL: SendEmail;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    try {
      const formData = await request.formData();

      const name = formData.get("name") || "Unknown";
      const email = formData.get("email") || "Unknown";
      const company = formData.get("company") || "N/A";
      const message = formData.get("message") || "No message provided";

      await env.EMAIL.send({
        to: "your-zoho-email@iterativestudio.com", // ← Change this to your real Zoho email
        from: {
          email: "noreply@iterativestudio.com",
          name: "Studio Iterative Contact Form"
        },
        subject: `New Portfolio Access Request from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\nMessage:\n${message}`,
        html: `
          <h2>New Portfolio Access Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      });

      return new Response(JSON.stringify({ success: true }), {
        headers: { "Content-Type": "application/json" }
      });

    } catch (error) {
      console.error(error);
      return new Response(JSON.stringify({ success: false }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
} satisfies ExportedHandler<Env>;
