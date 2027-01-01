import { DEMO, GITHUB, c, figure, part, picture } from "./kit.mjs";

export default () => ({
  path: "real-estate-chatbot-open-source/",
  search: "open source real estate chatbot",
  short: "Chatbot",
  title: "Open-Source Real Estate Chatbot with Booking",
  description: "A free chatbot for your agency's website. It answers from your own homes, offers times when the agent is free, books the viewing and saves the lead.",
  heading: "An open-source real estate chatbot that books viewings",
  teaser: "It answers from your homes and books into the agent's real calendar.",
  answer:
    "The assistant in InvizoCRM answers visitors on your website from your published homes, offers times when the agent is free, and books the viewing once the visitor says yes. The calendar and the CRM behind it are part of the same free program.",
  action: ["Ask it in the demo", DEMO],
  second: ["Get it from GitHub", GITHUB],
  small: "In the demo a script plays the AI, so you need no account and no key.",
  proof: `<div class="two">
<figure><figcaption>What the visitor sees</figcaption>${picture("story-chat", "The assistant on an agency website offers free viewing times for 31 Market Row", { now: true })}</figure>
<figure><figcaption>What your agent gets</figcaption>${picture("story-lead", "Maria Santos in the CRM with her email address, the home she asked about, her agent and the booked viewing", { now: true })}</figure>
</div>`,
  body: [
    part(
      "steps",
      "One chat, from the question to the calendar",
      `<ol>
<li><strong>The visitor asks</strong> for a house with three bedrooms near the harbour.</li>
<li><strong>The assistant searches your published homes</strong> by place, price, bedrooms and features, and shows the ones that fit with photo and price.</li>
<li><strong>It offers free times.</strong> They come from the working hours of the agent who looks after that home, minus other appointments and the time to travel that you set.</li>
<li><strong>It asks before it books.</strong> It needs a name and an email address, and makes the appointment only after a yes.</li>
<li><strong>The visitor gets an email</strong> with a link to move or cancel it. Your team has the lead, the whole conversation and the viewing in the calendar.</li>
</ol>
<p>Owners can book a valuation in the same way.</p>`,
    ),
    part(
      "inbox",
      "Your team can step in at any moment",
      figure(
        "inbox",
        "The inbox of InvizoCRM: conversations on the left, the chat in the middle, and the person, the home and the viewing on the right",
        "The chat in the inbox, next to the person and the home. Anyone can take over. When a visitor asks for a person, your team gets the chat.",
      ),
      { wide: true },
    ),
    part(
      "sources",
      "Where its answers come from",
      `<ul>
<li>Your published homes, without any setup</li>
<li>Articles of your help center</li>
<li>Text you paste, or a file: .txt, .md or .pdf up to 5 MB</li>
<li>A web page, which is read again every week</li>
</ul>
<p>You choose how careful it is. It can pass on everything it is not sure about, or keep talking and say when it does not know something. The questions it could not answer are collected, so you see which article to write next.</p>`,
    ),
    part(
      "ai",
      "Which AI it uses, and what that costs",
      `<p>You connect Anthropic, OpenAI, DeepSeek or GLM with your own key, or any service or model of your own that understands the OpenAI chat format. The provider bills you directly and we add nothing. If one fails, the next on your list is asked.</p>
<p>The conversation and the facts needed for an answer go to that provider. Nothing is sent before an admin allows it. To keep everything on your own machines, run a model there and enter its address.</p>
<p><strong>It also works without AI.</strong> Chat flows are short scripts with buttons: ask what the visitor wants, show homes, offer viewing times, hand over to a person. You build them in the CRM and see at which step people leave.</p>`,
    ),
    part(
      "website",
      "Put it on your website",
      `<ol>
<li>Add your website under Support, Websites, and enter the domains where the chat may load. Until then it loads nowhere.</li>
<li>Choose what your site is built with, copy the code, and paste it before ${c("</body>")}. There is a version for WordPress.</li>
<li>Connect the AI, add what it should read, and ask it your own questions on the tab Test. You see each answer, how sure it was and where it comes from.</li>
<li>Turn it on. That is possible only after a successful test.</li>
</ol>
<p>For bookings, a home needs to be published and have an agent with working hours. <a href="/docs/ai-assistant.html">The guide for the assistant</a> goes through each step.</p>`,
    ),
    part(
      "limits",
      "What you should test yourself",
      `<ul>
<li>The assistant passed a fixed set of questions with a stand-in, and has not been tried with a real AI service yet. AI can be wrong, so ask it your hardest questions before visitors do.</li>
<li>Fixed checks send requests for a person, complaints and legal questions to your team. They read English words. In other languages this is left to the AI.</li>
<li>The texts of the chat window come in English and eight more languages. Those were translated by machine and not checked by native speakers.</li>
<li>It writes, it does not speak. There are no phone calls.</li>
<li>It is part of InvizoCRM and does not run without it. That is version 0.1.0, and no agency uses it for daily work yet.</li>
</ul>`,
    ),
  ].join("\n"),
  end: {
    title: "Book a viewing as a visitor, then find it as the agent",
    text: "Open the demo, go to the example website and ask for a home. The lead and the appointment are in your private copy of the CRM a moment later.",
  },
  related: ["real-estate-crm-mcp/", "self-hosted-real-estate-crm/"],
});
