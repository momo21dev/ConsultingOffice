import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [activeButton, setActiveButton] = useState("");

  const buttonStyle = (btnName) =>
    `w-[180px] sm:w-[220px] text-base sm:text-lg px-6 py-3 rounded-md font-semibold transition-all duration-300 shadow-md text-center
     ${
       activeButton === btnName
         ? "bg-[#e3b11c] text-black scale-105"
         : "bg-white text-black hover:bg-[#e3b11c] hover:scale-105"
     }`;

  return (
    <div
      dir="rtl"
      className="min-h-[60vh] flex flex-col justify-center items-center text-white px-4 sm:px-8 lg:px-16 text-center max-w-[1200px] mx-auto"
    >
      <img
        src="/logo-removebg-preview.png"
        alt="شعار المكتب الاستشاري"
        className="w-[150px] sm:w-[180px] md:w-[220px] mb-6 drop-shadow-lg"
      />

      <h1
        className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-wide leading-snug"
        style={{ fontFamily: "Lateef, serif" }}
      >
        المكتب الاستشاري للضرائب والمحاسبة والمراجعة
      </h1>

      <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed mt-4 md:mt-6">
        خبرة في تقديم الاستشارات الضريبية والمحاسبية والمراجعة المالية
        باحترافية وجودة عالية
      </p>

      
      <div className="flex flex-col sm:flex-row mt-8 gap-4 items-center justify-center flex-wrap">
        <Link to="/">
          <button
            onClick={() => setActiveButton("عن المكتب")}
            className={buttonStyle("عن المكتب")}
          >
            عن المكتب
          </button>
        </Link>

        <Link to="/services">
          <button
            onClick={() => setActiveButton("خدماتنا")}
            className={buttonStyle("خدماتنا")}
          >
            خدماتنا
          </button>
        </Link>

        <Link to="/employees">
          <button
            onClick={() => setActiveButton("الهيكل الوظيفي")}
            className={buttonStyle("الهيكل الوظيفي")}
          >
            الهيكل الوظيفي
          </button>
        </Link>

        <Link to="/contact">
          <button
            onClick={() => setActiveButton("تواصل معنا")}
            className={buttonStyle("تواصل معنا")}
          >
            تواصل معنا
          </button>
        </Link>
      </div>
    </div>
  );
}
