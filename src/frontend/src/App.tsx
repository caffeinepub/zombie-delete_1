import { CheckCircle2, Download, FileCheck, Lock, Shield } from "lucide-react";
import { motion } from "motion/react";

const PDF_PATH =
  "/assets/uploads/zombie_delete_-_white_paper_-_march_2026-019d25e1-1fd0-72f8-8b06-814172dd6e65-1.pdf";

const TA_LOGO =
  "/assets/uploads/ta_logo_white_2x-019d25ea-0c13-7788-8a3d-1cefb56a109e-1.png";

function setHoverColor(e: React.MouseEvent<HTMLAnchorElement>, color: string) {
  e.currentTarget.style.backgroundColor = color;
}

function TogetherAloneLogo() {
  return <img src={TA_LOGO} alt="TogetherAlone" className="h-8 w-auto" />;
}

const methodologies = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Cryptographic Proof",
    description:
      "Every deletion generates a tamper-proof cryptographic receipt that can be independently verified by any party.",
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Zero-Knowledge Architecture",
    description:
      "Prove deletion without exposing sensitive data identifiers. Privacy-preserving by design.",
  },
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: "Regulatory Compliance",
    description:
      "Receipts satisfy GDPR Article 17, CCPA, and emerging data sovereignty frameworks across jurisdictions.",
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Audit-Ready Trails",
    description:
      "Immutable audit logs that regulators, auditors, and data subjects can inspect at any time.",
  },
];

export default function App() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0e1729" }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "#0a1020",
          borderColor: "oklch(0.22 0.03 250)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-8 py-5 flex items-center justify-between">
          <TogetherAloneLogo />
          <a
            href={PDF_PATH}
            download
            data-ocid="header.download_button"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-body font-semibold text-sm text-white transition-all duration-200 hover:scale-105"
            style={{ backgroundColor: "oklch(0.52 0.19 20)" }}
            onMouseEnter={(e) => {
              setHoverColor(e, "oklch(0.56 0.19 20)");
            }}
            onMouseLeave={(e) => {
              setHoverColor(e, "oklch(0.52 0.19 20)");
            }}
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          className="py-24 md:py-32 border-b"
          style={{
            borderColor: "oklch(0.22 0.03 250)",
            background: "linear-gradient(180deg, #0a1020 0%, #0e1729 60%)",
          }}
        >
          <div className="max-w-[1200px] mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <p
                className="font-body text-sm font-semibold tracking-[0.2em] uppercase mb-6"
                style={{ color: "oklch(0.52 0.19 20)" }}
              >
                White Paper &nbsp;·&nbsp; March 2026
              </p>

              <h1
                className="font-display font-black leading-none mb-6"
                style={{ fontSize: "clamp(4rem, 12vw, 9rem)" }}
              >
                <span className="text-white">ZOMBIE</span>{" "}
                <span style={{ color: "oklch(0.52 0.19 20)" }}>DELETE</span>
              </h1>

              <p
                className="font-display font-bold text-2xl md:text-3xl mb-4 tracking-wide"
                style={{ color: "oklch(0.77 0.03 240)" }}
              >
                Cryptographically Verifiable Deletion Receipts
              </p>

              <p
                className="font-body text-base mb-10"
                style={{ color: "oklch(0.65 0.02 240)" }}
              >
                Glen Cameron &nbsp;·&nbsp; Dr. Stef Savanah
              </p>

              <div
                className="w-24 h-px mb-10"
                style={{ backgroundColor: "oklch(0.52 0.19 20)" }}
              />

              <p className="font-display font-black text-3xl md:text-4xl text-white mb-6 tracking-wide">
                Delete It. Prove It. Anywhere.
              </p>

              <p
                className="font-body text-lg leading-relaxed max-w-2xl"
                style={{ color: "oklch(0.77 0.03 240)" }}
              >
                Independent cryptographic proof that data has actually been
                deleted — for regulators, auditors, and data subjects. A new
                standard of accountability for the privacy-first era.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Methodologies Grid */}
        <section
          className="py-20 border-b"
          style={{ borderColor: "oklch(0.22 0.03 250)" }}
        >
          <div className="max-w-[1200px] mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display font-black text-3xl md:text-4xl text-white uppercase tracking-wider mb-4">
                Core Methodologies
              </h2>
              <p
                className="font-body text-base mb-12"
                style={{ color: "oklch(0.65 0.02 240)" }}
              >
                The technical pillars behind Zombie Delete's verifiable deletion
                infrastructure.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {methodologies.map((m, i) => (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-lg p-6 border"
                  style={{
                    backgroundColor: "oklch(0.20 0.03 250)",
                    borderColor: "oklch(0.22 0.03 250)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-md flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: "oklch(0.52 0.19 20 / 0.15)",
                      color: "oklch(0.52 0.19 20)",
                    }}
                  >
                    {m.icon}
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    {m.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "oklch(0.77 0.03 240)" }}
                  >
                    {m.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PDF Viewer Section */}
        <section className="py-20" id="read">
          <div className="max-w-[1200px] mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display font-black text-3xl md:text-4xl text-white uppercase tracking-wider mb-4">
                Read the White Paper
              </h2>
              <p
                className="font-body text-base mb-10"
                style={{ color: "oklch(0.65 0.02 240)" }}
              >
                Full document available to read online or download below.
              </p>
            </motion.div>

            <div
              className="rounded-xl overflow-hidden border mb-8"
              style={{
                borderColor: "oklch(0.22 0.03 250)",
                boxShadow: "0 0 60px oklch(0.52 0.19 20 / 0.1)",
              }}
            >
              <iframe
                src={PDF_PATH}
                title="Zombie Delete White Paper"
                width="100%"
                height="800"
                className="block"
                data-ocid="pdf.canvas_target"
              />
            </div>

            <div className="flex justify-center">
              <a
                href={PDF_PATH}
                download
                data-ocid="pdf.download_button"
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-body font-bold text-lg text-white transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: "oklch(0.52 0.19 20)" }}
                onMouseEnter={(e) => {
                  setHoverColor(e, "oklch(0.56 0.19 20)");
                }}
                onMouseLeave={(e) => {
                  setHoverColor(e, "oklch(0.52 0.19 20)");
                }}
              >
                <Download className="w-5 h-5" />
                Download PDF
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="border-t py-8"
        style={{
          backgroundColor: "#0a1020",
          borderColor: "oklch(0.22 0.03 250)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="font-body text-sm"
            style={{ color: "oklch(0.55 0.02 240)" }}
          >
            © {new Date().getFullYear()} TogetherAlone. All rights reserved.
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "oklch(0.45 0.02 240)" }}
          >
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
