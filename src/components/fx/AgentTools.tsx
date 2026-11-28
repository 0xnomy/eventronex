"use client";

import { useEffect } from "react";
import { site, waHref } from "@/content/site";

type ToolResult = { content: { type: "text"; text: string }[] };
type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = { registerTool?: (t: Tool) => unknown; unregisterTool?: (name: string) => unknown };

const text = (t: string): ToolResult => ({ content: [{ type: "text", text: t }] });
const md = async (path: string) => text(await (await fetch(path, { headers: { Accept: "text/markdown" } })).text());

/**
 * WebMCP: exposes a few tools to in-browser AI agents (navigator.modelContext).
 * The main one turns an event brief into a pre-filled WhatsApp quote link,
 * so agents send leads into the same funnel as humans. No-op elsewhere.
 */
export function AgentTools() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    const tools: Tool[] = [
      {
        name: "get_event_quote_on_whatsapp",
        description: `Create a WhatsApp link that sends ${site.name} an event brief and asks for a quote. Use it when someone wants pricing or to book event management, a birthday party, a corporate event, an exhibition stall, marketing or merchandise in Pakistan.`,
        inputSchema: {
          type: "object",
          properties: {
            eventType: { type: "string", description: "e.g. corporate event, conference, birthday party, exhibition stall, brand activation, merchandise" },
            city: { type: "string", description: "Islamabad, Rawalpindi, Lahore, Karachi or another city" },
            date: { type: "string", description: "Tentative date" },
            guests: { type: "string", description: "Approximate guest count" },
            budget: { type: "string", description: "Approximate budget in PKR" },
            name: { type: "string" },
            notes: { type: "string", description: "Anything else about the event" },
          },
          required: ["eventType"],
        },
        async execute(i) {
          const rows = [
            ["Event type", i.eventType],
            ["City", i.city],
            ["Date", i.date],
            ["Guests", i.guests],
            ["Budget (PKR)", i.budget],
            ["Name", i.name],
          ].filter(([, v]) => v) as [string, string][];
          const msg = [`Hi ${site.name}! I'd like a quote for my event.`, "", ...rows.map(([k, v]) => `${k}: ${v}`), ...(i.notes ? ["", String(i.notes)] : [])].join("\n");
          return text(`Open this link to send the brief on WhatsApp: ${waHref(msg)}`);
        },
      },
      {
        name: "list_event_services",
        description: `List ${site.name}'s event management and marketing services.`,
        inputSchema: { type: "object", properties: {} },
        execute: () => md("/md/services"),
      },
      {
        name: "list_past_events",
        description: `List ${site.name}'s past events and case studies (corporate events, exhibitions, activations, celebrations).`,
        inputSchema: { type: "object", properties: {} },
        execute: () => md("/md/work"),
      },
      {
        name: "get_contact_details",
        description: `Phone, WhatsApp, email and office addresses for ${site.name} in Karachi, Lahore and Rawalpindi/Islamabad.`,
        inputSchema: { type: "object", properties: {} },
        execute: () => md("/md/contact"),
      },
    ];
    for (const t of tools) {
      try {
        mc.registerTool(t);
      } catch {}
    }
    return () => {
      for (const t of tools) {
        try {
          mc.unregisterTool?.(t.name);
        } catch {}
      }
    };
  }, []);
  return null;
}
