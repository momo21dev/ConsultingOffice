export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="bg-[#0a0a0a] text-gray-400 text-center py-6 border-t border-gray-700 mt-12"
    >
      <p className="text-sm sm:text-base">
        © {new Date().getFullYear()} جميع الحقوق محفوظة للمكتب الاستشاري للضرائب والمحاسبة والمراجعة
      </p>
      <p className="text-sm sm:text-base mt-2">
        تم إنشاء هذا الموقع وبرمجته كاملا بواسطة{" "}
        <a
          href="https://muhammed-portfolio-gilt.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e3b11c] font-semibold hover:underline"
        >
          محمد مصطفى
        </a>
      </p>
    </footer>
  );
}
