// Phim ngắn của Tí Tồ (m) và Tí Te (f). Câu tự soạn.
// Mỗi phim: "# mã|cảnh nền|tên|bài học". Mỗi câu: ai nói|nghĩa|tiếng Anh|mẫu câu|giải thích. Dấu "_" nối các chữ học thành một cụm.
// Nghĩa của từng từ lấy trong bảng NGHIA bên dưới, không có thì lấy trong chude.js.
window.PHIM=(()=>{const D={};`
I'm|tôi là, tôi thì
Ti To|Tí Tồ (tên)
To|đến, để
Hi|chào (thân mật)
Ti Te|Tí Te (tên)
are|là, thì (you, we, they)
is|là, thì (he, she, it)
fine|khỏe, ổn
meet|gặp
me|tôi (đứng sau động từ)
us|chúng tôi (đứng sau động từ)
bye|tạm biệt
and|và
here you are|của anh chị đây
thanks|cảm ơn (thân mật)
some|một ít, vài
come in|vào trong
much|nhiều
looking for|đang tìm
the|(đứng trước vật đã biết)
a|một
an|một (trước nguyên âm)
it|nó, cái đó
it's|nó là, đó là
oh|ồ; số 0 (khi đọc số)
follow|đi theo
how many|mấy, bao nhiêu (đếm được)
how much|bao nhiêu (tiền)
how about|còn… thì sao
how long|bao lâu
there are|có (nhiều)
there is|có (một)
of|của, trong số
coffees|cà phê (nhiều ly)
teas|trà (nhiều ly)
that's|đó là
cheaper|rẻ hơn
I'll|tôi sẽ
great|tuyệt
sixty|sáu mươi
forty|bốn mươi
can't|không thể
for|cho, trong (thời gian)
my|của tôi
your|của bạn
our|của chúng tôi
deal|chốt, thỏa thuận xong
many|nhiều (đếm được)
hats|mũ, nón (nhiều)
smaller|nhỏ hơn
one|một; cái (thay cho đồ vật)
so|quá, rất
too|quá; cũng
on|trên; (try on: mặc thử)
would|(hỏi lịch sự) muốn
pho|phở
what's|là gì
in|trong
has|có (he, she, it)
sounds good|nghe hay đấy
sounds|nghe có vẻ
was|đã là, đã thì
everything|mọi thứ
keep|giữ
so much|rất nhiều
banh mi|bánh mì
bun cha|bún chả
sandwich|bánh mì kẹp
inside|bên trong
outside|bên ngoài
with|với, có kèm
or|hay, hoặc
I'd like|tôi muốn (lịch sự)
I'd love to|tôi rất muốn
iced|có đá
for here|ăn ở đây
to go|mang đi
just|chỉ
minutes|phút (nhiều)
what time|mấy giờ
at|lúc, ở
from|từ
by|bằng (cách nào)
come back|quay lại
let me|để tôi
let's|mình cùng… nhé
place|chỗ, nơi
be|hãy, thì
checking|kiểm tra
eggs|trứng (nhiều)
of course|tất nhiên
this way|lối này
card|thẻ
machine|máy
fitting room|phòng thử đồ
over there|đằng kia
looks good|trông đẹp
does|(từ để hỏi, he she it)
do|(từ để hỏi); làm
did|(từ để hỏi, chuyện đã qua)
didn't|đã không
likes|thích (he, she)
scarf|khăn quàng
wrap|gói
kilos|ký (nhiều)
time|thời gian, lần
love|rất thích, yêu
staying|ở lại
weeks|tuần (nhiều)
trip|chuyến đi
about|khoảng, về
flight|chuyến bay
license|bằng lái
per|mỗi
day|ngày
every day|mỗi ngày
carefully|một cách cẩn thận
booking|đặt phòng, đặt chỗ
Wi-Fi|mạng Wi-Fi
third|thứ ba (thứ tự)
will|sẽ
this afternoon|chiều nay
raincoats|áo mưa (nhiều)
a lot of|nhiều
which|cái nào
should|nên
tourists|khách du lịch (nhiều)
trust|tin
walk|đi bộ
lanterns|đèn lồng (nhiều)
smile|cười
cooks|nấu ăn (he, she)
serve|phục vụ
cute|dễ thương
study|học
watching|xem
tonight|tối nay
feel|cảm thấy
well|khỏe, tốt
hurts|bị đau
sit down|ngồi xuống
lose|làm mất
hear|nghe thấy
lucky|may mắn
right away|ngay lập tức
take your time|cứ từ từ
on us|quán mời
deliver|giao hàng
hotels|khách sạn (nhiều)
lotus|hoa sen
went|đã đi
ate|đã ăn
amazing|tuyệt vời
next time|lần sau
strong|đậm, mạnh
another|thêm một cái nữa
families|các gia đình
envelope|phong bao
order|gọi món
`.trim().split('\n').forEach(l=>{const[h,v]=l.split('|');D[h.toLowerCase()]=v});
for(const t of window.CHUDE)for(const l of t.d.split('--')[0].trim().split('\n')){const[h,v]=l.split('|');D[h.toLowerCase()]??=v}
const out=[];let f;
`
# nhapmon|congvien|Chào nhau|intro
m|Xin chào! Mình là Tí Tồ.|Hello! I'm Ti_To.|I'm + tên|I'm là nói tắt của I am, “tôi là”.
f|Chào bạn! Mình là Tí Te.|Hi! I'm Ti_Te.
m|Bạn khỏe không?|How are you?|How are you?|Câu hỏi thăm quen thuộc nhất. Nhớ hạ giọng ở you.
f|Mình khỏe, cảm ơn bạn.|I'm fine, thank_you.|thank you|“th” ở đây: đưa đầu lưỡi ra giữa hai hàm răng rồi thổi nhẹ.
m|Rất vui được gặp bạn.|Nice to meet you.
f|Mình cũng vậy. Tạm biệt nhé!|Me too. Bye!|Me too|“Tôi cũng vậy”, dùng đáp lại cho nhanh.
# coban|shop|Đây là cái gì?|coban
f|Xin lỗi, đây là cái gì?|Excuse_me, what is this?|What is this?|Hỏi tên một vật ở gần. Vật ở xa thì đổi this thành that.
m|Đây là cà phê Việt Nam.|This is Vietnamese coffee.|This is + tên đồ vật|“Đây là…”. Tính từ đứng trước danh từ: Vietnamese coffee.
f|Còn cái kia là gì?|And what is that?
m|Kia là trà.|That is tea.
f|Tôi muốn cái này.|I want this.|I want…|Nói vậy là đủ hiểu. Lịch sự hơn thì dùng I'd like…
m|Vâng, của bạn đây.|Okay, here_you_are.|Here you are|Nói khi đưa đồ cho khách.
# chaokhach|shop|Khách vừa vào|chao
m|Xin chào, chào mừng bạn!|Hello, welcome!
f|Chào bạn, bạn khỏe không?|Hi, how are you?
m|Tôi khỏe, cảm ơn. Tôi giúp gì được cho bạn?|I'm good, thanks. How can I help you?|How can I help you?|Câu mở đầu lịch sự của người bán hàng.
f|Tôi muốn mua cà phê.|I want to buy some coffee.|want to + động từ|“Muốn làm gì”. Muốn một món đồ thì bỏ to: I want coffee.
m|Mời bạn vào.|Please come_in.
f|Cảm ơn bạn nhiều.|Thank_you very much.
# nghelai|pho|Nói chậm giúp tôi|nghelai
f|Xin chào, bạn nói tiếng Anh được không?|Hello, do you speak English?|Do you + động từ?|Câu hỏi có hay không bắt đầu bằng Do.
m|Được một chút.|Yes, a_little.
f|Tôi đang tìm chợ đêm.|I'm looking_for the night_market.
m|Xin lỗi, nói chậm giúp tôi.|Sorry, please speak slowly.|Please + động từ|Thêm please là câu nhờ trở nên lịch sự.
f|Chợ đêm. Nó ở đâu?|The night_market. Where is it?
m|À, tôi hiểu rồi. Đi theo tôi nhé!|Oh, I understand. Follow me!
# sodem|quan|Có bốn người|so
m|Xin chào! Mấy người ạ?|Hello! How_many people?|How many + danh từ số nhiều?|Hỏi số lượng những thứ đếm được.
f|Có bốn người.|There_are four of us.|There are…|“Có…”, dùng khi từ hai trở lên.
m|Vâng. Bàn số bảy.|Okay. Table number seven.
f|Cho tôi hai cà phê và hai trà.|Two coffees and two teas, please.|số + danh từ + s|Từ hai trở lên thì thêm s. Nhớ đọc ra âm s ở cuối.
m|Hai cà phê, hai trà. Đúng không ạ?|Two coffees, two teas. Right?|Nhắc lại món|Nhắc lại để chắc mình nghe đúng.
f|Đúng rồi, cảm ơn.|That's right, thanks.
# giatien|cho|Bao nhiêu tiền?|tien
f|Cái này bao nhiêu tiền?|How_much is this?|How much is…?|Hỏi giá. Nhiều món thì hỏi How much are these?
m|Hai trăm nghìn đồng.|It's two hundred thousand dong.|số tiền|Đọc theo hàng nghìn: 200.000 là two hundred thousand.
f|Đắt quá. Rẻ hơn được không?|That's too expensive. Can you make it cheaper?|too + tính từ|“Quá…”, ý chê.
m|Mua hai cái, tôi bớt cho.|Buy two, and I'll give you a discount.
f|Được, tôi lấy hai cái.|Okay, I'll take two.|I'll take…|“Tôi lấy…”, nói khi quyết định mua.
m|Tuyệt! Tổng cộng ba trăm sáu mươi nghìn.|Great! The total is three hundred sixty thousand.
# trachgia|shop|Khách trả giá|tien
f|Tôi thích cái túi này. Bao nhiêu tiền?|I like this bag. How_much is it?
m|Ba trăm nghìn.|Three hundred thousand.
f|Hai trăm được không?|How_about two hundred?|How about…?|“… được không?”, dùng để đề nghị hoặc trả giá.
m|Xin lỗi, tôi không bán giá đó được.|Sorry, I can't sell it for that.
m|Hai trăm rưỡi là giá tốt nhất rồi.|Two hundred fifty is my best price.|my best price|“Giá tốt nhất của tôi”, câu chốt giá nhẹ nhàng.
f|Được, đồng ý!|Okay, deal!
# muahang|shop|Khách tìm đồ|ban
m|Bạn đang tìm gì ạ?|What are you looking_for?|What are you + V-ing?|Hỏi ai đang làm gì.
f|Tôi cần một cái mũ.|I need a hat.
m|Chúng tôi có nhiều mũ. Màu gì ạ?|We have many hats. What color?
f|Màu xanh dương. Có cái nhỏ hơn không?|Blue, please. Do you have a smaller one?|smaller one|one thay cho món đồ đã nói tới, khỏi lặp lại hat.
m|Có ạ. Bạn đội thử đi.|Yes, we do. Try it on.
f|Đẹp quá. Tôi lấy cái này!|It's nice. I'll take it!
# goipho|quan|Khách gọi phở|goimon
m|Xin chào! Bạn muốn ăn gì ạ?|Hi! What would you like to eat?|What would you like…?|Lịch sự hơn What do you want?
f|Bạn gợi ý món nào?|What do you recommend?
m|Phở của quán rất được ưa thích.|Our pho is very popular.
f|Trong đó có gì?|What's in it?|What's in it?|Khách hỏi nguyên liệu. Trả lời: It has… (có…).
m|Có thịt bò, bánh phở và rau thơm.|It has beef, noodles and herbs.
f|Ngon đấy! Cho tôi một tô.|Sounds_good! One bowl, please.
# tinhtien|quan|Khách tính tiền|goimon
f|Cho tôi tính tiền.|Can I have the bill, please?|Can I have…, please?|Câu khách dùng nhiều nhất khi xin món gì đó.
m|Có ngay ạ. Mọi thứ ổn không ạ?|Sure. Was everything okay?
f|Vâng, ngon lắm!|Yes, it was delicious!
m|Cảm ơn bạn. Một trăm hai mươi nghìn.|Thank_you. It's one hundred twenty thousand.
f|Đây. Khỏi thối lại.|Here_you_are. Keep the change.|Keep the change|Khách cho luôn tiền thừa. Nhớ nói thank you.
m|Cảm ơn nhiều! Hẹn gặp lại!|Thank_you so_much! See you again!
# monan|quan|Bánh mì có gì?|mon
f|Bánh mì là gì vậy?|What is banh_mi?
m|Đó là bánh mì kẹp kiểu Việt Nam.|It's a Vietnamese sandwich.
f|Bên trong có gì?|What's inside?
m|Thịt heo, rau và ớt.|Pork, vegetables and chili.
f|Bạn có loại nhân trứng không?|Do you have one with egg?|with / without|with là “có, kèm”, without là “không có”.
m|Dạ có. Trứng hay gà ạ?|Yes. Egg or chicken?|A or B?|Đưa hai lựa chọn cho khách dễ trả lời.
f|Cho tôi trứng.|Egg, please.
# caphe|quan|Cà phê sữa đá|uong
m|Xin chào! Bạn uống gì ạ?|Hello! What would you like to drink?
f|Cho tôi một cà phê sữa.|I'd_like a coffee with milk.|I'd like…|“Cho tôi…”, cách gọi món lịch sự.
m|Nóng hay đá ạ?|Hot or iced?
f|Đá. Ít đường thôi nhé.|Iced, please. Less sugar.
m|Ở đây hay mang đi ạ?|For_here or to_go?|For here or to go?|Khách Anh, Úc hay nói take away thay cho to go.
f|Mang đi.|To_go, please.
m|Ba mươi nghìn ạ. Xin chờ một chút.|Thirty thousand, please. Just a moment.
# hoiduong|pho|Nhà vệ sinh ở đâu?|duong
f|Xin lỗi, nhà vệ sinh ở đâu?|Excuse_me, where is the restroom?|Where is…?|Hỏi chỗ. Khách Anh, Úc hay nói toilet.
m|Đi thẳng, rồi rẽ trái.|Go straight, then turn left.
f|Có xa không?|Is it far?
m|Không, hai phút thôi.|No, just two minutes.
m|Nó ở cạnh ngân hàng.|It's next_to the bank.|next to|“Bên cạnh”. near là “gần”.
f|Cảm ơn bạn đã giúp!|Thanks for your help!
# mocua|shop|Mấy giờ đóng cửa?|gio
f|Hôm nay mấy giờ đóng cửa?|What_time do you close today?|What time do you…?|Hỏi giờ làm việc gì đó.
m|Chúng tôi đóng cửa lúc chín giờ.|We close at nine.|at + giờ|Nói giờ thì dùng at.
f|Ngày mai có mở cửa không?|Are you open tomorrow?
m|Có, từ bảy giờ sáng.|Yes, from seven in the morning.
f|Tốt quá. Mai tôi quay lại.|Great. I'll come_back tomorrow.
m|Hẹn mai gặp lại!|See you tomorrow!
# giupkhach|shop|Để tôi giúp|dongtu
f|Tôi không tìm thấy cỡ của mình.|I can't find my size.
m|Để tôi giúp bạn.|Let_me help you.|Let me + động từ|“Để tôi…”. Dùng nhiều khi phục vụ khách.
m|Tôi mang ra ngay.|I'll bring it now.|I'll + động từ|Hứa làm ngay: “tôi sẽ… liền”.
f|Cảm ơn. Tôi thử được không?|Thanks. Can I try it?
m|Được chứ. Bạn thấy sao?|Sure. What do you think?
f|Tôi thích nó!|I like it!
# quanxa|quan|Quán đông khách|tinhtu
f|Quán này đẹp quá!|This place is beautiful!
m|Cảm ơn. Hôm nay hơi đông khách.|Thank_you. It's a_little busy today.
f|Không sao. Đồ ăn nhanh không?|That's okay. Is the food fast?
m|Dạ, món nào cũng nhanh và tươi.|Yes, everything is fast and fresh.
m|Cẩn thận, tô nóng lắm.|Be careful, the bowl is very hot.|Be careful|“Cẩn thận”. Nhắc trước khi đặt món nóng xuống.
f|Ngon quá! Tôi no rồi.|So good! I'm full now.
# diung|quan|Khách bị dị ứng|vi
f|Món này có cay không?|Is this spicy?
m|Hơi cay ạ.|A_little spicy.
f|Tôi bị dị ứng đậu phộng.|I'm allergic to peanuts.|allergic to…|Bị dị ứng với món gì. Nghe câu này phải hỏi kỹ nhà bếp.
m|Để tôi hỏi nhà bếp.|Let_me ask the kitchen.
m|Món này không có đậu phộng.|There_are no peanuts in it.
f|Tốt quá. Cảm ơn đã kiểm tra.|Perfect. Thanks for checking.
# anchay|quan|Khách ăn chay|vi
f|Tôi ăn chay. Tôi ăn được món gì?|I'm vegetarian. What can I eat?
m|Bạn có ăn trứng không?|Do you eat eggs?|Hỏi cho chắc|Có người ăn chay vẫn ăn trứng, uống sữa. Người vegan thì không.
f|Có, nhưng không ăn cá, không nước mắm.|Yes, but no fish and no fish_sauce.
m|Bạn thử mì xào đậu phụ nhé.|Try the fried noodles with tofu.
f|Làm không bỏ ớt được không?|Can you make it without chili?
m|Được chứ, không vấn đề gì.|Of_course, no problem.
# phucvuban|quan|Bàn cho hai người|phucvu
f|Xin chào, cho bàn hai người.|Hello, a table for two, please.
m|Ngồi trong hay ngoài ạ?|Inside or outside?
f|Ngoài nhé.|Outside, please.
m|Mời đi lối này. Thực đơn đây ạ.|This_way, please. Here is the menu.
f|Cho tôi xin cái nĩa.|Can I have a fork, please?
m|Có ngay. Tôi mang cho bạn.|Sure. I'll get one for you.
# tragthe|shop|Tiền mặt hay thẻ|thanhtoan
m|Tổng cộng bốn trăm nghìn ạ.|The total is four hundred thousand.
f|Tôi trả bằng thẻ được không?|Can I pay by card?|pay by card / pay in cash|Thẻ dùng by, tiền mặt dùng in.
m|Xin lỗi, máy bị hỏng rồi.|Sorry, the machine is broken.
m|Bạn có tiền mặt không?|Do you have cash?
f|Có, đây ạ.|Yes, here_you_are.
m|Cảm ơn. Tiền thối của bạn đây.|Thank_you. Here is your change.
# muaao|shop|Thử áo|quanao
f|Tôi mặc thử áo này được không?|Can I try on this shirt?
m|Được. Bạn mặc cỡ nào?|Sure. What size do you wear?
f|Cỡ vừa.|Medium, please.
m|Phòng thử đồ ở đằng kia.|The fitting_room is over_there.
f|Chật quá. Có cỡ lớn không?|It's too small. Do you have a large?
m|Có ạ. Bạn mặc đẹp lắm!|Yes. It looks_good on you!|It looks good on you|Khen khách mặc hợp.
# muaqua|shop|Mua quà cho mẹ|mau
f|Tôi muốn mua quà cho mẹ.|I want to buy a gift for my mother.
m|Mẹ bạn thích màu gì?|What color does she like?|does she…?|Với he, she, it thì dùng does thay cho do.
f|Mẹ thích màu đỏ.|She likes red.|She likes|Với he, she, it, động từ thêm s.
m|Khăn lụa này làm bằng tay.|This silk scarf is handmade.
f|Đẹp quá! Gói lại giúp tôi nhé?|It's beautiful! Can you wrap it?
m|Tất nhiên rồi!|Of_course!
# muaxoai|cho|Mua xoài ở chợ|traicay
f|Đây là trái gì?|What fruit is this?
m|Đó là xoài. Mời ăn thử!|It's mango. Try some!
f|Ngọt quá! Bao nhiêu một ký?|So sweet! How_much is one kilo?
m|Bốn mươi nghìn một ký.|Forty thousand a kilo.|a kilo|a ở đây nghĩa là “mỗi”: a kilo là “một ký”.
f|Cho tôi hai ký. Cắt giúp được không?|Two kilos, please. Can you cut it for me?
m|Được, chờ tôi một phút.|Sure, give me one minute.
# quenkhach|congvien|Bạn đến từ đâu?|lamquen
m|Bạn đến từ đâu?|Where are you from?|Where are you from?|Câu làm quen dễ nhất với khách.
f|Tôi đến từ Úc.|I'm from Australia.
m|Đây là lần đầu bạn đến Việt Nam à?|Is this your first time in Vietnam?
f|Vâng. Tôi rất thích nơi này!|Yes. I love it here!
m|Bạn ở lại bao lâu?|How_long are you staying?|How long…?|Hỏi khoảng thời gian.
f|Hai tuần.|For two weeks.
m|Chúc chuyến đi vui vẻ!|Have a good trip!
# taxisanbay|pho|Ra sân bay|dilai
m|Xin chào, bạn muốn đi đâu?|Hello, where do you want to go?
f|Cho tôi đến sân bay.|To the airport, please.
f|Đi mất bao lâu?|How_long does it take?|It takes + thời gian|“Mất bao lâu”: It takes thirty minutes.
m|Khoảng bốn mươi phút.|About forty minutes.
f|Chuyến bay của tôi lúc năm giờ.|My flight is at five.
m|Đừng lo, còn kịp mà.|Don't worry, we have time.
# thuexe|pho|Thuê xe máy|dilai
f|Tôi muốn thuê xe máy.|I want to rent a motorbike.
m|Bạn có bằng lái không?|Do you have a license?
f|Có. Bao nhiêu một ngày?|Yes. How_much is it per day?|per day|“Mỗi ngày”. Mỗi giờ là per hour.
m|Một trăm năm mươi nghìn.|One hundred fifty thousand.
m|Nhớ đội mũ bảo hiểm nhé.|Please wear a helmet.
f|Vâng. Tôi sẽ lái cẩn thận.|Okay. I'll drive carefully.
# nhanphong|sanbay|Nhận phòng|khachsan
f|Chào bạn, tôi có đặt phòng rồi.|Hi, I have a booking.
m|Chào mừng! Cho tôi xem hộ chiếu ạ.|Welcome! Can I see your passport?
f|Đây ạ. Mật khẩu Wi-Fi là gì?|Here_you_are. What's the Wi-Fi password?
m|Mật khẩu ở trên chìa khóa.|It's on the key.
m|Phòng của bạn ở tầng ba.|Your room is on the third floor.|on the third floor|Nói tầng dùng on. Tầng 1, 2, 3 là first, second, third.
f|Bữa sáng mấy giờ?|What_time is breakfast?
m|Từ sáu đến chín giờ.|From six to nine.
# troimua|bien|Trời sắp mưa|troi
f|Hôm nay nóng quá!|It's so hot today!|It's + thời tiết|Nói thời tiết luôn bắt đầu bằng It's.
m|Vâng, nhưng chiều nay sẽ mưa.|Yes, but it will rain this_afternoon.
f|Ôi! Tôi không có dù.|Oh no! I don't have an umbrella.
m|Ở đây có bán áo mưa.|We sell raincoats here.
f|Tuyệt! Cho tôi một cái.|Great! One, please.
m|Đây ạ. Uống nhiều nước nhé!|Here_you_are. Drink a_lot_of water!
# goiymon|quan|Món đặc biệt|tuvan
f|Món nào ngon nhất?|Which dish is the best?
m|Bạn nên thử bún chả.|You should try bun_cha.|You should…|“Bạn nên…”, lời khuyên nhẹ nhàng.
m|Đó là thịt heo nướng ăn với bún.|It's grilled pork with noodles.
f|Có nổi tiếng không?|Is it famous?
m|Có, nhiều khách du lịch thích lắm.|Yes, many tourists love it.
f|Được, tôi tin bạn!|Okay, I trust you!
# diadiem|bien|Nên đi đâu chơi?|thamquan
f|Ở đây tôi nên đi thăm chỗ nào?|What should I visit here?
m|Phố cổ rất đẹp.|The old_town is very beautiful.
f|Từ đây đi bộ được không?|Can I walk there from here?
m|Được, khoảng mười phút.|Yes, about ten minutes.
m|Nên đi buổi tối. Có đèn lồng.|Go in the evening. There_are lanterns.|in the evening|Buổi sáng, chiều, tối dùng in. Ban đêm thì nói at night.
f|Nghe hay quá!|That sounds great!
# chupanh|congvien|Chụp ảnh giúp|thamquan
f|Bạn chụp ảnh giúp chúng tôi được không?|Can you take a photo for us?
m|Được chứ! Một, hai, ba!|Sure! One, two, three!
m|Một tấm nữa nhé. Cười lên!|One more. Smile!
f|Đẹp quá, cảm ơn bạn!|It's perfect, thank_you!
f|Chụp chung một tấm nhé?|Can we take one together?
m|Vâng, tôi thích lắm!|Yes, I'd_love_to!|I'd love to|Nhận lời một cách vui vẻ.
# gdinh|nha|Quán của gia đình|giadinh
f|Đây là quán của bạn à?|Is this your restaurant?
m|Vâng, quán của gia đình tôi.|Yes, it's a family business.
m|Mẹ tôi nấu, còn tôi phục vụ.|My mother cooks, and I serve.
f|Hay quá! Bạn có con chưa?|How nice! Do you have children?
m|Tôi có một con gái. Bé năm tuổi.|I have a daughter. She is five.|She is five|Nói tuổi dùng is, am, are, không dùng have.
f|Dễ thương quá!|So cute!
# nghenghiep|vanphong|Bạn làm nghề gì?|congviec
m|Bạn làm nghề gì?|What do you do?|What do you do?|Hỏi nghề nghiệp, không phải hỏi “đang làm gì”.
f|Tôi là giáo viên. Còn bạn?|I'm a teacher. And you?|I'm a + nghề|Nói nghề phải có a hoặc an.
m|Tôi làm ở khách sạn.|I work in a hotel.
f|Bạn có thích công việc không?|Do you like your job?
m|Có, tôi được gặp nhiều người.|Yes, I meet many people.
f|Tiếng Anh của bạn tốt lắm!|Your English is very good!
m|Cảm ơn! Tôi học mỗi ngày.|Thanks! I study every_day.
# ranhroi|congvien|Lúc rảnh làm gì?|sothich
f|Lúc rảnh bạn làm gì?|What do you do for fun?
m|Tôi thích xem bóng đá.|I like watching football.|like + V-ing|Nói sở thích: like cộng động từ thêm ing.
f|Tôi cũng vậy! Tối nay có trận đấu.|Me too! There_is a game tonight.
m|Mình cùng xem nhé!|Let's watch it together!|Let's + động từ|Rủ: “mình cùng… nhé”.
f|Hay đấy! Ở đâu?|Good idea! Where?
m|Quán cà phê gần đây.|At the coffee shop near here.
# nhathuoc|benhvien|Khách bị đau bụng|suckhoe
f|Tôi thấy không khỏe.|I don't feel well.
m|Có chuyện gì vậy?|What's wrong?
f|Tôi bị đau bụng.|My stomach hurts.
m|Mời ngồi. Uống chút nước ấm nhé.|Please sit_down. Drink some warm water.
f|Gần đây có nhà thuốc không?|Is there a pharmacy near here?|Is there…?|“Có… không?”, hỏi thứ gì đó có ở quanh đây không.
m|Có, để tôi đưa bạn đi.|Yes, let_me take you there.
# matdt|pho|Khách mất điện thoại|suco
f|Giúp tôi với! Tôi mất điện thoại.|Help me, please! I lost my phone.
m|Đừng lo. Bạn mất ở đâu?|Don't worry. Where did you lose it?|Where did you…?|Hỏi chuyện đã qua dùng did, động từ giữ nguyên.
f|Có lẽ ở quán cà phê.|Maybe at the coffee shop.
m|Số của bạn là gì? Để tôi gọi.|What's your number? I'll call it.
f|Tôi nghe tiếng rồi! Nó trong túi tôi!|I hear it! It's in my bag!
m|May quá!|Lucky you!
# nhammon|quan|Mang nhầm món|phannan
f|Xin lỗi, tôi không gọi món này.|Excuse_me, I didn't order this.|didn't + động từ|“Đã không…”. Nói chuyện đã qua.
m|Tôi thành thật xin lỗi. Bạn gọi món gì ạ?|I'm so sorry. What did you order?
f|Cơm gà.|Chicken with rice.
m|Lỗi của tôi. Tôi đổi ngay.|It's my mistake. I'll change it right_away.
f|Không sao, cứ từ từ.|That's okay, take_your_time.
m|Nước này quán mời.|This drink is on_us.|on us|Quán mời, khách không phải trả tiền.
# giaohang|vanphong|Khách gọi giao hàng|dienthoai
m|Xin chào, tôi nghe đây ạ.|Hello, how can I help you?
f|Bạn có giao đến khách sạn không?|Do you deliver to hotels?
m|Có. Địa chỉ của bạn là gì ạ?|Yes. What's your address?
f|Khách sạn Hoa Sen, phòng hai trăm lẻ năm.|Lotus Hotel, room two oh five.|two oh five|Số phòng đọc từng chữ số, số 0 đọc là oh.
m|Bạn đọc lại được không ạ?|Can you say that again, please?
f|Phòng hai trăm lẻ năm.|Room two oh five.
m|Cảm ơn. Hai mươi phút nữa có.|Thank_you. Twenty minutes.
# homqua|bien|Hôm qua đi đâu?|kechuyen
m|Hôm qua bạn làm gì?|What did you do yesterday?
f|Tôi đi biển và ăn hải sản.|I went to the beach and ate seafood.|went, ate|Chuyện đã qua phải đổi động từ: go thành went, eat thành ate.
m|Hải sản thế nào?|How was the seafood?
f|Tuyệt vời, nhưng hơi đắt.|It was amazing, but a_little expensive.
m|Lần sau hỏi tôi trước nhé!|Next_time, ask me first!
f|Được, tôi sẽ hỏi!|Okay, I will!
# ykien2|quan|Bạn thấy sao?|ykien
m|Bạn thấy cà phê Việt Nam thế nào?|What do you think of Vietnamese coffee?|What do you think of…?|Hỏi ý kiến về món gì, việc gì.
f|Đậm lắm, nhưng tôi mê.|It's really strong, but I love it.
m|Tôi thấy thêm sữa ngon hơn.|I think it's better with milk.|better|“Tốt hơn, ngon hơn”, dạng so sánh của good.
f|Tôi đồng ý! Thêm đá nữa.|I agree! And with ice, too.
m|Bạn muốn uống ly nữa không?|Do you want another one?
f|Tất nhiên rồi!|Of_course!
# ngaytet|tet|Chúc mừng năm mới|vanhoa
m|Chúc mừng năm mới!|Happy New_Year!
f|Chúc mừng năm mới! Tết là gì vậy?|Happy New_Year! What is Tet?
m|Đó là năm mới của người Việt.|It's the Vietnamese New_Year.
m|Cả nhà cùng ăn với nhau.|Families eat together.
f|Phong bao đỏ này là gì?|What's this red envelope?
m|Tiền lì xì. Tặng bạn đấy!|It's lucky_money. It's for you!|It's for you|Nói khi tặng quà.
`.trim().split('\n').forEach(l=>{if(l[0]==='#'){const[id,bg,t,bai]=l.slice(2).split('|');out.push(f={id,bg,t,bai,lines:[]});return}
  const[who,vi,s,a,b]=l.split('|');f.lines.push({who,vi,bg:f.bg,g:a?[[a,b]]:[],words:s.match(/[\p{L}'_-]+|[.,?!]/gu).map(x=>{if(/^[.,?!]$/.test(x))return{h:x,v:''};const h=x.replace(/_/g,' '),v=D[h.toLowerCase()];if(!v)(window.THIEU??=new Set).add(h);return{h,v:v||h}})})});
return out})();
