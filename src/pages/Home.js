import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/image_5.png'; 
import whatsappIcon from '../assets/images/image_6.png'; 
import smallAvatars from '../assets/images/image_2.png'; 
import justiceStatue from '../assets/images/image_3.jpg'; 
import { FaPhoneAlt, FaSearch, FaUserTie, FaBriefcase, FaTools } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section
        id="home"
        className="hero-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.div className="hero-content" variants={fadeInLeft}>
          <h1>Medence Legal</h1>
          <p>Your Personal Lawyer. On Your Side, Always.</p>
          <div className="hero-actions">
            <button className="btn-check-plans">Check Plans</button>
            <a href="#book-call" className="book-a-call-link">
              Book a Call <span className="arrow-icon">↗</span>
            </a>
          </div>
        </motion.div>

        <motion.div className="hero-image-container" variants={fadeInRight}>
          <img src={heroImage} alt="Lawyer with a family" />
        </motion.div>
      </motion.section>

      {/* Floating WhatsApp */}
      <a href="https://wa.me" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
        <img src={whatsappIcon} alt="WhatsApp" />
      </a>

      {/* Welcome Section */}
      <motion.section
        id="welcome"
        className="welcome-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.div className="welcome-content" variants={fadeInLeft}>
          <img src={smallAvatars} alt="user avatars" className="avatars" />
          <h2>Welcome to Medence Legal.</h2>
          <p>
            Just like insurance, you pay a simple fee upfront — and when trouble comes,
            we handle the legal fight for you.
          </p>
          <p>
            No chasing lawyers. No high legal bills. Just peace of mind for tenants,
            consumers, and everyday legal needs.
          </p>
          <p>
            It's like having a personal lawyer in your corner to tackle the world for you.
          </p>
        </motion.div>

        <motion.div className="welcome-image-container" variants={fadeInRight}>
          <img src={justiceStatue} alt="Statue of Justice" className="justice-image" />
        </motion.div>
      </motion.section>

      {/* How It Works */}
      <motion.section
        id="how-it-works"
        className="how-it-works"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <h2>How It Works</h2>
        <div className="steps-container">
          {[
            { icon: <FaPhoneAlt />, title: "1. Call Our Executive", text: "Connect with our team to discuss your legal needs and clear all the questions you have right away." },
            { icon: <FaSearch />, title: "2. Discovery", text: "Choose the right plan from our options — custom tailored to match your unique budget & legal needs." },
            { icon: <FaUserTie />, title: "3. Personal Lawyer", text: "Congratulations! You now have a dedicated personal lawyer for all your legal matters and needs." },
            { icon: <FaBriefcase />, title: "4. Legal Assistance", text: "Call or meet your lawyer anytime for advice or complete legal defence — always by your side." },
            { icon: <FaTools />, title: "5. Customer Support", text: "Our robust support team is at your disposal, if you need to change lawyers or resolve grievances." }
          ].map((s, i) => (
            <motion.div key={i} className="step" variants={fadeInUp}>
              <div className="step-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        id="why-choose-us"
        className="why-choose-us"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <h2>Why choose us?</h2>
        <div className="cards-container">
          {[
            {
              title: "Affordable Legal Solutions",
              text: "Access premium legal services without stretching your budget.",
              list: [
                "Flexible plans to suit various financial needs.",
                "Transparent pricing with no hidden charges.",
                "Quality legal support at an unbeatable value."
              ]
            },
            {
              title: "Expert and Personalized Support",
              text: "Unmatched service from seasoned legal professionals tailored to your needs.",
              list: [
                "Diverse but expert lawyers.",
                "Best lawyer-client fit combination.",
                "Comprehensive solutions as per requirements."
              ]
            },
            {
              title: "Always Here for Your Problems",
              text: "Count on Medence for round-the-clock assistance and guidance.",
              list: [
                "24/7 customer support for all your queries.",
                "Timely updates and proactive communication.",
                "Accessible from wherever and whenever."
              ]
            }
          ].map((card, i) => (
            <motion.div key={i} className="card" variants={fadeInUp}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <ul>
                {card.list.map((li, j) => <li key={j}>{li}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Comparison Table */}
      <motion.section
        className="difference-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <h2>How We Compare</h2>
        <div className="difference-table">
          <table>
            <thead>
              <tr>
                <th></th>
                <th className="good">Medence Legal</th>
                <th className="bad">Other “Typical” Lawyers</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Price Tag", "Starting at ₹199", "Expensive"],
                ["Price Clarity", "Standard Pricing", "Uncertain & Hidden Pricing"],
                ["Quality", "Avg. 19 Years of Experience", "Unsure of Quality"],
                ["Ease", "Auto Case Updates", "Hassles & Runarounds"],
                ["Flexibility", "Lawyer Replacement Option", "No Flexibility"]
              ].map(([label, good, bad]) => (
                <motion.tr key={label} variants={fadeInUp}>
                  <td>{label}</td>
                  <td>{good}</td>
                  <td>{bad}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        className="testimonials"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <h2>Hear it from our users</h2>
        <div className="testimonial-cards">
          {/* Map testimonials later */}
        </div>
      </motion.section>

      {/* Trusted Stats */}
      <motion.section
        className="trusted-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <h2>TRUSTED BY OUR USERS</h2>
        <p>Medence Legal is backed by results, not just words</p>
        <div className="trusted-grid">
          {[
            ["27.45+", "crore worth of assets under litigation handled"],
            ["73,000", "Average Money Saved per User"],
            ["4.83", "Average Rating"]
          ].map(([num, text]) => (
            <motion.div key={num} variants={fadeInUp}>
              <h3>{num}</h3>
              <p>{text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section
        className="faq-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {[
            "Are you an insurance company?",
            "Why is the plan pricing so affordable while lawyers outside charge so high?",
            "Can I avail the lawyer service after the trouble arises and not before?",
            "Can I contact my personal lawyer in emergency situations?",
            "Is my information safe and confidential with Medence?"
          ].map(q => (
            <motion.details key={q} variants={fadeInUp}>
              <summary>{q}</summary>
              <p>Answer coming soon…</p>
            </motion.details>
          ))}
        </div>
        <div className="faq-contact">
          Still have questions? Contact us at{" "}
          <a href="mailto:support@medencelegal.in">support@medencelegal.in</a>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
