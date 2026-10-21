import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(3).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
  social: z.union([z.string().url().max(2048), z.literal("")]).optional(),
});

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Le service de contact n'est pas configuré." },
      { status: 503 }
    );
  }

  try {
    const parsedBody = contactSchema.safeParse(await req.json());
    if (!parsedBody.success) {
      return NextResponse.json(
        { error: "Les informations envoyées sont invalides." },
        { status: 400 }
      );
    }

    const { name, email, message, social } = parsedBody.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);
    const safeSocial = social ? escapeHtml(social) : "";
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "mory.coulibaly@epitech.eu",
      replyTo: email,
      subject: `[Portfolio] Nouveau message de ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Nouveau message depuis ton portfolio</h2>
          <hr style="border: 1px solid #eee;" />
          <p><strong>Nom :</strong> ${safeName}</p>
          <p><strong>Email :</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          ${safeSocial ? `<p><strong>Réseau social :</strong> <a href="${safeSocial}">${safeSocial}</a></p>` : ""}
          <hr style="border: 1px solid #eee;" />
          <h3 style="color: #555;">Message :</h3>
          <p style="background: #f9f9f9; padding: 16px; border-radius: 8px; white-space: pre-wrap;">${safeMessage}</p>
          <hr style="border: 1px solid #eee;" />
          <p style="color: #999; font-size: 12px;">
            Envoyé depuis le formulaire de contact de morycoulibaly.dev
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("[CONTACT_PROVIDER_ERROR]", error);
      return NextResponse.json(
        { error: "Le message n'a pas pu être envoyé. Réessaie plus tard." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[CONTACT_ERROR]", error);
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Le format du message envoyé est invalide." },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Une erreur est survenue pendant l'envoi du message." },
      { status: 500 }
    );
  }
}
