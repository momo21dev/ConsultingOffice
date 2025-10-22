export default function Employees() {
  const employees = [
    {
      name: "أستاذ صابر سيد عثمان",
      role: "محاسب قانوني، خبير ضرائب ورئيس مجلس الإدارة. لديه خبرة طويلة في التدقيق المالي والمراجعة الضريبية للشركات الكبرى، ويشرف على جميع العمليات المالية لضمان الامتثال والدقة.",
      phone: "01000026695",
    },
    {
      name: "أستاذ مصطفى محمد محمود",
      role: "محامي وخبير ضرائب، متخصص في القوانين الضريبية والتشريعات المالية. يقدم استشارات قانونية للشركات ويساعد على حل النزاعات الضريبية بفعالية.",
      phone: "01000026697",
    },
    {
      name:  "  استاذ محمد صابر سيد عثمان ",
      role: "محاسب قانوني وخبير ضرائب، مسؤول عن إعداد القوائم المالية والتقارير الضريبية ومتابعة جميع العمليات المحاسبية لضمان الامتثال المالي والدقة.",
      phone: "01024212120",
    },
  ];

  return (
    <div 
      dir="rtl"
      className="min-h-screen bg-[#0a0a0a] text-white px-4 sm:px-8 lg:px-16 py-12"
    >
      <h1 className="text-3xl sm:text-4xl font-bold text-[#e3b11c] text-center mb-10">
        الهيكل الوظيفي
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {employees.map((emp, index) => (
          <div
            key={index}
            className="bg-[#1c1c1c] p-6 rounded-lg shadow-lg hover:scale-105 transition-transform text-center"
          >
            <h2 className="text-xl font-bold mb-2">{emp.name}</h2>
            <p className="text-gray-300 mb-4">{emp.role}</p>
            <div className="flex justify-center items-center gap-2">
              <span className="text-gray-400 font-medium">الهاتف:</span>
              <a 
                href={`tel:${emp.phone}`} 
                className="text-[#e3b11c] font-semibold hover:underline"
              >
                {emp.phone}
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center max-w-2xl mx-auto text-gray-300 text-lg sm:text-xl">
        كما يتكون طاقم المكتب من محاسبين على أعلى جودة وخبرة ومهارة، لضمان تقديم خدمات مالية ومحاسبية متكاملة لعملائنا.
      </div>
    </div>
  );
}
