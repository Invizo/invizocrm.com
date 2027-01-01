// Connects the checker of this page to blm.js. Everything happens in the browser. The policy of this page allows no connection.
import { checkBlm } from "./blm.js";

const LARGEST = 30_000_000;
const SHOWN = 60;
const form = document.querySelector("#checker");
const file = document.querySelector("#file");
const paste = document.querySelector("#paste");
const result = document.querySelector("#result");
const drop = form.querySelector(".drop");

const make = (name, text, className) => {
  const element = document.createElement(name);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};
const count = (number, one, many) => `${number.toLocaleString("en")} ${number === 1 ? one : many}`;

const listOf = (title, findings) => {
  const box = make("div");
  box.append(make("h3", title));
  const list = make("ul", "", "findings");
  for (const { where, text } of findings.slice(0, SHOWN)) {
    const item = make("li");
    item.append(make("strong", where), " ", text);
    list.append(item);
  }
  box.append(list);
  if (findings.length > SHOWN) box.append(make("p", `And ${count(findings.length - SHOWN, "more", "more")}. Correct the first ones and check again.`));
  return box;
};

const show = (...children) => {
  result.replaceChildren(...children);
  result.focus({ preventScroll: true });
  result.scrollIntoView({ block: "nearest" });
};

const check = (text, name, notes = []) => {
  const { faults, hints, facts } = checkBlm(text);
  const more = [...notes, ...hints];
  const verdict = make("p", "", faults.length ? "verdict bad" : "verdict good");
  verdict.append(
    make("strong", faults.length ? count(faults.length, "fault", "faults") : "No faults found"),
    faults.length ? ` in ${name}. A reader will probably refuse the file or read it wrongly.` : ` in ${name}.`,
  );
  const parts = [verdict];
  if (facts)
    parts.push(
      make(
        "p",
        `Version ${facts.version || "not given"}, ${count(facts.properties, "property", "properties")} (${facts.sales} for sale, ${facts.lettings} to let), ${count(facts.fields, "field", "fields")} each.`,
      ),
    );
  if (faults.length) parts.push(listOf("Faults", faults));
  if (more.length) parts.push(listOf("Worth a look", more));
  show(...parts);
};

const problem = (text) => show(make("p", text, "verdict bad"));

/** UTF-8 if the bytes allow it, else the Windows character set that older programs write. */
const decode = (bytes) => {
  try {
    return [new TextDecoder("utf-8", { fatal: true }).decode(bytes), []];
  } catch {
    return [
      new TextDecoder("windows-1252").decode(bytes),
      [{ where: "File", text: "The file is not in UTF-8. It was read as Windows-1252, which older programs write. Ask the receiver which one they expect." }],
    ];
  }
};

const read = async (chosen) => {
  if (!chosen) return;
  if (chosen.size > LARGEST) return problem(`${chosen.name} is larger than 30 MB. A BLM file holds only text, so check that you chose the right one.`);
  try {
    const bytes = new Uint8Array(await chosen.arrayBuffer());
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) return problem(`${chosen.name} is a ZIP file. Unpack it and choose the .blm file inside.`);
    check(...((text, notes) => [text, chosen.name, notes])(...decode(bytes)));
  } catch {
    problem(`${chosen.name} could not be read. Choose it again, or paste its text below.`);
  }
};

file.addEventListener("change", async () => {
  await read(file.files[0]);
  file.value = "";
});
drop.addEventListener("dragover", (event) => {
  event.preventDefault();
  drop.classList.add("over");
});
drop.addEventListener("dragleave", () => drop.classList.remove("over"));
drop.addEventListener("drop", (event) => {
  event.preventDefault();
  drop.classList.remove("over");
  read(event.dataTransfer.files[0]);
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!paste.value.trim()) {
    problem("There is no text to check. Paste the text of a BLM file, or choose a file.");
    return;
  }
  check(paste.value, "the pasted text");
});
document.querySelector("#example").addEventListener("click", () => {
  paste.value = document.querySelector("#sample").content.textContent;
  check(paste.value, "the sample file");
});
form.hidden = false;
