import { useState } from "react";
import { Eye, MessageSquare, Users, Target, RefreshCw, Puzzle, Building2, Briefcase, UserCheck, Network } from "lucide-react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import Section from "@/components/Section";
import heroImage from "@/assets/training-scene.jpg";

const ORANGE = "#fe4e00";
const areas = [
  { icon: Eye, title: "Awareness & Observation", text: "Επίγνωση περιβάλλοντος και παρατηρητικότητα." },
  { icon: MessageSquare, title: "Communication & Collaboration", text: "Επικοινωνία και συνεργασία." },
  { icon: Users, title: "Team Dynamics", text: "Δυναμική ομάδας και εμπιστοσύνη." },
  { icon: Target, title: "Decision-Making", text: "Λήψη αποφάσεων." },
  { icon: RefreshCw, title: "Adaptability", text: "Προσαρμοστικότητα και επίλυση προβλημάτων." },
  { icon: Puzzle, title: "Collective Problem-Solving", text: "Βιωματικές ομαδικές δραστηριότητες και αναστοχασμός." },
];
const audiences = [
  { icon: Building2, label: "Εταιρείες" },
  { icon: Network, label: "Οργανισμοί" },
  { icon: Users, label: "Ομάδες εργαζομένων" },
  { icon: Briefcase, label: "Στελέχη" },
  { icon: UserCheck, label: "Τμήματα Human Resources / Learning & Development" },
];

const inputStyle: React.CSSProperties = { width: "100%", padding: "14px 16px", backgroundColor: "#0a0a0a", border: "1px solid #333333", borderRadius: "4px", color: "#f5f5f5", fontSize: "15px", boxSizing: "border-box" };
const labelStyle: React.CSSProperties = { display: "block", fontSize: "13px", color: "#a3a3a3", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" };
const btnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "8px", padding: "18px 40px", backgroundColor: ORANGE, color: "#ffffff", fontSize: "15px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", textDecoration: "none", border: "none", borderRadius: "4px", cursor: "pointer" };

const CorporateLearning = () => {
  const [f, setF] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Όνομα: ${f.name}\nΕταιρεία: ${f.company}\nEmail: ${f.email}\nΤηλέφωνο: ${f.phone}\n\n${f.message}`;
    window.location.href = `mailto:info@urbanresponse.gr?subject=${encodeURIComponent("Αίτημα Εταιρικής Παρουσίασης - " + f.company)}&body=${encodeURIComponent(body)}`;
  };
  const field = (k: keyof typeof f, label: string, type = "text", required = true) => (
    <div style={{ flex: "1 1 260px" }}>
      <label style={labelStyle}>{label}</label>
      <input type={type} required={required} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} style={inputStyle} />
    </div>
  );

  return (
    <Layout>
      <HeroSection
        subtitle="Developing Awareness. Strengthening Collaboration. Improving Decisions."
        title="Corporate Learning & Team Development Programme"
        description="Βιωματική εκπαίδευση που ενισχύει την παρατήρηση, την επικοινωνία, τη συνεργασία και τη λήψη αποφάσεων."
        backgroundImage={heroImage}
        height="80vh"
      />

      <Section background="darker" subtitle="Το πρόγραμμα" title="Επένδυση στους ανθρώπους σας">
        <div style={{ maxWidth: "860px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
          <p style={{ fontSize: "18px", color: "#d4d4d4", lineHeight: 1.8 }}>
            Στο σύγχρονο εργασιακό περιβάλλον, η αποτελεσματικότητα μιας ομάδας δεν εξαρτάται μόνο από τις ατομικές ικανότητες των μελών της, αλλά και από τον τρόπο με τον οποίο επικοινωνούν, συνεργάζονται και ανταποκρίνονται στις αλλαγές.
          </p>
          <p style={{ fontSize: "16px", color: "#a3a3a3", lineHeight: 1.8, borderLeft: `4px solid ${ORANGE}`, paddingLeft: "24px" }}>
            Το Urban Response® Corporate Learning & Team Development Programme αποτελεί μια οργανωμένη βιωματική εκπαιδευτική εμπειρία, σχεδιασμένη για εταιρείες και οργανισμούς που επιθυμούν να επενδύσουν στην ανάπτυξη των ανθρώπων τους.
          </p>
          <p style={{ fontSize: "16px", color: "#a3a3a3", lineHeight: 1.8 }}>
            Μέσα από συμμετοχικές δραστηριότητες και καθοδηγούμενη εκπαιδευτική διαδικασία, το πρόγραμμα εστιάζει στην ενίσχυση της παρατηρητικότητας, της επίγνωσης του περιβάλλοντος, της επικοινωνίας, της συνεργασίας και της λήψης αποφάσεων.
          </p>
        </div>
      </Section>

      <Section background="dark" subtitle="Σε ποιους απευθύνεται" title="Για ομάδες & οργανισμούς">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
          {audiences.map(({ icon: Icon, label }) => (
            <div key={label} style={{ flex: "1 1 200px", maxWidth: "240px", padding: "28px 20px", backgroundColor: "#141414", border: "1px solid #333333", borderRadius: "4px", textAlign: "center" }}>
              <Icon size={32} style={{ color: ORANGE, marginBottom: "14px" }} />
              <p style={{ fontSize: "15px", color: "#f5f5f5", fontWeight: 500, lineHeight: 1.5 }}>{label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="gradient" subtitle="Βασικοί τομείς ανάπτυξης" title="Θεματικές ενότητες">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {areas.map(({ icon: Icon, title, text }, i) => (
            <div key={title} style={{ flex: "1 1 calc(33.333% - 14px)", minWidth: "260px", padding: "36px 28px", backgroundColor: "#141414", borderLeft: `4px solid ${ORANGE}`, borderRadius: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <Icon size={30} style={{ color: ORANGE }} />
                <span style={{ fontSize: "13px", color: "#737373", letterSpacing: "2px" }}>0{i + 1}</span>
              </div>
              <h3 style={{ fontSize: "19px", color: "#f5f5f5", marginBottom: "10px" }}>{title}</h3>
              <p style={{ fontSize: "15px", color: "#a3a3a3", lineHeight: 1.7 }}>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="darker">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
          <div style={{ flex: "1 1 400px" }}>
            <p style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "3px", color: ORANGE, marginBottom: "12px" }}>Πώς λειτουργεί</p>
            <h2 style={{ fontSize: "32px", color: "#f5f5f5", marginBottom: "24px" }}>Εμπειρία & αναστοχασμός</h2>
            <p style={{ fontSize: "16px", color: "#a3a3a3", lineHeight: 1.8 }}>
              Οι συμμετέχοντες παίρνουν μέρος σε οργανωμένες δραστηριότητες και συνεργατικές προκλήσεις. Μετά από κάθε δραστηριότητα ακολουθεί συζήτηση και αξιολόγηση της εμπειρίας, ώστε να αναδεικνύονται στοιχεία της επικοινωνίας, της συνεργασίας και της λειτουργίας της ομάδας.
            </p>
          </div>
          <div style={{ flex: "1 1 400px" }}>
            <p style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "3px", color: ORANGE, marginBottom: "12px" }}>Προσαρμογή</p>
            <h2 style={{ fontSize: "32px", color: "#f5f5f5", marginBottom: "24px" }}>Στις ανάγκες της εταιρείας σας</h2>
            <p style={{ fontSize: "16px", color: "#a3a3a3", lineHeight: 1.8 }}>
              Το πρόγραμμα μπορεί να προσαρμοστεί στο μέγεθος της ομάδας, στον διαθέσιμο χρόνο και στους εκπαιδευτικούς στόχους του οργανισμού. Κάθε εταιρική εμπειρία διαμορφώνεται με βάση τις ανάγκες, τη σύνθεση και τους στόχους της συμμετέχουσας ομάδας.
            </p>
          </div>
        </div>
      </Section>

      <Section background="dark" id="request" subtitle="Επικοινωνία" title="Ζητήστε Εταιρική Παρουσίαση">
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px", backgroundColor: "#141414", border: "1px solid #333333", borderRadius: "8px" }}>
          <p style={{ fontSize: "16px", color: "#a3a3a3", marginBottom: "28px", textAlign: "center" }}>
            Επικοινωνήστε μαζί μας για μια εξατομικευμένη εταιρική παρουσίαση.
          </p>
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              {field("name", "Όνομα")}
              {field("company", "Εταιρεία")}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              {field("email", "Email", "email")}
              {field("phone", "Τηλέφωνο", "tel")}
            </div>
            <div>
              <label style={labelStyle}>Μήνυμα</label>
              <textarea rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div style={{ textAlign: "center" }}>
              <button type="submit" style={btnStyle}>→ Ζητήστε Εταιρική Παρουσίαση</button>
            </div>
          </form>
        </div>
      </Section>
    </Layout>
  );
};

export default CorporateLearning;
