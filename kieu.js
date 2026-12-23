// The book behind the chè. cafe.js loads this file and kieu.css when someone finishes the glass.
// It's bói Kiều: ask a question, open Truyện Kiều anywhere, and read the two lines you land on.
(() => {
  const drinks = document.querySelector('.counter-drinks');
  const che = document.querySelector('.sip-che');
  if (!drinks || !che || typeof HTMLDialogElement !== 'function') return;

  // In the order of the poem, so opening the book near the front gives an early line. Each one has:
  // its line number, the line the page starts on, the two lines in English, the reading, where the
  // lines come from in the story, and the ten lines on that page.
  const VERSES = [
    [3, 1, 'Live through one turn of the sea into mulberry fields,', 'and the things you see will make your heart ache.',
      'The ground you knew is under water, and something else is growing there now. It’s fine to miss how it was. Tell someone about it.',
      'The poet is introducing his story. Seas turning into mulberry fields is an old way to say the world has changed.',
      'Trăm năm trong cõi người ta,|Chữ tài chữ mệnh khéo là ghét nhau.|Trải qua một cuộc bể dâu,|Những điều trông thấy mà đau đớn lòng.|Lạ gì bỉ sắc tư phong,|Trời xanh quen thói má hồng đánh ghen.|Cảo thơm lần giở trước đèn,|Phong tình cổ lục còn truyền sử xanh.|Rằng năm Gia Tĩnh triều Minh,|Bốn phương phẳng lặng, hai kinh vững vàng.'],
    [41, 37, 'Young grass, green to the edge of the sky,', 'and a pear branch dotted with a few white flowers.',
      'There’s plenty of room ahead of you, and a few good things are already open. Go for a walk before you plan anything.',
      'It’s a spring festival day, and Kiều is out walking with her sister and brother.',
      'Êm đềm trướng rủ màn che,|Tường đông ong bướm đi về mặc ai.|Ngày xuân con én đưa thoi,|Thiều quang chín chục đã ngoài sáu mươi.|Cỏ non xanh tận chân trời,|Cành lê trắng điểm một vài bông hoa.|Thanh minh trong tiết tháng ba,|Lễ là tảo mộ, hội là đạp Thanh.|Gần xa nô nức yến anh,|Chị em sắm sửa bộ hành chơi xuân.'],
    [133, 129, 'Torn, half staying and half going,', 'when harness bells sound from somewhere, closer and closer.',
      'You’re half in and half out, and you can already hear something coming. Give it a minute to arrive before you decide.',
      'The bells belong to Kim Trọng’s horse. He’s about to meet Kiều for the first time.',
      'Đã lòng hiển hiện cho xem,|Tạ lòng nàng lại nối thêm vài lời.|Lòng thơ lai láng bồi hồi,|Gốc cây lại vạch một bài cổ thi.|Dùng dằng nửa ở nửa về,|Nhạc vàng đâu đã tiếng nghe gần gần.|Trông chừng thấy một văn nhân,|Lỏng buông tay khấu bước lần dặm băng.|Đề huề lưng túi gió trăng,|Sau chân theo một vài thằng con con.'],
    [181, 177, 'Why did I have to meet this person?', 'In a hundred years, will there be anything between us or not?',
      'Someone new has been on your mind. You can’t know yet what they’ll turn out to be. Say hello again and find out.',
      'Kiều is awake at her window the night after she meets Kim Trọng.',
      'Một mình lặng ngắm bóng nga,|Rộn đường gần với nỗi xa bời bời:|Người mà đến thế thì thôi,|Đời phồn hoa cũng là đời bỏ đi!|Người đâu gặp gỡ làm chi,|Trăm năm biết có duyên gì hay không?|Ngổn ngang trăm mối bên lòng,|Nên câu tuyệt diệu ngụ trong tính tình.|Chênh chênh bóng nguyệt xế mành,|Tựa nương bên triện một mình thiu thiu.'],
    [213, 209, 'A gust from somewhere rattles the blinds,', 'and she wakes to find that it was only a dream.',
      'The noise that woke you was only the blinds. Some of what you’re worried about is in your head, so check it again in daylight.',
      'Kiều has dreamed of Đạm Tiên, a singer who died young and whose grave she visited that day.',
      'Ví đem vào tập Đoạn Trường|Thì treo giải nhất chi nhường cho ai.|Thềm hoa khách đã trở hài,|Nàng còn cầm lại một hai tự tình.|Gió đâu xịch bức mành mành,|Tỉnh ra mới biết rằng mình chiêm bao.|Trông theo nào thấy đâu nào|Hương thừa dường hãy ra vào đâu đây.|Một mình lưỡng lự canh chầy,|Đường xa nghĩ nỗi sau này mà kinh.'],
    [247, 243, 'Sorrow, measured out: the more it’s shaken, the fuller it gets.', 'Three autumns are packed into one long day.',
      'Every time you shake it, it fills up again. Put it down for an afternoon. It’s been one day, even if it felt like three years.',
      'Kim Trọng is supposed to be studying, and he can’t stop thinking about Kiều.',
      'Cho hay là thói hữu tình,|Đố ai gỡ mối tơ mành cho xong.|Chàng Kim từ lại thư song,|Nỗi nàng canh cánh bên lòng biếng khuây.|Sầu đong càng lắc càng đầy,|Ba thu dồn lại một ngày dài ghê.|Mây Tần khóa kín song the,|Bụi hồng lẽo đẽo đi về chiêm bao.|Tuần trăng khuyết, đĩa dầu hao,|Mặt mơ tưởng mặt, lòng ngao ngán lòng.'],
    [305, 301, 'I came by this hairpin out of nowhere.', 'Who knows where Hợp Phố is, for the pearl to go home to?',
      'Something lost may turn up, or you may be holding something that belongs to someone else. Ask around. Giving it back could start a conversation.',
      'Kim Trọng found Kiều’s hairpin and is calling over the garden wall. In an old tale, the pearls of Hợp Phố left, then came home.',
      'Tan sương đã thấy bóng người,|Quanh tường ra ý tìm tòi ngẩn ngơ.|Sinh đà có ý đợi chờ,|Cách tường lên tiếng xa đưa ướm lòng:|Thoa này bắt được hư không,|Biết đâu Hợp Phố mà mong châu về?|Tiếng Kiều nghe lọt bên kia:|Ơn lòng quân tử sá gì của rơi.|Chiếc thoa nào của mấy mươi,|Mà lòng trọng nghĩa khinh tài xiết bao!'],
    [419, 415, 'He said: Meeting by chance is fate,', 'but people have often outdone heaven before now.',
      'Luck got you to the door. The rest is up to you, and people have managed it with worse odds.',
      'A fortune teller once told Kiều that her life would be hard. Kim Trọng is telling her it isn’t settled.',
      'Anh hoa phát tiết ra ngoài,|Nghìn thu bạc mệnh một đời tài hoa.|Trông người lại ngẫm đến ta,|Một dầy một mỏng biết là có nên?|Sinh rằng: Giải cấu là duyên,|Xưa nay nhân định thắng thiên cũng nhiều.|Ví dù giải kết đến điều,|Thì đem vàng đá mà liều với thân!|Đủ điều trung khúc ân cần,|Lòng xuân phơi phới chén xuân tàng tàng.'],
    [425, 421, 'A happy day is short, less than a hand’s width.', 'Look out, and the sun is already at the western hills.',
      'It’s been a good day, and the sun is already going down. Don’t spend the rest of it worrying. Stay a bit longer. The dishes can wait.',
      'Kiều has spent the day with Kim Trọng and has to get home before her parents do.',
      'Ví dù giải kết đến điều,|Thì đem vàng đá mà liều với thân!|Đủ điều trung khúc ân cần,|Lòng xuân phơi phới chén xuân tàng tàng.|Ngày vui ngắn chẳng đầy gang,|Trông ra ác đã ngậm gương non đoài.|Vắng nhà chẳng tiện ngồi dai,|Giã chàng nàng mới kíp dời song sa.|Đến nhà vừa thấy tin nhà,|Hai thân còn dở tiệc hoa chưa về.'],
    [443, 439, 'Now we can see each other’s faces clearly.', 'Who’s to say that later this won’t turn out to be a dream?',
      'What’s in front of you is real today. Enjoy it without asking it to promise you anything.',
      'Kiều has crossed the garden at night to see Kim Trọng again.',
      'Bâng khuâng đỉnh Giáp non Thần,|Còn ngờ giấc mộng đêm xuân mơ màng.|Nàng rằng: Khoảng vắng đêm trường,|Vì hoa nên phải đánh đường tìm hoa.|Bây giờ rõ mặt đôi ta,|Biết đâu rồi nữa chẳng là chiêm bao?|Vội mừng làm lễ rước vào,|Đài sen nối sáp song đào thêm hương.|Tiên thề cùng thảo một chương,|Tóc mây một món dao vàng chia đôi.'],
    [449, 445, 'The moon stood bright in the middle of the sky.', 'Two faces, one vow, spoken side by side.',
      'There’s a promise in this, one you’ve made or one you’re about to make. Say it plainly, and then keep it.',
      'Kiều and Kim Trọng swear to love each other for life.',
      'Vội mừng làm lễ rước vào,|Đài sen nối sáp song đào thêm hương.|Tiên thề cùng thảo một chương,|Tóc mây một món dao vàng chia đôi.|Vầng trăng vằng vặc giữa trời,|Đinh ninh hai mặt một lời song song.|Tóc tơ căn vặn tấc lòng,|Trăm năm tạc một chữ đồng đến xương.|Chén hà sánh giọng quỳnh tương,|Dải là hương lộn bình gương bóng lồng.'],
    [481, 477, 'Clear as the call of a crane flying past,', 'murky as a stream just beginning to fall.',
      'Part of this is clear and part of it is muddy. Listen all the way through before you answer.',
      'Kiều is playing the moon lute for Kim Trọng, and this is how it sounds.',
      'Kê Khang này khúc Quảng lăng,|Một rằng lưu thủy hai rằng hành vân.|Qua quan này khúc Chiêu Quân,|Nửa phần luyến chúa nửa phần tư gia.|Trong như tiếng hạc bay qua,|Đục như tiếng suối mới sa nửa vời.|Tiếng khoan như gió thoảng ngoài,|Tiếng mau sầm sập như trời đổ mưa.|Ngọn đèn khi tỏ khi mờ,|Khiến người ngồi đó cũng ngơ ngẩn sầu.'],
    [545, 541, 'Guard the gold and keep the jade, and keep them well,', 'to ease the heart of someone at the far edge of the sky.',
      'Look after yourself. Somebody far away would rest easier if they knew you’d eaten and slept. Call them.',
      'Kim Trọng has to leave for a family funeral, and he’s asking Kiều to take care of herself.',
      'Trăng thề còn đó trơ trơ,|Dám xa xôi mặt mà thưa thớt lòng.|Ngoài nghìn dặm chốc ba đông,|Mối sầu khi gỡ cho xong còn chầy!|Gìn vàng giữ ngọc cho hay,|Cho đành lòng kẻ chân mây cuối trời.|Tai nghe ruột rối bời bời,|Ngập ngừng nàng mới giãi lời trước sau:|Ông tơ ghét bỏ chi nhau,|Chưa vui sum họp đã sầu chia phôi!'],
    [557, 553, 'While there are mountains and rivers, there’s a long way still.', 'Come back, and remember the one who’s here today.',
      'You’re saying goodbye to someone or something, and there’s still time to come back. Remember who showed up for you today.',
      'It’s Kiều’s answer to Kim Trọng as he leaves.',
      'Quản bao tháng đợi năm chờ,|Nghĩ người ăn gió nằm mưa xót thầm.|Đã nguyền hai chữ đồng tâm,|Trăm năm thề chẳng ôm cầm thuyền ai.|Còn non còn nước còn dài,|Còn về còn nhớ đến người hôm nay!|Dùng dằng chưa nỡ rời tay,|Vầng đông trông đã đứng ngay nóc nhà.|Ngại ngùng một bước một xa,|Một lời trân trọng châu sa mấy hàng.'],
    [1047, 1043, 'Sadly she watches the harbor at dusk.', 'Whose boat is that, its sail coming and going, so far out?',
      'You’re watching for a sail, and you can’t steer it from the shore. Give it time, and find something warm to do with the evening.',
      'Kiều is alone in a tower by the sea, a long way from her parents. Many people in Vietnam learn this passage at school.',
      'Xót người tựa cửa hôm mai,|Quạt nồng ấp lạnh, những ai đó giờ?|Sân Lai cách mấy nắng mưa,|Có khi gốc tử đã vừa người ôm?|Buồn trông cửa bể chiều hôm,|Thuyền ai thấp thoáng cánh buồm xa xa?|Buồn trông ngọn nước mới sa,|Hoa trôi man mác, biết là về đâu?|Buồn trông nội cỏ dàu dàu,|Chân mây mặt đất một màu xanh xanh.'],
    [1111, 1107, 'Even if the wind doubles and the rain comes down,', 'I’m here, and nothing will come of it.',
      'You have more backup than you think. The weather may turn, and you’ll be all right. If someone trustworthy offers to help, let them.',
      'The man who says this is lying, and he’s about to run off. The old rule is to read the two lines without the story, so here it’s good news.',
      'Rằng: Ta có ngựa truy phong,|Có tên dưới trướng, vốn dòng kiện nhi.|Thừa cơ lẻn bước ra đi,|Ba mươi sáu chước, chước gì là hơn.|Dù khi gió kép, mưa đơn,|Có ta đây cũng chẳng cơn cớ gì!|Nghe lời nàng đã sinh nghi,|Song đà quá đỗi, quản gì được thân.|Cũng liều nhắm mắt đưa chân,|Mà xem con Tạo xoay vần đến đâu!'],
    [1115, 1111, 'So she takes the risk, shuts her eyes and steps out,', 'to see where the turning of the world will carry her.',
      'You’re about to jump. All right, but keep one eye open, and tell a friend where you’re going.',
      'Kiều runs away with Sở Khanh, a man she doesn’t quite trust. She was right not to.',
      'Dù khi gió kép, mưa đơn,|Có ta đây cũng chẳng cơn cớ gì!|Nghe lời nàng đã sinh nghi,|Song đà quá đỗi, quản gì được thân.|Cũng liều nhắm mắt đưa chân,|Mà xem con Tạo xoay vần đến đâu!|Cùng nhau lẻn bước xuống lầu,|Song song ngựa trước, ngựa sau một đoàn.|Đêm thâu khắc lậu canh tàn,|Gió cây trút lá, trăng ngàn ngậm gương.'],
    [1243, 1239, 'What view doesn’t carry some sadness?', 'When the person is sad, when was the view ever happy?',
      'Everything looks worse when you’re tired. Don’t judge your whole life this week. Eat something, then look again.',
      'Kiều is being held far from home, looking out at snow and moonlight.',
      'Mặc người mưa Sở, mây Tần,|Những mình nào biết có xuân là gì!|Đôi phen gió tựa, hoa kề,|Nửa rèm tuyết ngậm, bốn bề trăng thâu.|Cảnh nào cảnh chẳng đeo sầu,|Người buồn, cảnh có vui đâu bao giờ!|Đòi phen nét vẽ, câu thơ,|Cung cầm trong nguyệt, nước cờ dưới hoa,|Vui là vui gượng kẻo mà,|Ai tri âm đó, mặn mà với ai?'],
    [1505, 1501, 'She said: It’s a long way over mountains and rivers.', 'Keep it warm inside, and outside will be calm.',
      'Sort things out at home first. Once that’s settled, the rest gets quieter.',
      'Kiều is telling Thúc Sinh to be honest with his wife when he gets home. He loses his nerve and says nothing.',
      'Sông Tần một dải xanh xanh,|Loi thoi bờ liễu mấy cành Dương quan.|Cầm tay dài ngắn thở than,|Chia phôi ngừng chén hợp tan nghẹn lời.|Nàng rằng: Non nước xa khơi,|Sao cho trong ấm thì ngoài mới êm.|Dễ lòa yếm thắm trôn kim,|Làm chi bưng mắt bắt chim khó lòng!|Đôi ta chút nghĩa đèo bòng,|Đến nhà trước liệu nói sòng cho minh.'],
    [1519, 1515, 'One climbs onto the horse, one lets go of a sleeve.', 'Autumn has dyed the maples the color of far-off passes.',
      'Somebody is leaving, and it might be you. Don’t rush it. Say goodbye properly and wave until they’re out of sight.',
      'Thúc Sinh rides home, and Kiều watches him go.',
      'Thương nhau xin nhớ lời nhau,|Năm chầy cũng chẳng đi đâu mà chầy.|Chén đưa nhớ bữa hôm nay,|Chén mừng xin đợi ngày này năm sau!|Người lên ngựa kẻ chia bào,|Rừng phong thu đã nhuốm màu quan san.|Dặm hồng bụi cuốn chinh an,|Trông người đã khuất mấy ngàn dâu xanh.|Người về chiếc bóng năm canh,|Kẻ đi muôn dặm một mình xa xôi.'],
    [1547, 1543, 'Why worry about a thing like that?', 'The ant is inside the cup. Where is it going to crawl?',
      'It’s an ant in a cup. What you’re afraid of losing will still be there in the morning, so go to bed.',
      'In the story it’s a threat. Hoạn Thư knows about her husband’s affair and is planning her revenge. Read on its own, it’s a comfort.',
      'Lại còn bưng bít giấu quanh,|Làm chi những thói trẻ ranh nực cười!|Tính rằng cách mặt khuất lời,|Giấu ta ta cũng liệu bài giấu cho!|Lo gì việc ấy mà lo,|Kiến trong miệng chén có bò đi đâu?|Làm cho nhìn chẳng được nhau,|Làm cho đầy đọa cất đầu chẳng lên!|Làm cho trông thấy nhãn tiền,|Cho người thăm ván bán thuyền biết tay.'],
    [1603, 1599, 'Glittering, the sky is printed on the bottom of the water.', 'The walls rise in blue smoke, and the hills lie in gold light.',
      'It’s all right to just look at this one. Things are clear and still for now. Take the picture, then put the phone away.',
      'Thúc Sinh is on the road in autumn, on his way back to Kiều.',
      'Cách năm mây bạc xa xa,|Lâm Tri cũng phải tính mà thần hôn.|Được lời như cởi tấc son,|Vó câu chẳng ruổi nước non quê người.|Long lanh đáy nước in trời,|Thành xây khói biếc non phơi bóng vàng.|Roi câu vừa gióng dặm trường,|Xe hương nàng cũng thuận đường quy ninh.|Thưa nhà huyên hết mọi tình,|Nỗi chàng ở bạc nỗi mình chịu đen.'],
    [1795, 1791, 'The lotus fades and the chrysanthemum opens again.', 'Sorrow is long, days are short, and winter turns to spring.',
      'The lotus is done and the chrysanthemum is just opening. You’re in the short days now. They do get longer.',
      'Thúc Sinh believes Kiều is dead, and the seasons keep going by.',
      'Lâm Tri từ thuở uyên bay,|Buồng không thương kẻ tháng ngày chiếc thân.|Mày ai trăng mới in ngần,|Phần thừa hương cũ bội phần xót xa.|Sen tàn cúc lại nở hoa,|Sầu dài ngày ngắn đông đà sang xuân.|Tìm đâu cho thấy cố nhân?|Lấy câu vận mệnh khuây dần nhớ thương.|Chạnh niềm nhớ cảnh gia hương,|Nhớ quê chàng lại tìm đường thăm quê.'],
    [2019, 2015, 'Does duckweed mind where the water goes?', 'Adrift somewhere else is still adrift.',
      'You’ve been going wherever the current goes. Some of that is fine. Pick one thing this week and decide it yourself.',
      'Kiều is making up her mind to escape from Hoạn Thư’s house.',
      'Thân ta ta phải lo âu,|Miệng hùm nọc rắn ở đâu chốn này!|Ví chăng chắp cánh cao bay,|Rào cây lâu cũng có ngày bẻ hoa!|Phận bèo bao quản nước sa,|Lênh đênh đâu nữa cũng là lênh đênh.|Chỉn e quê khách một mình,|Tay không chưa dễ tìm vành ấm no!|Nghĩ đi nghĩ lại quanh co,|Phật tiền sẵn có mọi đồ kim ngân.'],
    [2063, 2059, 'The wind clears, the clouds lift, and everything is at ease.', 'A visitor has come up to the temple gate.',
      'The weather’s clearing. Someone may come by with news, so put the kettle on.',
      'Kiều is hiding in a temple. The visitor is about to recognize the bell and gong she took when she escaped.',
      'Thấy nàng thông tuệ khác thường,|Sư càng nể mặt, nàng càng vững chân.|Cửa thuyền vừa tiết cuối xuân,|Bóng hoa đầy đất, vẻ ngân ngang trời.|Gió quang mây tạnh thảnh thơi,|Có người đàn việt lên chơi cửa Già.|Giở đồ chuông khánh xem qua,|Khen rằng: Khéo giống của nhà Hoạn nương!|Giác Duyên thực ý lo lường,|Đêm thanh mới hỏi lại nàng trước sau.'],
    [2119, 2115, 'At the end of the road, even if I choose to follow someone,', 'I can know the person and know the face. How do I know the heart?',
      'Be careful who you lean on when you’re in a hurry. Give it a week and watch what they do.',
      'Kiều is being rushed into a marriage, and she’s right to worry.',
      'Nghĩ mình túng đất, sẩy chân,|Thế cùng nàng mới xa gần thở than:|Thiếp như con én lạc đàn,|Phải cung rày đã sợ làn cây cong!|Cùng đường dù tính chữ tòng,|Biết người, biết mặt, biết lòng làm sao?|Nữa khi muôn một thế nào,|Bán hùm, buôn sói, chắc vào lưng đâu?|Dù ai lòng có sở cầu,|Tâm mình xin quyết với nhau một lời.'],
    [2201, 2197, 'I praise you for your sharp eye.', 'It takes skill to know a hero while he’s still in the dust.',
      'You spotted something good before anyone else did. Trust your eye, and say so out loud.',
      'Từ Hải laughs and says this to Kiều the day they meet. He’s a wanderer then, and later he leads a rebel army.',
      'Rộng thương cỏ nội hoa hèn,|Chút thân bèo bọt dám phiền mai sau!|Nghe lời vừa ý gật đầu,|Cười rằng: Tri kỷ trước sau mấy người!|Khen cho con mắt tinh đời,|Anh hùng đoán giữa trần ai mới già!|Một lời đã biết tên ta,|Muôn chung nghìn tứ cũng là có nhau!|Hai bên ý hợp tâm đầu,|Khi thân chẳng lọ là cầu mới thân!'],
    [2213, 2209, 'Half a year, with the hearth and the incense still warm,', 'and already his heart was pulled to the four directions.',
      'You’re comfortable and restless at the same time. Before you pack, talk to whoever you’d be leaving.',
      'Từ Hải is happy with Kiều, and he’s about to ride off and make his name. He comes back with an army.',
      'Buồng riêng sửa chốn thanh nhàn,|Đặt giường thất bảo, vây màn bát tiên.|Trai anh hùng, gái thuyền nguyên,|Phỉ nguyền sánh phượng, đẹp duyên cưỡi rồng.|Nửa năm hương lửa đương nồng,|Trượng phu thoắt đã động lòng bốn phương.|Trông vời trời bể mênh mang,|Thanh gươm, yên ngựa lên đàng thẳng rong.|Nàng rằng: Phận gái chữ tòng,|Chàng đi thiếp cũng quyết lòng xin đi!'],
    [2241, 2237, 'A pity, that old bond from so long ago.', 'Snap the lotus stem, and the silk inside still holds.',
      'It ended, and a little of it is still attached to you. You can keep the thread without going back.',
      'Years later, Kiều is still thinking about Kim Trọng.',
      'Xót thay huyên cỗi xuân già,|Tấm lòng thương nhớ, biết là có nguôi.|Chốc là mười mấy năm trời,|Còn ra khi đã da mồi tóc sương.|Tiếc thay chút nghĩa cũ càng,|Dẫu lìa ngó ý còn vương tơ lòng!|Duyên em dù nối chỉ hồng,|May ra khi đã tay bồng tay mang.|Tấc lòng cố quốc tha hương,|Đường kia nỗi nọ ngổn ngang bời bời.'],
    [2347, 2343, 'A thousand in gold is only a small, customary gift.', 'How much gold would weigh as much as the washerwoman’s kindness?',
      'Someone looked after you when you had very little. You can’t really pay it back, so write them a note.',
      'Kiều is thanking a housekeeper and a nun who helped her. In an old tale, a washerwoman fed Hàn Tín when he was poor and hungry, long before he was a famous general.',
      'Dắt tay mở mặt cho nhìn:|Hoa Nô kia với Trạc Tuyền cũng tôi.|Nhớ khi lỡ bước xẩy vời,|Non vàng chưa dễ đền bồi tấm thương.|Nghìn vàng gọi chút lễ thường,|Mà lòng phiếu mẫu mấy vàng cho cân?|Hai người, trông mặt tần ngần,|Nửa phần khiếp sợ, nửa phần mừng vui.|Nàng rằng: Xin hãy dốn ngôi,|Xem cho rõ mặt, biết tôi báo thù!'],
    [2411, 2407, 'There’s still a lot of love between us.', 'What brings us together hasn’t run out, so what’s the hurry?',
      'You have more time with this than you think. Slow down.',
      'The nun Giác Duyên is saying goodbye to Kiều and promising they’ll meet again.',
      'Bảo cho hội ngộ chi kỳ,|Năm nay là một nữa thì năm năm.|Mới hay tiền định chẳng lầm,|Đã tin điều trước ắt nhằm việc sau.|Còn nhiều ân ái với nhau,|Cơ duyên nào đã hết đâu vội gì?|Nàng rằng: Tiền định tiên tri,|Lời sư đã dạy ắt thì chẳng sai.|Họa bao giờ có gặp người,|Vì tôi cậy hỏi một lời chung thân.'],
    [2471, 2467, 'Poke the sky and stir the water as much as I like.', 'I go any way I please. Who is there above my head?',
      'You’re feeling bold, which is good. Do the big thing. Just leave room for someone to tell you no.',
      'The emperor’s general has offered Từ Hải terms if he surrenders. This is what he thinks of that.',
      'Áo xiêm ràng buộc lấy nhau,|Vào luồn ra cúi công hầu mà chi?|Sao bằng riêng một biên thùy,|Sức này đã dễ làm gì được nhau?|Chọc trời khuấy nước mặc dầu,|Dọc ngang nào biết trên đầu có ai?|Nàng thời thật dạ tin người,|Lễ nhiều nói ngọt nghe lời dễ xiêu.|Nghĩ mình mặt nước cánh bèo,|Đã nhiều lưu lạc lại nhiều gian truân.'],
    [2657, 2653, 'There is heaven, and it is also up to us.', 'Good practice is the root of blessing, and love is a cord of grief.',
      'Some of this was luck and some of it was you. Work on the part that’s yours.',
      'A nun who can see the future is explaining Kiều’s life to Giác Duyên.',
      'Người sao hiếu nghĩa đủ đường,|Kiếp sao rặt những đoạn trường thế thôi?|Sư rằng: Phúc họa đạo trời,|Cỗi nguồn cũng ở lòng người mà ra.|Có trời mà cũng tại ta,|Tu là cội phúc tình là dây oan.|Thúy Kiều sắc sảo khôn ngoan,|Vô duyên là phận hồng nhan đã đành,|Lại mang lấy một chữ tình,|Khư khư mình buộc lấy mình vào trong.'],
    [3071, 3067, 'Now the broken mirror is whole again.', 'Heaven has sorted and sifted, and kept a place for this.',
      'Something you’d written off can be mended. It won’t look the way it did. Make the first call.',
      'Fifteen years on, Kiều and Kim Trọng have found each other. Kiều’s sister, who married him in her place, is telling them to marry.',
      'Cũng là phận cải duyên kim,|Cũng là máu chảy ruột mềm chớ sao?|Những là rày ước mai ao,|Mười lăm năm ấy biết bao nhiêu tình!|Bây giờ gương vỡ lại lành,|Khuôn thiêng lừa lọc đã dành có nơi.|Còn duyên may lại còn người,|Còn vầng trăng bạc còn lời nguyền xưa.|Quả mai ba bảy đương vừa,|Đào non sớm liệu xe tơ kịp thì.'],
    [3121, 3117, 'Heaven has still allowed us to have today.', 'The mist lifts at the end of the lane, and the clouds part.',
      'It took long enough. The fog is lifting, so open the window and enjoy today before you worry about tomorrow.',
      'Kim Trọng is telling Kiều that nothing in her past changes how he sees her.',
      'Có khi biến có khi thường,|Có quyền nào phải một đường chấp kinh.|Như nàng lấy hiếu làm trinh,|Bụi nào cho đục được mình ấy vay?|Trời còn để có hôm nay,|Tan sương đầu ngõ vén mây giữa trời.|Hoa tàn mà lại thêm tươi,|Trăng tàn mà lại hơn mười rằm xưa.|Có điều chi nữa mà ngờ,|Khách qua đường để hững hờ chàng Tiêu!'],
    [3123, 3119, 'The flower faded, and now it’s even fresher.', 'The moon waned, and now it’s brighter than ten full moons.',
      'The moon you thought was waning is brighter than before. You haven’t missed it, and you know more now than you did.',
      'Kim Trọng is talking about Kiều, after fifteen years apart.',
      'Như nàng lấy hiếu làm trinh,|Bụi nào cho đục được mình ấy vay?|Trời còn để có hôm nay,|Tan sương đầu ngõ vén mây giữa trời.|Hoa tàn mà lại thêm tươi,|Trăng tàn mà lại hơn mười rằm xưa.|Có điều chi nữa mà ngờ,|Khách qua đường để hững hờ chàng Tiêu!|Nghe chàng nói đã hết điều,|Hai thân thì cũng quyết theo một bài.'],
    [3223, 3219, 'Sometimes a cup of wine, sometimes a game of chess,', 'sometimes watching flowers open, or waiting for the moon.',
      'There’s nothing to fix today. Play another round, make a second pot of tea, and keep each other company.',
      'Kiều and Kim Trọng marry in name and live as close friends. This is how they spend their time.',
      'Cho hay thục nữ chí cao,|Phải người tối mận sớm đào như ai?|Hai tình vẹn vẽ hòa hai,|Chẳng trong chăn gối cũng ngoài cầm thơ.|Khi chén rượu khi cuộc cờ,|Khi xem hoa nở khi chờ trăng lên.|Ba sinh đã phỉ mười nguyền,|Duyên đôi lứa cũng là duyên bạn bầy.|Nhớ lời lập một am mây,|Khiến người thân thích rước thầy Giác Duyên.'],
    [3247, 3243, 'If you have talent, don’t lean on your talent.', 'The word talent rhymes with the word disaster.',
      'You’re good at this, and that won’t carry you the whole way. Do the boring part too, and ask for help early.',
      'The poet is wrapping up. In Vietnamese, tài is talent and tai is disaster, one accent mark apart.',
      'Bắt phong trần phải phong trần,|Cho thanh cao mới được phần thanh cao.|Có đâu thiên vị người nào,|Chữ tài chữ mệnh dồi dào cả hai,|Có tài mà cậy chi tài,|Chữ tài liền với chữ tai một vần.|Đã mang lấy nghiệp vào thân,|Cũng đừng trách lẫn trời gần trời xa.|Thiện căn ở tại lòng ta,|Chữ tâm kia mới bằng ba chữ tài.'],
    [3251, 3245, 'The root of goodness is in our own hearts.', 'That one word, heart, is worth three of the word talent.',
      'If you have to choose between being clever and being kind here, be kind.',
      'It’s close to the last thing the poem says, and one of its best-known lines.',
      'Có đâu thiên vị người nào,|Chữ tài chữ mệnh dồi dào cả hai,|Có tài mà cậy chi tài,|Chữ tài liền với chữ tai một vần.|Đã mang lấy nghiệp vào thân,|Cũng đừng trách lẫn trời gần trời xa.|Thiện căn ở tại lòng ta,|Chữ tâm kia mới bằng ba chữ tài.|Lời quê chắp nhặt dông dài,|Mua vui cũng được một vài trống canh.'],
    [3253, 3245, 'Rustic words, picked up and strung together at length:', 'may they amuse you for a few watches of the night.',
      'You’ve reached the last page, and even the poem asks you not to take it too seriously. Get some sleep.',
      'These are the final two lines of the poem.',
      'Có đâu thiên vị người nào,|Chữ tài chữ mệnh dồi dào cả hai,|Có tài mà cậy chi tài,|Chữ tài liền với chữ tai một vần.|Đã mang lấy nghiệp vào thân,|Cũng đừng trách lẫn trời gần trời xa.|Thiện căn ở tại lòng ta,|Chữ tâm kia mới bằng ba chữ tài.|Lời quê chắp nhặt dông dài,|Mua vui cũng được một vài trống canh.'],
  ];

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const vietnamese = el => { el.lang = 'vi'; return el; };

  // ——— The book on the counter ———
  // The picture sits behind the glass and the button in front, so nothing covers the place you press.
  const find = make('button', 'kieu-find');
  find.type = 'button';
  find.append(make('span', 'visually-hidden', 'Pick up the book behind the chè'));
  const small = make('span', 'kieu-small');
  small.setAttribute('aria-hidden', 'true');
  che.after(find, small);
  const status = document.querySelector('#cafe-status');
  setTimeout(() => { if (status) status.textContent = 'The glass is empty. There’s a small book behind it.'; }, 1200);

  // ——— The reading ———
  const dialog = make('dialog', 'kieu');
  dialog.setAttribute('aria-labelledby', 'kieu-title');
  const close = make('button', 'kieu-close', 'Close');
  close.type = 'button';
  const title = make('h2', '', 'Ask the book');
  title.id = 'kieu-title';
  const stage = make('div', 'kieu-stage');
  const again = make('button', 'kieu-again', 'Ask something else');
  again.type = 'button';
  const credit = make('p', 'kieu-credit', 'Just for fun. The poem is ');
  credit.append(vietnamese(make('cite', '', 'Truyện Kiều')), ' by Nguyễn Du (1765–1820). Opening it for an answer is called ', vietnamese(make('i', '', 'bói Kiều')), '.');
  dialog.append(close, title, stage, again, credit);
  document.body.append(dialog);

  const seen = [];
  function choose(at) {
    // Land near the spot that was pressed, but not on a page from the last few tries.
    const middle = at * (VERSES.length - 1);
    const near = VERSES.map((_verse, i) => i).filter(i => !seen.includes(i))
      .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle)).slice(0, 4);
    const pick = near[Math.floor(Math.random() * near.length)];
    seen.push(pick);
    if (seen.length > 12) seen.shift();
    return VERSES[pick];
  }

  function closed() {
    title.textContent = 'Ask the book';
    again.hidden = true;
    const book = make('button', 'kieu-book');
    book.type = 'button';
    book.append(make('span', 'kieu-gap'), make('span', 'visually-hidden', 'Open the book'));
    let at = null;
    const move = to => { at = Math.max(0, Math.min(1, to)); book.style.setProperty('--at', at); book.classList.add('is-parted'); };
    const under = event => { const box = book.getBoundingClientRect(); return (event.clientX - box.left - 14) / (box.width - 28); };
    book.addEventListener('pointermove', event => { if (!book.classList.contains('is-opening')) move(under(event)); });
    book.addEventListener('keydown', event => {
      const step = { ArrowLeft: -.05, ArrowRight: .05 }[event.key];
      if (step) { event.preventDefault(); move((at ?? .5) + step); }
    });
    book.addEventListener('click', event => {
      if (book.classList.contains('is-opening')) return;
      // A key press opens the book where the arrow keys left it, or anywhere at all.
      move(event.detail ? under(event) : at ?? Math.random());
      const verse = choose(at);
      book.classList.add('is-opening');
      const still = document.body.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => { if (book.isConnected && dialog.open) opened(verse); }, still ? 0 : 480);
    });
    const words = make('p', 'kieu-words');
    words.append(vietnamese(make('span', 'kieu-bow', 'Lạy vua Từ Hải, lạy vãi Giác Duyên, lạy tiên Thúy Kiều')),
      'The old greeting, said before you open it: a bow to King Từ Hải, the nun Giác Duyên and the immortal Thúy Kiều. Whatever you land on, read it for your question, even if it means something else in the story.');
    stage.replaceChildren(make('p', 'kieu-how', 'Tell the book your name and your question, silently. Then open it anywhere along its pages.'), book, words);
    return book;
  }

  function opened([line, first, one, two, reading, story, page]) {
    title.textContent = 'Your two lines';
    const spread = make('div', 'kieu-spread');
    spread.tabIndex = -1;
    spread.setAttribute('role', 'group');
    spread.setAttribute('aria-labelledby', 'kieu-title');

    const left = make('div', 'kieu-page kieu-poem');
    const lines = page.split('|');
    // The other lines on the page are there to look at; a screen reader goes straight to the answer.
    for (let i = 0; i < lines.length; i += 2) {
      const couplet = vietnamese(make('p', 'kieu-couplet'));
      couplet.append(make('span', '', lines[i]), make('span', '', lines[i + 1]));
      if (first + i === line) couplet.classList.add('is-yours');
      else couplet.setAttribute('aria-hidden', 'true');
      left.append(couplet);
    }
    left.append(make('p', 'kieu-number', `Lines ${line} and ${line + 1} of 3,254`));

    const right = make('div', 'kieu-page kieu-answer');
    const english = make('p', 'kieu-english');
    english.append(make('span', '', one), ' ', make('span', '', two));
    const from = make('p', 'kieu-story');
    from.append(make('strong', '', 'In the story: '), story);
    right.append(english, make('p', 'kieu-reading', reading), from);

    spread.append(left, right);
    stage.replaceChildren(spread);
    again.hidden = false;
    dialog.scrollTop = 0;
    spread.focus({ preventScroll: true });
  }

  again.addEventListener('click', () => { const book = closed(); dialog.scrollTop = 0; book.focus({ preventScroll: true }); });
  find.addEventListener('click', () => {
    document.body.classList.add('dialog-open');
    const book = closed();
    dialog.showModal();
    book.focus({ preventScroll: true });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    find.focus({ preventScroll: true });
  });
})();
