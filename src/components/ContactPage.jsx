import { FaWhatsapp, FaFacebookF } from "react-icons/fa";
import { FiMapPin, FiPhone } from "react-icons/fi";

export default function ContactPage() {
  const address = "181 شارع التحرير باب اللوق وسط البلد، القاهرة (عمارة استراند)";
  const whatsappNumber = "01024212120";
  const whatsappHref = `https://wa.me/201024212120`; 
  const phoneHref = `tel:+201024212120`;
  const facebookHref = "https://www.facebook.com/profile.php?id=100076926729775";

  return (
    <div dir="rtl" className="min-h-screen bg-[#0a0a0a] text-white px-4 sm:px-8 lg:px-16 py-12">
      <h1
        className="text-3xl sm:text-4xl font-bold text-[#e3b11c] text-center mb-8"
        style={{ fontFamily: "Lateef, serif" }}
      >
        تواصل معنا
      </h1>

      <div className="max-w-3xl mx-auto grid gap-6">
        
        <div className="bg-[#1c1c1c] p-6 rounded-lg shadow-lg flex items-start gap-4">
          <div className="text-3xl text-[#e3b11c] mt-1">
            <FiMapPin />
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1">عنوان المكتب</h2>
            <p className="text-gray-300 leading-relaxed">{address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm text-[#e3b11c] hover:underline"
            >
              افتح في خرائط جوجل
            </a>
          </div>
        </div>

        
        <div className="bg-[#1c1c1c] p-6 rounded-lg shadow-lg flex items-start gap-4">
          <div className="text-3xl text-[#e3b11c] mt-1">
            <FiPhone />
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1">الهاتف</h2>
            <a href={phoneHref} className="text-[#e3b11c] font-semibold hover:underline">
              +20 10 2421 2120
            </a>
            <p className="text-gray-400 text-sm mt-2">متاح للاتصال خلال أوقات العمل الرسمية.</p>
          </div>
        </div>

        
        <div className="bg-[#1c1c1c] p-6 rounded-lg shadow-lg flex flex-col sm:flex-row items-center sm:items-start gap-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="text-3xl text-[#25D366]">
              <FaWhatsapp />
            </div>
            <div>
              <h2 className="text-lg font-bold mb-1">واتساب</h2>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-[#e3b11c] font-semibold hover:underline">
                {whatsappNumber}
              </a>
              <p className="text-gray-400 text-sm mt-2">راسلنا مباشرة للطلبات السريعة والاستفسارات.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <div className="text-2xl text-[#1877F2]">
              <FaFacebookF />
            </div>
            <div>
              <h3 className="text-md font-semibold">صفحتنا على فيسبوك</h3>
              <a href={facebookHref} target="_blank" rel="noopener noreferrer" className="text-[#e3b11c] hover:underline block">
                افتح صفحتنا
              </a>
            </div>
          </div>
        </div>

       
        <div className="text-center text-gray-400 mt-4">
          <p>
            ساعات العمل: من السبت إلى الخميس، 9 صباحًا - 4 مساءً. <br />
            لأي استفسارات عاجلة يفضّل التواصل عبر الواتساب.
          </p>
        </div>
      </div>
    </div>
  );
}
