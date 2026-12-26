const skills = [
 {id:'Vocabulary',vi:'Từ vựng',color:'#ad7950',icon:'book',description:'Xây vốn từ và sử dụng đúng ngữ cảnh.',url:'https://learnenglish.britishcouncil.org/free-resources/vocabulary',basic:'https://learnenglish.britishcouncil.org/free-resources/vocabulary/a1-a2',advanced:'https://learnenglish.britishcouncil.org/free-resources/vocabulary/b1-b2'},
 {id:'Grammar',vi:'Ngữ pháp',color:'#6488b1',icon:'grammar',description:'Hiểu cấu trúc câu và khắc phục lỗi ngữ pháp.',url:'https://learnenglish.britishcouncil.org/free-resources/grammar',basic:'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2',advanced:'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2'},
 {id:'Listening',vi:'Nghe',color:'#7d76af',icon:'headphone',description:'Nghe lấy ý chính, chi tiết và nhận diện âm.',url:'https://learnenglish.britishcouncil.org/free-resources/listening',basic:'https://learnenglish.britishcouncil.org/free-resources/listening/a2',advanced:'https://learnenglish.britishcouncil.org/free-resources/listening/b2'},
 {id:'Reading',vi:'Đọc',color:'#428e80',icon:'read',description:'Đọc hiểu, tìm thông tin và suy luận.',url:'https://learnenglish.britishcouncil.org/free-resources/reading',basic:'https://learnenglish.britishcouncil.org/free-resources/reading/a2',advanced:'https://learnenglish.britishcouncil.org/free-resources/reading/b2'},
 {id:'Writing',vi:'Viết',color:'#b5758e',icon:'pen',description:'Viết rõ ràng, phát triển lập luận và sửa lỗi.',url:'https://learnenglish.britishcouncil.org/free-resources/writing',basic:'https://learnenglish.britishcouncil.org/free-resources/writing/a2',advanced:'https://learnenglish.britishcouncil.org/free-resources/writing/b2'},
 {id:'Speaking',vi:'Nói',color:'#b69b43',icon:'mic',description:'Luyện phản xạ, phát âm và diễn đạt ý.',url:'https://learnenglish.britishcouncil.org/free-resources/speaking',basic:'https://learnenglish.britishcouncil.org/free-resources/speaking/a2',advanced:'https://learnenglish.britishcouncil.org/free-resources/speaking/b2'}
];
const q=(prompt,options,answer,topic,explanation)=>({prompt,options,answer,topic,explanation});
const test={
Vocabulary:[
q('I usually ___ a shower before breakfast.',['make','take','do','give'],1,'Collocations','take a shower = tắm.'),
q('Choose the opposite of “expensive”.',['Cheap','Heavy','Large','Busy'],0,'Từ vựng cơ bản','Cheap = rẻ; expensive = đắt.'),
q('A person who designs buildings is an ___.',['accountant','architect','engine','artist'],1,'Nghề nghiệp','Architect = kiến trúc sư.'),
q('The train was delayed. “Delayed” means ___.',['left earlier','was made late','was cancelled','was cheaper'],1,'Nghĩa trong ngữ cảnh','Delayed = bị trì hoãn.'),
q('Can you ___ me your pen for a minute?',['borrow','lend','own','keep'],1,'Từ dễ nhầm','Lend = cho mượn, borrow = mượn.'),
q('We need to ___ a decision by Friday.',['do','get','make','put'],2,'Collocations','make a decision = đưa ra quyết định.'),
q('The new regulations aim to reduce air ___.',['pollution','population','production','permission'],0,'Môi trường','Air pollution = ô nhiễm không khí.'),
q('The course is ___ for students with little experience.',['suitable','sensible','similar','available'],0,'Từ vựng học thuật','Suitable for = phù hợp với.'),
q('The evidence is insufficient. What does “insufficient” mean?',['incorrect','not enough','very strong','unrelated'],1,'Từ vựng học thuật','Insufficient = không đủ.'),
q('The word “significant” is closest in meaning to ___.',['ordinary','important','temporary','unclear'],1,'Paraphrasing','Significant có nghĩa là quan trọng hoặc đáng kể.')
],
Grammar:[
q('She ___ English every evening.',['study','studies','studying','is study'],1,'Hiện tại đơn','Thêm -s/-es sau chủ ngữ ngôi 3 số ít.'),
q('There ___ two books on the desk.',['is','are','be','am'],1,'Hòa hợp chủ vị','There are + danh từ số nhiều.'),
q('I ___ my friend yesterday.',['meet','have met','met','am meeting'],2,'Quá khứ đơn','Yesterday → quá khứ đơn.'),
q('This is ___ interesting exhibition.',['a','an','the','no article'],1,'Mạo từ','An trước âm nguyên âm.'),
q('I have lived here ___ 2020.',['for','since','during','from'],1,'Hiện tại hoàn thành','Since + mốc thời gian; for + khoảng thời gian.'),
q('If it rains tomorrow, we ___ at home.',['stayed','would stay','will stay','stay yesterday'],2,'Điều kiện loại 1','If + present simple, will + verb.'),
q('The painting ___ by a local artist last year.',['made','was made','has made','is making'],1,'Câu bị động','Quá khứ đơn bị động: was/were + V3.'),
q('The woman ___ teaches us is from London.',['which','where','who','whose'],2,'Mệnh đề quan hệ','Who thay cho người (chủ ngữ).'),
q('Despite ___ late, she finished the project.',['start','started','starting','to start'],2,'V-ing và liên từ','Despite + noun / V-ing.'),
q('If I had more time, I ___ a new language.',['will learn','would learn','learned','had learned'],1,'Điều kiện loại 2','If + past simple, would + động từ nguyên mẫu.')
],
Listening:[
q('What day is the design workshop?',['Monday','Tuesday','Thursday','Friday'],2,'Ngày, giờ','The workshop has moved to Thursday.'),
q('What time does the workshop start?',['9:15','9:30','10:00','10:30'],1,'Số và giờ','It begins at half past nine.'),
q('Where will participants meet?',['Room 12','Room 20','The library','Main entrance'],0,'Địa điểm','Meet in Room 12.'),
q('What should participants bring?',['A laptop','A sketchbook','Paint','A camera'],1,'Chi tiết','Please bring a sketchbook.'),
q('How much is the workshop for students?',['£10','£15','£20','Free'],0,'Số và giá','Students pay ten pounds.'),
q('What is the main purpose of the project?',['Build a shopping centre','Improve an unused public space','Sell plants online','Teach architecture history'],1,'Ý chính','The community wants to turn an empty space into a garden.'),
q('What problem did the volunteers discover?',['There was not enough sunlight','The soil was too dry','There was no water supply','The park was too crowded'],2,'Chi tiết','There was no nearby water supply.'),
q('Where did they get most of the plants?',['A supermarket','A local nursery','A school','Another country'],1,'Địa điểm','A local nursery donated most plants.'),
q('What will happen in the autumn?',['The garden will close','They will plant more trees','They will charge visitors','They will move the garden'],1,'Dự đoán và chi tiết','In autumn, they plan to add trees.'),
q('How does the speaker feel about the project?',['Disappointed','Worried','Positive','Uninterested'],2,'Thái độ người nói','The speaker says the result is encouraging.')
],
Reading:[
q('What is the email mainly about?',['A new job','A course schedule change','An art exhibition sale','A holiday'],1,'Ý chính','The message explains changes to a class schedule.'),
q('Why has the Thursday class been moved?',['The teacher is travelling','The room is being repaired','The school is closed','There are no students'],1,'Tìm chi tiết','The original classroom is being repaired.'),
q('When should students submit their drawings?',['Thursday morning','Friday afternoon','Monday evening','Saturday morning'],1,'Scanning','The deadline is Friday at 4 p.m.'),
q('Students must buy all the materials themselves.',['True','False','Not Given'],1,'True/False/Not Given','Most materials are provided; only pencils are needed.'),
q('Will the school offer an online version?',['Yes','No','Not Given'],2,'True/False/Not Given','The text does not mention online lessons.'),
q('What is the main idea of passage B?',['Digital art should replace traditional drawing','Drawing skills can support digital design','Artists need expensive software','Hand drawing is no longer useful'],1,'Ý chính','The article argues that both methods complement each other.'),
q('According to the passage, a quick sketch helps designers ___.',['avoid all mistakes','test ideas at low cost','sell their work immediately','copy existing images'],1,'Paraphrasing','Sketches allow testing many ideas without spending much time.'),
q('The word “refine” is closest to ___.',['improve','remove','buy','forget'],0,'Từ trong ngữ cảnh','Refine = cải thiện, chỉnh sửa cho tốt hơn.'),
q('The author believes digital tools are never useful in early design.',['True','False','Not Given'],1,'True/False/Not Given','The author says digital tools can also be useful early on.'),
q('What can be inferred from the final paragraph?',['Good designers must choose only one technique','Combining methods may lead to better outcomes','All students must learn the same software','Sketching takes longer than digital work'],1,'Suy luận','The conclusion recommends combining suitable tools.')
]};
const listeningPassages=[
'Hello everyone. This is a reminder about the design workshop. It was originally planned for Tuesday, but it has moved to Thursday. The session begins at half past nine in the morning. Please meet in Room twelve, on the first floor. There will be pencils and paper in the room, but please bring your own sketchbook. The fee is twenty pounds for visitors, but students only need to pay ten pounds. We look forward to seeing you.',
'Last spring, our community began a project to turn an empty public space into a garden. During the first week, volunteers discovered there was no nearby water supply, so we arranged to collect rainwater. A local nursery donated most of the plants, and several neighbours helped us build raised beds. In autumn, we plan to add more trees to provide shade. I think the result has been really encouraging; people who rarely spoke before now work together every weekend.'
];
const readingPassages=[
'Hello everyone,\nOur Thursday drawing class will take place in Room 22 instead of Room 14 because the original classroom is being repaired. Please arrive at 9 a.m. as usual. The deadline for your landscape drawings is Friday at 4 p.m. We will provide most materials, including paper and paint, so you only need to bring your pencils. If you cannot attend, please email Ms Green before the class.\nBest wishes,\nThe Art Department',
'Many design students assume that learning digital software should be their first priority. However, traditional drawing can still play an important role in the design process. A quick sketch allows an artist to test several ideas without spending much time or money. Once a promising direction has been identified, digital tools can help refine the design and make precise changes.\nThis does not mean digital tools have no place in early development. A designer might create simple digital shapes to explore different compositions, or use a tablet to draw directly. Both approaches have strengths and limitations.\nRather than choosing one technique and ignoring the other, successful designers often combine the tools that suit each stage of their work. The goal is to communicate an idea clearly, not to prove that one medium is superior.'
];
const writingPrompt='Some people believe that students should learn practical skills such as design and coding at school. Others think academic subjects should be the priority. What is your opinion? Give reasons and examples. Write 120–180 words in English.';
const speakingPrompts=['Part 1 · Tell me about your studies and one hobby. Why do you enjoy it?','Part 2 · Describe a skill you want to improve. Explain what the skill is, how you practise it, why it matters, and what you hope to achieve. Speak for 1–2 minutes.','Part 3 · Do you think learning a new skill is easier today than in the past? Why?'];
const rubric={
Writing:[['Task response','Trả lời đúng đề, có quan điểm và ví dụ.'],['Coherence','Ý được sắp xếp rõ, có đoạn và từ nối.'],['Vocabulary','Dùng từ phù hợp, tránh lặp từ quá nhiều.'],['Grammar','Câu có chủ ngữ, động từ, thì đúng, ít lỗi gây khó hiểu.']],
Speaking:[['Fluency','Nói liên tục, ý rõ và ít ngập ngừng.'],['Vocabulary','Dùng từ phù hợp và giải thích được ý.'],['Grammar','Dùng đúng cấu trúc cơ bản, có câu đa dạng.'],['Pronunciation','Người nghe hiểu được từ, âm cuối và trọng âm.']]
};
const practice={
Vocabulary:[q('She is interested ___ learning languages.',['on','in','for','at'],1,'Collocations','Interested in + noun/V-ing.'),q('A useful way to remember a word is to use it in a ___.',['sentence','number','price','colour'],0,'Ngữ cảnh','Sentence = câu.'),q('The city has improved its public transport system. “Improved” means ___.',['made better','destroyed','removed','ignored'],0,'Paraphrasing','Improve = make better.')],
Grammar:[q('My brother ___ three languages.',['speak','speaks','speaking','is speak'],1,'Hiện tại đơn','Ngôi ba số ít → speaks.'),q('We ___ to the museum last Sunday.',['go','went','have go','going'],1,'Quá khứ đơn','Last Sunday → went.'),q('The project ___ next week.',['will finish by them','will be finished','finishes yesterday','has finish'],1,'Bị động','will be + V3.')],
Listening:[q('When does the library open?',['8:00','9:00','10:00','11:00'],1,'Giờ','The library opens at nine.'),q('What must visitors show?',['A ticket','An ID card','A photo','A receipt'],1,'Chi tiết','Show your ID card.')],
Reading:[q('Why is the exhibition free on Saturday?',['To celebrate opening day','Because the hall is closed','Because tickets were lost','No reason given'],0,'Chi tiết','The text gives opening day as the reason.'),q('All visitors must book in advance.',['True','False','Not Given'],1,'True/False/Not Given','Booking is only necessary for groups of more than ten.')]
};
const practiceAudio='Good morning. The library opens at nine o’clock and closes at five. Please show your ID card at the entrance. You may borrow up to three books.';
const practicePassage='The new photography exhibition opens this Saturday. To celebrate the opening day, admission is free. Individual visitors do not need to book, but groups of more than ten must reserve a time online. The exhibition runs for four weeks.';
const words=[
['achieve','đạt được','I want to achieve my goal.'],['improve','cải thiện','I practise daily to improve my English.'],['opportunity','cơ hội','Education creates new opportunities.'],['challenge','thử thách','Learning a language is a challenge.'],['benefit','lợi ích','Exercise has many benefits.'],['environment','môi trường','We should protect the environment.'],['significant','đáng kể','There was a significant increase.'],['evidence','bằng chứng','The study provides evidence.'],['develop','phát triển','I want to develop practical skills.'],['sustainable','bền vững','Cities need sustainable transport.'],['contribute','đóng góp','Everyone can contribute to the project.'],['perspective','góc nhìn','The article offers a different perspective.']
];
const weeks=[
['Câu cơ bản & bản thân','Cấu trúc S + V + O; danh từ, động từ, tính từ','Daily life & personal information'],
['Sinh hoạt hằng ngày','Hiện tại đơn, hiện tại tiếp diễn','Routines & hobbies'],
['Kể chuyện quá khứ','Quá khứ đơn, quá khứ tiếp diễn','Travel & experiences'],
['Kế hoạch & mục tiêu','Tương lai đơn, be going to, hiện tại hoàn thành','Study & work'],
['Địa điểm & dịch vụ','Mạo từ, giới từ, lượng từ','Places & services'],
['Sức khỏe & lối sống','Modal verbs, câu điều kiện loại 1','Health & lifestyle'],
['Môi trường sống','So sánh, câu bị động','Environment'],
['Nghệ thuật & sáng tạo','Mệnh đề quan hệ, từ nối','Arts & creativity'],
['Giáo dục','Câu phức, liên từ chỉ nguyên nhân','Education'],
['Công nghệ','Paraphrase, điều kiện loại 2','Technology'],
['Xã hội','Câu nhượng bộ, mệnh đề danh từ','Society'],
['Tổng hợp','Ôn lỗi sai; kiểm tra lại','Review & mock test']
];
const ieltsUrl='https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test';
const sourceList=[
['British Council LearnEnglish','Bài học theo CEFR, từ vựng, ngữ pháp và bốn kỹ năng.', 'https://learnenglish.britishcouncil.org/free-resources'],
['IELTS Official','Đề thi mẫu Academic và hướng dẫn cấu trúc bài thi.',ieltsUrl],
['British Council IELTS','Bài thi thử miễn phí cho từng kỹ năng.','https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests'],
['VOA Learning English','Video và nghe tiếng Anh Mỹ dành cho người học.','https://learningenglish.voanews.com/p/5644.html'],
['IELTS Scoring','Tiêu chí chấm Writing, Speaking và cách quy đổi điểm.','https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail']
];
weeks.push(
['Giao tiếp & cuộc sống','Ôn các thì và câu hỏi Wh-','Communication'],
['Du lịch & di chuyển','So sánh và trạng từ chỉ mức độ','Tourism & transport'],
['Nhà ở & thành phố','Giới từ và danh từ đếm được','Homes & cities'],
['Việc làm & nghề nghiệp','Modal verbs; cách diễn đạt nghĩa vụ','Work & careers'],
['Mua sắm & tiêu dùng','Lượng từ; so sánh giá trị','Consumer habits'],
['Sức khỏe cộng đồng','Nguyên nhân – kết quả; should / must','Public health'],
['Biến đổi khí hậu','Câu bị động và từ nối kết quả','Climate change'],
['Truyền thông','Reported speech; câu hỏi gián tiếp','Media'],
['Học tập trực tuyến','Mệnh đề quan hệ nâng cao','Online education'],
['Sáng tạo & thiết kế','Động từ V-ing và to-infinitive','Art & design'],
['Văn hóa & truyền thống','Câu nhượng bộ although / despite','Culture & heritage'],
['Kiểm tra giai đoạn 2','Ôn tập lỗi sai và cấu trúc IELTS','Review & test'],
['Giáo dục đại học','Danh từ hóa; từ nối lập luận','Higher education'],
['Năng lượng','Câu bị động; mô tả quá trình','Energy'],
['Khoa học & nghiên cứu','Mệnh đề danh từ; ngôn ngữ thận trọng','Science & research'],
['Giao thông đô thị','So sánh số liệu; xu hướng','Urban transport'],
['Công nghệ & AI','Điều kiện loại 2, 3; hypothesising','Technology & AI'],
['Kinh tế & việc làm','Cấu trúc nguyên nhân – hậu quả','Economy & employment'],
['Dân số & nhà ở','Số liệu, tỷ lệ và thay đổi','Population & housing'],
['Bảo tồn thiên nhiên','Câu phức; mệnh đề quan hệ','Conservation'],
['Toàn cầu hóa','Cấu trúc nhượng bộ, đối lập','Globalisation'],
['Xã hội & bình đẳng','Đại từ tham chiếu và liên kết ý','Equality'],
['Giải trí & thể thao','Tính từ, trạng từ và collocations','Entertainment & sports'],
['Kiểm tra giai đoạn 3','Phân tích lỗi, sửa bài, đề có bấm giờ','Timed mock'],
['Luyện đề: môi trường','Độ chính xác và mạch lạc','Environment'],
['Luyện đề: giáo dục','Câu phức và diễn đạt quan điểm','Education'],
['Luyện đề: công việc','Paraphrasing và collocations','Work'],
['Luyện đề: thành phố','Mô tả bản đồ, thay đổi, số liệu','Urbanisation'],
['Luyện đề: khoa học','Mô tả quy trình; câu bị động','Science'],
['Luyện đề: công nghệ','Từ nối và phát triển luận điểm','Technology'],
['Luyện đề: sức khỏe','Ngôn ngữ thận trọng; giả định','Health'],
['Luyện đề: xã hội','Từ vựng học thuật và câu nhượng bộ','Society'],
['Luyện đề: văn hóa','Sửa lỗi diễn đạt; dùng ví dụ','Culture'],
['Củng cố kỹ năng yếu','Ôn các lỗi lặp lại; luyện theo tiêu chí','Personal review'],
['Thi thử đầy đủ','Giới hạn thời gian, phân tích điểm từng phần','Full practice test'],
['Chuẩn bị thi','Ôn điểm yếu; chiến lược phân bổ thời gian','Exam readiness']
);
