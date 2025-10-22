import Header from "./Header";

export default function HomePage() {
  return (
    <>
      

      <div
        dir="rtl"
        className="flex flex-col-reverse md:flex-row justify-center items-center text-white px-8 sm:px-16 py-12 gap-10 mx-auto max-w-[1200px]"
      >
        
        <div className="w-full md:w-1/2 text-right">
          <h1
            className="text-3xl sm:text-4xl font-bold mb-6 text-[#e3b11c]"
            style={{ fontFamily: "Lateef, serif" }}
          >
            من نحن؟
          </h1>

          <p className="text-gray-300 text-lg sm:text-xl leading-relaxed">
            يُعَدّ{" "}
            <span className="text-[#e3b11c]">
              المكتب الاستشاري للضرائب والمحاسبة والمراجعة
            </span>{" "}
            أحد المكاتب الرائدة في مجال الخدمات المالية والاستشارية، حيث نسعى
            إلى تقديم حلول متكاملة وشاملة تُساعد عملاءنا على تحقيق الامتثال
            الضريبي والإدارة المالية الفعّالة.
            <br />
            <br />
            نمتلك خبرة تمتد لسنوات في{" "}
            <span className="text-[#e3b11c]">
              الضرائب، المحاسبة، المراجعة، إعداد القوائم المالية، والدعم
              المحاسبي للشركات والمؤسسات
            </span>
            . نؤمن بأن الدقّة والشفافية والاحترافية هي أساس نجاحنا، ونعمل دائمًا
            على بناء علاقات طويلة الأمد مبنية على الثقة والمصداقية مع عملائنا.
          </p>
        </div>

        
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <img
            src="/2151149097.jpg"
            alt="صورة المكتب"
            className="w-[220px] sm:w-[300px] md:w-[350px] rounded-lg shadow-lg"
          />
        </div>
      </div>
    </>
  );
}
