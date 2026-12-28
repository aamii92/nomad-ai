// Static copy and dynamic messages use the same English dictionary.
const pairs = [
["Үндсэн агуулга руу очих","Skip to main content"],
["Нүүдлийн соёлын аялал","Nomadic cultural travel"],
["Аяллууд","Experiences"],["Өв соёл","Heritage"],["AI төлөвлөгч","AI planner"],["Хадгалсан","Saved"],
["МОНГОЛЫН НҮҮДЛИЙН ӨВ СОЁЛ","MONGOLIA'S NOMADIC HERITAGE"],
["Нутгийн эзэдтэй","Discover Mongolia"],["хамт Монголыг","with local"],["мэдэр.","hosts."],
["Малчин өрхийн өдөр тутмын амьдрал, үе дамжсан мэдлэгийг сонирхож, байгальд ээлтэй аяллаа төлөвлөөрэй.","Explore everyday herding life, knowledge passed down through generations and responsible travel."],
["Аяллууд үзэх","Explore experiences"],["✳ AI-аар төлөвлөх","✳ Plan with AI"],
["Монголын тал нутаг · Дүрслэх зорилгоор үүсгэсэн зураг","Mongolian steppe · Illustrative generated image"],
["Өрхөд боломж","Support households"],["Орон нутгийн орлогыг дэмжих","Support local income"],
["Өв соёлыг өвлүүлэх","Preserve heritage"],["Мэдлэгийг хүндэтгэн хадгалах","Respect and preserve knowledge"],
["Хариуцлагатай аялал","Responsible travel"],["Байгаль, нутгийн иргэдийг хүндэтгэх","Respect nature and local communities"],
["Туршилтын загвар","Prototype"],["Аяллууд нь жишээ хөтөлбөр. Бодит захиалга авахгүй; ноорог, хадгалсан мэдээлэл зөвхөн энэ төхөөрөмжид үлдэнэ.","Experiences are sample itineraries, not bookable offers. Drafts and saved items stay on this device."],
["Холболт шалгаж байна","Checking connection"],["ТАНЫ АЯЛАЛ","YOUR JOURNEY"],["Нутгийн ахуйг нээх","Discover local life"],
["Өөрийн сонирхолд тохирох соёлын туршлагыг сонгоорой.","Choose cultural experiences based on your interests."],
["Малчин өрх үү? Санал нэмэх →","Local host? Add an idea →"],
["Монголын 21 аймгаар аялах","Explore Mongolia's 21 provinces"],["Газрын зургаас аймаг сонгоорой.","Select a province on the map."],
["21 аймаг · 63 жишээ аялал","21 provinces · 63 sample experiences"],
["Аймгийн ойролцоо байршил, навигацийн зураг биш.","Approximate province locations; not a navigation map."],
["Газрын зургийг хажуу тийш гүйлгэж үзээрэй.","Swipe sideways to explore the map."],
["Аймгийн байршлын зураг","Province location map"],
["Аймаг","Province"],["Бүх аймаг","All provinces"],["Туршлагын төрөл","Experience type"],["Бүх төрөл","All types"],["Хайлт","Search"],["Шүүлт цэвэрлэх","Clear filters"],
["Ааруул, гэр, эсгий…","Dairy, ger, felt…"],["Цааш үзэх","Show more"],
["Хадгалсан аяллууд","Saved experiences"],["Хадгалсан аялал алга.","No saved experiences."],["Аяллаа төлөвлөх →","Plan your trip →"],
["Малчин өрхийн аяллын санал бүртгэх","Draft a local host experience"],["Ноорог · нийтэд илгээхгүй","Draft · not published"],
["Аяллын нэр","Experience name"],["Жишээ: Ааруул хийх","Example: Making aaruul"],["Үйл ажиллагаа","Activity"],["Тайлбар","Description"],
["Энэ мэдээллийг өөрийн зөвшөөрлөөр ноорог болгон хадгална.","I consent to storing this information as a draft."],["Ноорог хадгалах","Save draft"],
["Таны аяллын","Your smart"],["ухаалаг туслах.","travel companion."],
["Хаашаа, хэд хоног явах, юу сонирхож байгаагаа сонгоход аяллын жишээ хөтөлбөрийг санал болгоно.","Choose a destination, trip length and interests to generate a sample itinerary."],
["Байгальд ээлтэй сонголт","Responsible choices"],["Анхаарах шаардлагатай нөхцөлд гадаах үйл ажиллагааг хасаж санал болгоно.","Outdoor activities are excluded when caution is selected."],
["Аялал төлөвлөх","Plan a trip"],["Хоног","Days"],["Сонирхол","Interests"],["Нөхцөл (өөрийн үнэлгээ)","Conditions (self-reported)"],
["Тодорхойгүй","Unknown"],["Хэвийн","Normal"],["Анхаарах шаардлагатай","Caution"],
["Шинэ цаг агаар, гангийн нөхцөл автоматаар шалгагдаагүй. Аяллын өмнө албан ёсны мэдээ, замын байдал, өрхийн зөвшөөрлийг шалгаарай.","Live weather and drought conditions are not checked. Verify official forecasts, road conditions and host consent before travel."],
["✳ Төлөвлөгөө гаргах","✳ Generate itinerary"],["Төлөвлөгөөг офлайн хадгалах","Save itinerary offline"],
["ҮЕ ДАМЖСАН ӨВ","LIVING HERITAGE"],["Нүүдэлчдийн мэдлэгийн сан","Nomadic knowledge library"],["Ахуй, ёс заншил, байгальтай харилцах уламжлалт мэдлэг.","Traditional knowledge of daily life, etiquette and nature."],["Өв соёл хайх","Search heritage"],["Улирал, ноос, ёс…","Season, wool, etiquette…"],
["Танин мэдэхүйн жишээ тэмдэглэлүүдийг өв тээгч, судлаачаар нягтлах шаардлагатай.","These educational notes are examples and require review by heritage bearers and researchers."],
["Өв соёлын мэдлэг, түүх нэмэх","Add heritage knowledge or a story"],["Зөвшөөрөлтэй ноорог","Consent-based draft"],["Гарчиг","Title"],["Мэдлэг, түүх","Knowledge or story"],
["Өөрийн эсвэл өв тээгчийн зөвшөөрөлтэй мэдээлэл бөгөөд нийтэд шууд түгээхгүй.","I own this information or have the heritage bearer's permission; it will not be published."],
["Нүүдлийн соёлыг хүндэтгэж, орон нутгийг дэмжинэ.","Respect nomadic culture and support local communities."],["Апп суулгах","Install app"],
["Nexus AI · Нийгмийн инновацийн уралдаан 2026 · Туршилтын MVP","Nexus AI · Social Innovation Challenge 2026 · MVP"],
["Жишээ","Sample"],["✓ Хадгалсан","✓ Saved"],["♡ Хадгалах","♡ Save"],["Дотор үйл ажиллагаа","Indoor activity"],["Гадаа үйл ажиллагаа","Outdoor activity"],
["Төхөөрөмжид хадгалах боломжгүй байна.","Unable to save on this device."],["Тохирох жишээ аялал олдсонгүй. Өөр шүүлт сонгоорой.","No matching experiences. Try changing the filters."],
["хадгалсан жагсаалтаас хасах","remove from saved"],["хадгалах","save"],["Тохирох мэдлэг олдсонгүй.","No matching knowledge entries."],
["Устгах","Delete"],["Устгаж чадсангүй.","Unable to delete."],["Хоосон утга оруулахгүй.","Please fill every field."],["50 ноорог хадгалах хязгаарт хүрсэн. Хуучин ноорог устгана уу.","Draft limit of 50 reached. Delete an older draft."],["Ноорог хадгаллаа. Нийтэд илгээгээгүй.","Draft saved. Not published."],["Хадгалж чадсангүй.","Unable to save."],
["Gemini зөвлөмж · жишээ хөтөлбөр","Gemini recommendation · sample itinerary"],["Дүрэмд суурилсан зөвлөмж · AI ашиглаагүй","Rule-based recommendation · AI not used"],["Чөлөөт өдөр / өрхтэй тохиролцох","Free day / arrange with a host"],["Тохирох жишээ үйл ажиллагаа хангалтгүй. Нэмэлт хөтөлбөрийг өрхтэй урьдчилан тохирно уу.","Not enough matching activities. Arrange additional activities with a host in advance."],
["Төлөвлөгөө боловсруулж байна…","Generating itinerary…"],["AI зөвлөмж бэлэн.","AI recommendation ready."],["AI ашиглах боломжгүй тул төхөөрөмжийн дүрмээр гаргав.","AI unavailable; the on-device rule-based planner was used."],
["Өмнө хадгалсан төлөвлөгөө","Previously saved itinerary"],["Хадгалсан төлөвлөгөө устгах","Delete saved itinerary"],["Төлөвлөгөөг энэ төхөөрөмжид хадгаллаа.","Itinerary saved on this device."],
["Онлайн","Online"],["Офлайн · хадгалсан мэдээлэл","Offline · cached content"],
["Аймаг сонгох","Choose a province"],["Газрын зураг эсвэл доорх жагсаалтаас аймаг сонгож нутгийн онцлог аяллыг үзээрэй.","Select a province on the map or in the list to find its local experiences."],
["Энэ аймагт аялал төлөвлөх","Plan a trip in this province"],["Бүх аймгийг үзэх","View all provinces"],["3 жишээ аялал","3 sample experiences"],
["Nexus AI нүүр","Nexus AI home"],["Үндсэн цэс","Main menu"]
];
pairs.push(
["Миний аялал","My Trips"],["Нэвтрэх","Sign in"],["Хаах","Close"],["Аяллаа сонгож, хувийн бүртгэлдээ хадгалаарай.","Choose experiences and save them to your account."],
["Google-ээр нэвтрэх","Continue with Google"],["Имэйл","Email"],["Нууц үг","Password"],["Бүртгүүлэх","Create account"],["Нэр","Name"],["Улс","Country"],["Хэл","Language"],["Профайл хадгалах","Save profile"],["Гарах","Sign out"],
["Төлөвлөгөө хадгалах","Save plan"],
["Аяллууд нь жишээ хөтөлбөр. Бодит захиалга авахгүй; ноорог энэ төхөөрөмжид үлдэнэ. Хувийн аяллыг хадгалахад нэвтрэх шаардлагатай.","Experiences are samples, not bookings. Drafts stay on this device. Sign in to save private trips."]
);
const dictionary = new Map(pairs);
export const translate=(text,lang)=>lang==="en"?(dictionary.get(text)||text):text;
export const knowledgeEn = [
["Ger etiquette","Wait for an invitation before entering, greet your host and ask where to sit. Customs may vary between households and regions."],
["Dairy traditions","Milk is processed into aaruul, cream, yogurt and other products. Methods differ by household and season."],
["Wool and felt crafts","Wool is sorted and prepared for felt and household objects. Do not record artisans without permission."],
["Seasonal migration","Herders choose seasonal camps according to water, grass and local conditions. Travel should not disrupt migrations or livestock."],
["Traditional weather observation","People observe clouds, winds and animal behavior using traditional knowledge. It is not a substitute for validated weather forecasts."]
];

