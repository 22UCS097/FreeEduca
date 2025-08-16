import React from 'react'
import { Link } from 'react-router-dom';


export default function FirstPage() {
  
  return (
    <>
  
    <div className="p-6 max-w-5xl mx-auto bg-slate-300">
      {/* Hero Section */}
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          FreeEduca – Your Free Gateway to IT Placement Success
        </h1>
        <p className="text-lg text-gray-600">
          Empowering Students. Building Careers. Absolutely Free.
        </p>
      </section>
 
      {/* Intro */}
      <section className="mb-8">
        <p className="text-gray-700 leading-relaxed">
          Welcome to <span className="font-semibold">FreeEduca</span>, a
          platform dedicated to providing <strong>high-quality lectures</strong>,{" "}
          <strong>detailed notes</strong>, and{" "}
          <strong>placement preparation materials</strong> — all for{" "}
          <span className="text-green-600 font-bold">FREE</span>. Whether
          you’re aiming for your <strong>first job in the IT sector</strong> or
          sharpening your skills for <strong>career growth</strong>, we’ve got
          you covered.
        </p>
      </section>

      {/* Why Choose */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Why Choose FreeEduca?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>📚 <strong>Completely Free</strong> – No hidden charges, no subscriptions.</li>
          <li>🎯 <strong>Placement-Focused Content</strong> – Learn exactly what top companies ask in interviews.</li>
          <li>💻 <strong>IT-Specific Resources</strong> – Programming, DSA, DBMS, OS, Networking, and more.</li>
          <li>📝 <strong>Comprehensive Notes</strong> – Well-structured, easy-to-revise materials.</li>
          <li>🎥 <strong>Engaging Video Lectures</strong> – Clear explanations with real-world examples.</li>
        </ul>
      </section>

      {/* What You'll Get */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          What You’ll Get
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><strong>Lecture Series</strong> – Step-by-step explanations on core IT topics.</li>
          <li><strong>Notes Library</strong> – Concise PDFs and summaries for quick revision.</li>
          <li><strong>Interview Prep Section</strong> – Coding problems, HR tips, and real interview experiences.</li>
          <li><strong>Placement Roadmap</strong> – From basics to advanced, guiding you to your dream job.</li>
        </ul>
      </section>

      {/* Who Can Benefit */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Who Can Benefit?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Final-year students preparing for campus placements.</li>
          <li>Fresh graduates targeting IT companies.</li>
          <li>Self-learners seeking structured, reliable materials.</li>
        </ul>
      </section>

      {/* Mission */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We believe <strong>knowledge should be free and accessible to all</strong>.
          With FreeEduca, you’ll not just learn — you’ll{" "}
          <strong>gain the skills and confidence</strong> to crack interviews
          and excel in your IT career.
        </p>
      </section>

      {/* Call to Action */}
      <section className="text-center mt-10">
        <Link to='/lecture'
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg mr-4"
        >
          Explore Free Lectures →
        </Link>
        <Link
          to="/notes"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg scrollTo(0,0)"
        >
          Download Notes →
        </Link>
      </section>
    </div>
    </>
  );
}

