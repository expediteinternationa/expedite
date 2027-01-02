/* Run with: npm test. Checks the chatbot answers and the form validation rules. */
import { findAnswer } from "../src/lib/chat-engine";
import { validateEnquiry } from "../src/lib/validation";
import { enquiryOptions } from "../src/content/services";
import { parseEnquiry } from "../functions/lib/enquiry";
import { buildEmail } from "../functions/lib/mail";

let failed = 0;
function check(name: string, ok: boolean, detail = "") {
  if (!ok) {
    failed++;
    console.error(`FAIL  ${name} ${detail}`);
  }
}

// [question, ids that count as a correct answer ("fallback" = no match is the right result)]
const chatCases: [string, string[]][] = [
  ["What does Expedite International India do?", ["about", "services"]],
  ["What services do you offer?", ["services"]],
  ["Do you build websites?", ["website"]],
  ["Do you build mobile apps?", ["mobile"]],
  ["Can you make custom software for my business?", ["software"]],
  ["Do you provide support after launch?", ["support"]],
  ["Do you do SEO and social media?", ["marketing"]],
  ["Which technologies do you use?", ["tech"]],
  ["Do you use React?", ["tech"]],
  ["How do I get a quote?", ["quote"]],
  ["How much does a website cost?", ["cost"]],
  ["How long will my project take?", ["timeline"]],
  ["What is your process?", ["process"]],
  ["Can you improve my existing website?", ["existing"]],
  ["How can I contact you?", ["contact"]],
  ["What is your phone number", ["contact"]],
  ["Where is your office?", ["location"]],
  ["What are your working hours?", ["hours"]],
  ["I want to talk to a human", ["human"]],
  ["Are you a bot?", ["bot"]],
  ["What training programs do you offer?", ["training"]],
  ["Who can join the training?", ["eligibility"]],
  ["How long are the courses?", ["duration"]],
  ["What is the fee for the Flutter course?", ["fee"]],
  ["How much does the course cost?", ["fee"]],
  ["Is the training online or offline?", ["mode"]],
  ["Will I get a certificate?", ["certificate"]],
  ["What is hands-on certification?", ["handson"]],
  ["How do I enrol?", ["enrol"]],
  ["When does the next batch start?", ["batch"]],
  ["Do I need a laptop?", ["laptop"]],
  ["Do you guarantee a job after the course?", ["placement"]],
  ["Tell me about the Flutter course", ["p-flutter"]],
  ["Tell me about the React program", ["p-react"]],
  ["Tell me about the Android course", ["p-android"]],
  ["Tell me about the full stack course", ["p-fullstack"]],
  ["Tell me about the web development course for beginners", ["p-web-beginners"]],
  ["Do you have job openings?", ["careers"]],
  ["What do you do with my information?", ["privacy"]],
  ["Hello", ["greet"]],
  ["Thanks!", ["thanks"]],
  ["Bye", ["bye"]],
  ["What is the capital of France?", ["fallback"]],
  ["Can you give me medical advice?", ["fallback"]],
  ["asdf qwer", ["fallback"]],
  ["", ["fallback"]],
];

for (const [question, accepted] of chatCases) {
  const id = findAnswer(question).entry?.id ?? "fallback";
  check(
    `chat: "${question}"`,
    accepted.includes(id),
    `got "${id}", expected ${accepted.join(" or ")}`,
  );
}

const good = {
  name: "Asha",
  countryCode: "+91",
  phone: "98765 43210",
  email: "asha@example.net",
  interest: "Website Development",
  message: "I need a website for my shop.",
  hp: "",
};
check("form: valid input passes", validateEnquiry(good).ok);
const okResult = validateEnquiry(good);
check(
  "form: phone saved in international format",
  okResult.ok && okResult.value.phone === "+919876543210",
);

const bad: [string, Partial<typeof good>, string][] = [
  ["empty name", { name: " " }, "name"],
  ["bad email", { email: "not-an-email" }, "email"],
  ["short Indian number", { phone: "12345" }, "phone"],
  ["Indian number starting with 1", { phone: "1234567890" }, "phone"],
  ["letters in phone", { phone: "98765abcde" }, "phone"],
  ["short message", { message: "hi" }, "message"],
  ["unknown interest", { interest: "Something else" }, "interest"],
];
for (const [name, patch, field] of bad) {
  const r = validateEnquiry({ ...good, ...patch });
  check(`form: ${name} is rejected`, !r.ok && field in r.errors);
}
check(
  "form: foreign number of 8 digits passes",
  validateEnquiry({ ...good, countryCode: "+44", phone: "20795550" }).ok,
);
check(
  "form: foreign number of 3 digits fails",
  !validateEnquiry({ ...good, countryCode: "+44", phone: "207" }).ok,
);

const mailPayload = {
  name: "Asha",
  email: "asha@example.net",
  phone: "+919876543210",
  interest: "Website Development",
  message: "I need a website for my shop.",
  hp: "",
};

check("mail: valid enquiry parses", parseEnquiry(mailPayload, enquiryOptions).ok);
check(
  "mail: honeypot is rejected",
  !parseEnquiry({ ...mailPayload, hp: "bot" }, enquiryOptions).ok,
);
check(
  "mail: short message is rejected",
  !parseEnquiry({ ...mailPayload, message: "hi" }, enquiryOptions).ok,
);
check(
  "mail: unknown interest is rejected",
  !parseEnquiry({ ...mailPayload, interest: "Something else" }, enquiryOptions).ok,
);
check(
  "mail: malformed email is rejected",
  !parseEnquiry({ ...mailPayload, email: "not-an-email" }, enquiryOptions).ok,
);

const mail = buildEmail(
  {
    name: "Asha",
    email: "asha@example.net",
    phone: "+919876543210",
    interest: "Website Development",
    message: "I need a website for my shop.",
  },
  "from@example.com",
  ["to@example.com"],
);
const [mailHeaders = "", mailBody = ""] = mail.split("\r\n\r\n");
const plainBody = Buffer.from(mailBody.replace(/\r\n/g, ""), "base64").toString();
check("mail: headers and body are separated", Boolean(mailHeaders && mailBody));
check("mail: body is base64 encoded", plainBody.includes("I need a website for my shop."));
check("mail: reply-to is the sender", mailHeaders.includes("Reply-To: asha@example.net"));
check("mail: subject is present", mailHeaders.includes("Subject: Enquiry: Website Development"));

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log(`All ${chatCases.length + 20} checks passed`);
