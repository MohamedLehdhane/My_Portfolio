import Image from "next/image";
import { SECTION_WRAPPER_CLASS } from "./SectionHeader";

export default function AboutSection() {
  return (
    <section id="about" className={SECTION_WRAPPER_CLASS}>
      <header className="section-header">
        <h2 className="section-title">About Me</h2>
      </header>

      <div className="about-layout">
        <div className="about-photo">
          <Image
            src="/me.png"
            alt="Mohamed Lehdhane, Cybersecurity and Digital Trust engineering student"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <article className="about-copy-card">
          <p>
            I&apos;m <strong>Mohamed Lehdhane</strong>, a Cybersecurity &amp; Digital Trust
            engineering student at ENSAJ. I&apos;m focused on cybersecurity and network
            defense, building on a background in software development. Developing
            SafeFlow HSE taught me to think about authentication with JWT, role-based
            access control and data integrity from the application side.
          </p>
          <p>
            On the network side, I work with TCP/IP, VLANs, routing and switching,
            using Cisco Packet Tracer to design and test topologies. I use Wireshark
            to analyze network traffic, Nmap to discover hosts, open ports and
            services, and Linux as my working environment.
          </p>
          <p>
            My goal is to join a SOC team as an analyst on the Blue Team side, where
            I can monitor security events, investigate alerts and support incident
            response. I&apos;m also interested in cloud security and how to protect
            modern infrastructures.
          </p>
        </article>
      </div>
    </section>
  );
}
